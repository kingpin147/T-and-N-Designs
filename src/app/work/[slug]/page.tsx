import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Globe, Layers } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/case-studies";
import ThreeHeroCanvas from "@/components/ThreeHeroCanvas";

export const revalidate = 3600;

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };

  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: {
      canonical: `https://www.tnndesigns.com/work/${study.slug}`,
    },
    openGraph: {
      title: `${study.metaTitle} | T & N Designs`,
      description: study.metaDescription,
      url: `https://www.tnndesigns.com/work/${study.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.metaTitle,
    description: study.metaDescription,
    author: {
      "@type": "Organization",
      name: "T & N Designs",
      url: "https://www.tnndesigns.com",
    },
    publisher: {
      "@type": "Organization",
      name: "T & N Designs",
      url: "https://www.tnndesigns.com",
    },
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        paddingTop: "125px",
        paddingBottom: "100px",
        background: "#ffffff",
        color: "#0F172A",
        overflow: "hidden",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ThreeHeroCanvas />

      <div className="container" style={{ maxWidth: "980px", position: "relative", zIndex: 1 }}>
        <Link
          href="/work"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "14px",
            fontWeight: 600,
            color: "#64748B",
            textDecoration: "none",
            marginBottom: "28px",
          }}
        >
          <ArrowLeft size={15} /> Back to Client Work
        </Link>

        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "#F1F5F9",
              border: "1px solid #E2E8F0",
              color: "#0F2942",
              fontSize: "13px",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            <Globe size={14} /> {study.region} · {study.industry}
          </div>

          <h1
            style={{
              fontSize: "clamp(30px, 4.2vw, 46px)",
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.025em",
              lineHeight: 1.15,
              marginBottom: "16px",
            }}
          >
            {study.clientName}
          </h1>

          <p style={{ fontSize: "18px", color: "#475569", lineHeight: 1.65 }}>
            {study.headlineResult}
          </p>
        </div>

        {/* Metrics Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "48px",
          }}
        >
          {study.metrics.map((m, idx) => (
            <div
              key={idx}
              style={{
                padding: "20px 22px",
                borderRadius: "14px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
                {m.label}
              </div>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "#0F2942" }}>
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* 4-Block B2B Case Study Structure */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px", marginBottom: "56px" }}>
          <section style={{ padding: "28px", borderRadius: "16px", background: "#FFFFFF", border: "1px solid #E2E8F0" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#0F172A", marginBottom: "10px" }}>
              1. Client Context &amp; Region
            </h2>
            <p style={{ fontSize: "15.5px", color: "#475569", lineHeight: 1.7, margin: 0 }}>
              {study.clientContext}
            </p>
          </section>

          <section style={{ padding: "28px", borderRadius: "16px", background: "#FFFFFF", border: "1px solid #E2E8F0" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#0F172A", marginBottom: "10px" }}>
              2. Technical Bottleneck
            </h2>
            <p style={{ fontSize: "15.5px", color: "#475569", lineHeight: 1.7, margin: 0 }}>
              {study.technicalBottleneck}
            </p>
          </section>

          <section style={{ padding: "28px", borderRadius: "16px", background: "#FFFFFF", border: "1px solid #E2E8F0" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#0F172A", marginBottom: "14px" }}>
              3. Architecture Built
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "18px" }}>
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "5px 12px",
                    borderRadius: "8px",
                    background: "#F1F5F9",
                    color: "#0F2942",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  <Layers size={13} /> {tech}
                </span>
              ))}
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {study.architectureBuilt.map((item, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px", color: "#334155", lineHeight: 1.6 }}>
                  <Check size={17} style={{ color: "#0F2942", flexShrink: 0, marginTop: "4px" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section style={{ padding: "28px", borderRadius: "16px", background: "#F8FAFC", border: "1px solid #CBD5E1" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#0F172A", marginBottom: "10px" }}>
              4. Measurable Result
            </h2>
            <p style={{ fontSize: "15.5px", color: "#334155", lineHeight: 1.7, marginBottom: "18px" }}>
              {study.measurableResult}
            </p>
            <p style={{ fontSize: "14.5px", color: "#475569", margin: 0 }}>
              Need a similar build? Explore our{" "}
              <Link
                href={`/services/${study.parentServiceSlug}`}
                style={{ color: "#0F2942", fontWeight: 700, textDecoration: "underline" }}
              >
                {study.parentServiceAnchor}
              </Link>{" "}
              service page for pricing, architecture steps, and FAQs.
            </p>
          </section>
        </div>

        {/* Direct CTA */}
        <div
          style={{
            padding: "36px 30px",
            borderRadius: "20px",
            background: "#0F2942",
            color: "#FFFFFF",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div style={{ maxWidth: "560px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>
              Want results like {study.clientName}?
            </h2>
            <p style={{ color: "#CBD5E1", fontSize: "15px", margin: 0 }}>
              Tell us about your platform and goals. We reply within 2–4 business hours with a tailored architecture plan.
            </p>
          </div>
          <Link
            href={`/services/${study.parentServiceSlug}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 24px",
              borderRadius: "10px",
              background: "#FFFFFF",
              color: "#0F2942",
              fontWeight: 700,
              fontSize: "15px",
              textDecoration: "none",
            }}
          >
            View Service &amp; Pricing <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
