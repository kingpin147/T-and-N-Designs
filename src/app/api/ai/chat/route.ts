import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export const dynamic = "force-dynamic";

async function getEmbedding(text: string, apiKey: string): Promise<number[]> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        model: "models/gemini-embedding-001",
        content: { parts: [{ text }] },
        outputDimensionality: 768,
      }),
    }
  );
  if (!res.ok) throw new Error(`Embedding failed (${res.status})`);
  const data = await res.json();
  return data.embedding.values;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message || message.length > 600) {
      return NextResponse.json(
        { success: false, error: "Please enter a question under 600 characters." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY || process.env.gemini_api_key;
    const dbUrl = process.env.DATABASE_URL;

    if (!geminiKey || !dbUrl) {
      return NextResponse.json(
        { success: false, error: "AI assistant is temporarily unavailable. Please use /contact." },
        { status: 503 }
      );
    }

    // 1. Embed user question & search Neon pgvector for top 4 grounded chunks
    const sql = neon(dbUrl);
    let sources: Array<{ title: string; url: string; content: string }> = [];

    try {
      const vec = await getEmbedding(message, geminiKey);
      const vecStr = `[${vec.join(",")}]`;
      const rows = await sql`
        SELECT title, url, content
        FROM knowledge_chunks
        WHERE embedding IS NOT NULL
        ORDER BY embedding <=> ${vecStr}::vector
        LIMIT 4
      `;
      sources = rows.map((r: any) => ({
        title: String(r.title),
        url: String(r.url),
        content: String(r.content),
      }));
    } catch (vecErr) {
      console.warn("[AI Chat pgvector fallback]:", vecErr);
    }

    const contextBlock =
      sources.length > 0
        ? sources
            .map((s, i) => `[${i + 1}] ${s.title} (${s.url})\n${s.content}`)
            .join("\n\n")
        : "T & N Designs is an international Wix Studio, Velo, and Next.js agency serving US, UK, EU, UAE & AU clients. Contact: /contact.";

    // 2. Generate grounded answer with Gemini 2.5 Flash
    const systemInstruction = `You are the official AI Solutions Advisor for T & N Designs (https://www.tnndesigns.com).
Answer the visitor's question concisely (2–4 short sentences or bullet points) using ONLY the verified agency context below.
- Always include relevant USD pricing bands and timelines when asked about services.
- Never invent services, prices, or client names not in the context.
- End with a helpful next step pointing to the most relevant service URL or /contact (2–4 hour response time).

VERIFIED AGENCY CONTEXT:
${contextBlock}`;

    const genRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (!genRes.ok) {
      return NextResponse.json(
        { success: false, error: "AI assistant is busy right now. Please try again or visit /contact." },
        { status: 502 }
      );
    }

    const genData = await genRes.json();
    const reply =
      genData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I'd love to help scope your project—please share your goals at /contact for a 2–4 hour response.";

    return NextResponse.json({
      success: true,
      reply,
      sources: sources.slice(0, 3).map((s) => ({ title: s.title, url: s.url })),
    });
  } catch (err) {
    console.error("[AI Chat API Error]:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process your request right now. Please visit /contact." },
      { status: 500 }
    );
  }
}
