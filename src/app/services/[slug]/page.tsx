import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, DollarSign, Globe, ShieldCheck, ArrowLeft } from "lucide-react";
import { GLOBAL_SERVICES, getServiceBySlug } from "@/data/services";
import { CASE_STUDIES } from "@/data/case-studies";
import ThreeHeroCanvas from "@/components/ThreeHeroCanvas";

export const revalidate = 3600;

export async function generateStaticParams() {
  return GLOBAL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://www.tnndesigns.com/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | T & N Designs`,
      description: service.metaDescription,
      url: `https://www.tnndesigns.com/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedStudies = CASE_STUDIES.filter((cs) =>
    service.relatedCaseStudySlugs.includes(cs.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.metaDescription,
        url: `https://www.tnndesigns.com/services/${service.slug}`,
        provider: {
          "@type": "Organization",
          name: "T & N Designs",
          url: "https://www.tnndesigns.com",
        },
        areaServed: [
          "United States",
          "United Kingdom",
          "Canada",
          "Australia",
          "United Arab Emirates",
          "Europe",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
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

      <div className="container" style={{ maxWidth: "1140px", position: "relative", zIndex: 1 }}>
        {/* Back Breadcrumb */}
        <Link
          href="/services"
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
          <ArrowLeft size={15} /> All Services &amp; Capabilities
        </Link>

        {/* Above-the-Fold Global Positioning */}
        <div style={{ maxWidth: "860px", marginBottom: "48px" }}>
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
              marginBottom: "18px",
            }}
          >
            <Globe size={14} /> {service.badge} · Serving US, UK, EU, UAE &amp; AU
          </div>

          <h1
            style={{
              fontSize: "clamp(32px, 4.4vw, 50px)",
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.025em",
              lineHeight: 1.12,
              marginBottom: "20px",
            }}
          >
            {service.headline}
          </h1>

          <p style={{ fontSize: "18px", color: "#475569", lineHeight: 1.65, marginBottom: "28px" }}>
            {service.subheadline}
          </p>

          {/* Pricing & Timeline Anchor Strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 16px",
                borderRadius: "10px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                fontSize: "14px",
                fontWeight: 600,
                color: "#0F2942",
              }}
            >
              <DollarSign size={16} /> Typical Investment: {service.priceRange}
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 16px",
                borderRadius: "10px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                fontSize: "14px",
                fontWeight: 600,
                color: "#0F2942",
              }}
            >
              <Clock size={16} /> Delivery: {service.timeline}
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 16px",
                borderRadius: "10px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                fontSize: "14px",
                fontWeight: 600,
                color: "#0F2942",
              }}
            >
              <ShieldCheck size={16} /> 2–4 hr Async Response
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 26px",
                borderRadius: "10px",
                background: "#0F2942",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
              }}
            >
              Request a Proposal <ArrowRight size={16} />
            </Link>
            <Link
              href="/work"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 24px",
                borderRadius: "10px",
                background: "#FFFFFF",
                color: "#0F2942",
                border: "1px solid #CBD5E1",
                fontWeight: 600,
                fontSize: "15px",
                textDecoration: "none",
              }}
            >
              View Live Portfolio
            </Link>
          </div>
        </div>

        {/* Proof Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            marginBottom: "64px",
          }}
        >
          {service.proofPoints.map((point, i) => (
            <div
              key={i}
              style={{
                padding: "18px 20px",
                borderRadius: "12px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                fontSize: "14px",
                color: "#334155",
                lineHeight: 1.5,
              }}
            >
              <Check size={18} style={{ color: "#0F2942", flexShrink: 0, marginTop: "2px" }} />
              <span>{point}</span>
            </div>
          ))}
        </div>

        {/* 3-Step Technical Architecture */}
        <section style={{ marginBottom: "72px" }}>
          <h2
            style={{
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 800,
              color: "#0F172A",
              marginBottom: "10px",
            }}
          >
            Technical Delivery Architecture
          </h2>
          <p style={{ color: "#64748B", fontSize: "16px", marginBottom: "32px" }}>
            Exact engineering milestones—no vague agency hand-waving.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {service.architectureSteps.map((step) => (
              <div
                key={step.phase}
                style={{
                  padding: "28px",
                  borderRadius: "16px",
                  background: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: "#0F2942",
                    background: "#E2E8F0",
                    display: "inline-block",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    marginBottom: "14px",
                  }}
                >
                  STEP {step.phase}
                </div>
                <h3 style={{ fontSize: "19px", fontWeight: 700, color: "#0F172A", marginBottom: "10px" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.6, marginBottom: "16px" }}>
                  {step.description}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {step.deliverables.map((d, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13.5px", color: "#334155" }}>
                      <Check size={14} style={{ color: "#0F2942", flexShrink: 0 }} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Related Case Studies */}
        {relatedStudies.length > 0 && (
          <section style={{ marginBottom: "72px" }}>
            <h2
              style={{
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 800,
                color: "#0F172A",
                marginBottom: "24px",
              }}
            >
              Verified Client Case Studies
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "24px",
              }}
            >
              {relatedStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/work/${cs.slug}`}
                  style={{
                    display: "block",
                    padding: "24px",
                    borderRadius: "16px",
                    background: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#64748B", marginBottom: "8px" }}>
                    {cs.region} · {cs.stack.slice(0, 2).join(" / ")}
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#0F172A", marginBottom: "8px" }}>
                    {cs.clientName}
                  </h3>
                  <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.55, marginBottom: "14px" }}>
                    {cs.headlineResult}
                  </p>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13.5px", fontWeight: 700, color: "#0F2942" }}>
                    Read Case Study <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Niche FAQ Section */}
        <section style={{ marginBottom: "64px" }}>
          <h2
            style={{
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 800,
              color: "#0F172A",
              marginBottom: "24px",
            }}
          >
            Frequently Asked Questions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {service.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  padding: "22px 24px",
                  borderRadius: "14px",
                  background: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                }}
              >
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#0F172A", marginBottom: "8px" }}>
                  {faq.question}
                </h3>
                <p style={{ fontSize: "14.5px", color: "#475569", lineHeight: 1.65, margin: 0 }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div
          style={{
            padding: "40px 32px",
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
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "8px" }}>
              Ready to scope your {service.title.toLowerCase()} project?
            </h2>
            <p style={{ color: "#CBD5E1", fontSize: "15px", margin: 0 }}>
              Share your current URL and goals. We reply within 2–4 business hours with a clear architecture plan and fixed USD quote.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 26px",
              borderRadius: "10px",
              background: "#FFFFFF",
              color: "#0F2942",
              fontWeight: 700,
              fontSize: "15px",
              textDecoration: "none",
            }}
          >
            Start Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
