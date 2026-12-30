import React from "react";
import Image from "next/image";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { neon } from "@neondatabase/serverless";
import { Clock, Calendar, ArrowRight, Share2, Sparkles } from "lucide-react";

import { fetchPostBySlug, fetchPosts } from "@/lib/db";
import { Post } from "@/types";
import FormattedContent from "@/components/FormattedContent";
import ViewTracker from "@/components/ViewTracker";

// Next.js Route Segment Cache (ISR: 1 hour background revalidation or instant on-demand)
export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await fetchPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await fetchPostBySlug(resolvedParams.slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: `${post.title}`,
    description: post.excerpt || post.content.slice(0, 160),
    openGraph: {
      title: post.title,
      description: post.excerpt || post.content.slice(0, 160),
      images: post.coverImageUrl ? [post.coverImageUrl] : [],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await fetchPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <article style={{ minHeight: "100vh", paddingTop: "130px", paddingBottom: "120px", background: "#ffffff", color: "#1b2933" }}>
      <ViewTracker type="post" slug={post.slug} />
      <div className="container" style={{ maxWidth: "860px" }}>
        {/* Metadata */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "13px", color: "#64748b", marginBottom: "20px", flexWrap: "wrap" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Calendar size={14} /> {new Date(post.publishedAt).toLocaleDateString()}
          </span>
          <span>•</span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Clock size={14} /> {post.readTime} min read
          </span>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: "clamp(32px, 5vw, 50px)", fontWeight: 800, color: "#1b2933", letterSpacing: "-0.025em", lineHeight: 1.18, marginBottom: "28px" }}>
          {post.title}
        </h1>

        {/* Lead Excerpt */}
        {post.excerpt && (
          <p style={{ fontSize: "19px", color: "#465868", lineHeight: 1.6, marginBottom: "36px", fontStyle: "italic", borderLeft: "3px solid #123968", paddingLeft: "20px" }}>
            {post.excerpt}
          </p>
        )}

        {/* Cover Image */}
        {post.coverImageUrl && (
          <div style={{ position: "relative", width: "100%", height: "clamp(220px, 45vw, 420px)", borderRadius: "14px", overflow: "hidden", marginBottom: "48px", background: "#f1f5f9", border: "1px solid #e2e8f0" }}>
            <Image
              src={post.coverImageUrl}
              alt={post.title}
              fill
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
        )}

        {/* Article Body */}
        <div style={{ marginBottom: "60px" }}>
          <FormattedContent content={post.content} type="blog" />
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "60px", borderTop: "1px solid #e2e8f0", paddingTop: "24px" }}>
            <span style={{ fontSize: "13px", color: "#64748b" }}>Topics:</span>
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: "12px",
                  background: "#f1f5f9",
                  color: "#475569",
                  border: "1px solid #e2e8f0",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontWeight: 500,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Commercial Conversion Banner — Monetizing Technical & Buyer Posts */}
        <div
          style={{
            padding: "40px 32px",
            textAlign: "center",
            background: "#0F2942",
            color: "#FFFFFF",
            borderRadius: "16px",
          }}
        >
          <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#94A3B8", marginBottom: "10px" }}>
            Serving US, UK, EU, UAE &amp; Global Teams · 2–4 hr Response
          </div>
          <h3 style={{ fontSize: "26px", fontWeight: 800, color: "#FFFFFF", marginBottom: "12px" }}>
            Need a Next.js MVP, Wix Studio Migration, or Architecture Audit?
          </h3>
          <p style={{ color: "#CBD5E1", fontSize: "15.5px", maxWidth: "580px", margin: "0 auto 24px auto", lineHeight: 1.6 }}>
            Stop piecing together brittle stacks. Explore fixed USD pricing and engineering blueprints for your platform.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
            <Link
              href="/services/nextjs-saas-development"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 22px",
                borderRadius: "10px",
                background: "#FFFFFF",
                color: "#0F2942",
                fontWeight: 700,
                fontSize: "14.5px",
                textDecoration: "none",
              }}
            >
              Next.js &amp; SaaS Builds <ArrowRight size={15} />
            </Link>
            <Link
              href="/services/wordpress-to-wix-studio-migration"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 22px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.12)",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.25)",
                fontWeight: 600,
                fontSize: "14.5px",
                textDecoration: "none",
              }}
            >
              Wix Studio Migrations
            </Link>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 22px",
                borderRadius: "10px",
                background: "transparent",
                color: "#E2E8F0",
                border: "1px solid rgba(255,255,255,0.2)",
                fontWeight: 600,
                fontSize: "14.5px",
                textDecoration: "none",
              }}
            >
              Book Free Audit
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
