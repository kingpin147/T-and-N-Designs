"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, X, Send, Sparkles, ArrowUpRight } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  sources?: Array<{ title: string; url: string }>;
}

const STARTER_PROMPTS = [
  "WordPress to Wix Studio migration cost?",
  "Build a Next.js SaaS MVP",
  "Apex27 Wix Velo integration",
];

export default function AiChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm the T & N Designs AI Advisor. Ask me about Wix Studio migrations, Velo API integrations, Next.js builds, or USD pricing.",
    },
  ]);

  // Hide on admin & private Chrome extension routes
  if (
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/extension") ||
    pathname?.startsWith("/localsop")
  ) {
    return null;
  }

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();
      if (data.success && data.reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.reply, sources: data.sources || [] },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: data.error || "Please reach out at /contact and our team will reply within 2–4 hours.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Connection issue—please reach out directly at /contact for a 2–4 hour response.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 90 }}>
      {open ? (
        <div
          style={{
            width: "min(380px, calc(100vw - 32px))",
            height: "500px",
            maxHeight: "calc(100vh - 100px)",
            background: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.18)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "#0F2942",
              color: "#FFFFFF",
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Sparkles size={16} />
              <div>
                <div style={{ fontSize: "14px", fontWeight: 700 }}>T &amp; N AI Advisor</div>
                <div style={{ fontSize: "11px", color: "#CBD5E1" }}>
                  Instant answers · Pricing &amp; Architecture
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
              style={{
                background: "transparent",
                border: "none",
                color: "#CBD5E1",
                cursor: "pointer",
                padding: "4px",
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              background: "#F8FAFC",
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "88%",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  fontSize: "13.5px",
                  lineHeight: 1.55,
                  background: m.role === "user" ? "#0F2942" : "#FFFFFF",
                  color: m.role === "user" ? "#FFFFFF" : "#0F172A",
                  border: m.role === "user" ? "none" : "1px solid #E2E8F0",
                  whiteSpace: "pre-wrap",
                }}
              >
                {m.text}
                {m.sources && m.sources.length > 0 && (
                  <div
                    style={{
                      marginTop: "10px",
                      paddingTop: "8px",
                      borderTop: "1px solid #F1F5F9",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    {m.sources.map((s, idx) => (
                      <Link
                        key={idx}
                        href={s.url}
                        onClick={() => setOpen(false)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#0F2942",
                          textDecoration: "none",
                        }}
                      >
                        <span>{s.title}</span>
                        <ArrowUpRight size={12} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {messages.length === 1 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "4px" }}>
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#FFFFFF",
                      border: "1px solid #CBD5E1",
                      color: "#0F2942",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div style={{ fontSize: "12.5px", color: "#64748B", fontStyle: "italic" }}>
                Searching T &amp; N Designs knowledge base...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{
              padding: "12px",
              borderTop: "1px solid #E2E8F0",
              background: "#FFFFFF",
              display: "flex",
              gap: "8px",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, Wix, Next.js..."
              maxLength={500}
              style={{
                flex: 1,
                padding: "9px 12px",
                borderRadius: "8px",
                border: "1px solid #CBD5E1",
                fontSize: "13.5px",
                color: "#0F172A",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              style={{
                padding: "9px 12px",
                borderRadius: "8px",
                background: "#0F2942",
                color: "#FFFFFF",
                border: "none",
                cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                opacity: loading || !input.trim() ? 0.5 : 1,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open T & N Designs AI Advisor"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 18px",
            borderRadius: "999px",
            background: "#0F2942",
            color: "#FFFFFF",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 10px 28px rgba(15, 41, 66, 0.28)",
            fontSize: "14px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <MessageSquare size={17} />
          <span>Ask AI Advisor</span>
        </button>
      )}
    </div>
  );
}
