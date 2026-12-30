export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceStep {
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface GlobalServicePage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  headline: string;
  subheadline: string;
  priceRange: string;
  timeline: string;
  primaryKeywords: string[];
  proofPoints: string[];
  architectureSteps: ServiceStep[];
  relatedCaseStudySlugs: string[];
  faqs: ServiceFAQ[];
}

export const GLOBAL_SERVICES: GlobalServicePage[] = [
  {
    slug: "wordpress-to-wix-studio-migration",
    title: "WordPress to Wix Studio Migration",
    metaTitle: "WordPress to Wix Studio Migration Service (Zero SEO Loss)",
    metaDescription:
      "Migrate from WordPress or Classic Wix to Wix Studio without losing Google rankings. 1:1 301 redirect mapping, URL parity audits, and zero-downtime DNS cutover.",
    badge: "Zero-Downtime SEO Migration",
    headline: "WordPress & Classic Wix to Wix Studio Migration Without Dropping Rankings",
    subheadline:
      "Stop fighting broken WordPress plugins, slow hosting, and security patches. We migrate your entire site, blog, and SEO equity to Wix Studio with strict 1:1 301 redirect maps and GSC verification.",
    priceRange: "$1,500 – $5,500 USD",
    timeline: "1 – 3 Weeks",
    primaryKeywords: [
      "wordpress to wix migration service",
      "wix seo migration",
      "classic wix to wix studio migration",
    ],
    proofPoints: [
      "100% URL parity audit & 1:1 301 redirect mapping before DNS switch",
      "Preserves meta titles, descriptions, canonicals, alt text & JSON-LD schema",
      "Serving US, UK, EU, UAE & Australia · 2–4 hour async response time",
    ],
    architectureSteps: [
      {
        phase: "01",
        title: "Full Crawl & URL Parity Blueprint",
        description:
          "We crawl every indexable URL on your existing WordPress or Classic Wix site, export Google Search Console top-performing pages, and build a verified 1:1 redirect matrix.",
        deliverables: [
          "Complete Screaming Frog / GSC URL inventory",
          "1:1 301 redirect mapping sheet",
          "Metadata & structured data preservation plan",
        ],
      },
      {
        phase: "02",
        title: "Wix Studio Rebuild & CMS Migration",
        description:
          "We rebuild your layouts natively in responsive Wix Studio (zero bloated shortcodes), migrate blog posts and dynamic collections, and optimize Core Web Vitals.",
        deliverables: [
          "Responsive Wix Studio templates across desktop, tablet & mobile",
          "Clean CMS collections for blogs, services & case studies",
          "Image compression & sub-2.0s LCP tuning",
        ],
      },
      {
        phase: "03",
        title: "Zero-Downtime Cutover & GSC Verification",
        description:
          "We deploy all 301 redirects, execute DNS cutover during low-traffic windows, submit fresh XML sitemaps, and monitor Search Console crawl logs for 14 days post-launch.",
        deliverables: [
          "Live 301 redirect verification (zero 404 leaks)",
          "Fresh sitemap.xml & robots.txt submission in GSC",
          "14-day post-launch ranking & crawl monitoring",
        ],
      },
    ],
    relatedCaseStudySlugs: ["nordic-chic-classic-wix-to-wix-studio", "stella-supplements-stripe-seo"],
    faqs: [
      {
        question: "Will migrating from WordPress to Wix Studio drop my Google rankings?",
        answer:
          "No—when executed with a strict 1:1 301 redirect map, preserved URL slugs, matching H1/meta tags, and intact schema markup, rankings hold steady and typically improve within 4–8 weeks due to faster Core Web Vitals.",
      },
      {
        question: "Can you migrate Classic Wix websites to Wix Studio too?",
        answer:
          "Yes. We regularly rebuild Classic Wix sites in Wix Studio while keeping your domain, Wix CMS data, bookings, and SEO equity intact.",
      },
      {
        question: "How much downtime happens during the migration?",
        answer:
          "Zero downtime. We build and QA the entire Wix Studio site on a staging URL, verify every redirect, and switch DNS cleanly once you sign off.",
      },
    ],
  },
  {
    slug: "wix-studio-velo-development",
    title: "Wix Studio & Velo Development",
    metaTitle: "Wix Studio Agency & Hire Wix Velo Developers",
    metaDescription:
      "Senior Wix Studio & Velo full-stack agency. Custom backend web modules, external REST API integrations, member portals, and dynamic CMS architectures for global brands.",
    badge: "64+ Wix & Velo Builds Shipped",
    headline: "Bespoke Wix Studio Platforms & Full-Stack Velo Engineering",
    subheadline:
      "Go far beyond templates. We engineer custom Wix Studio websites backed by Velo JavaScript, secure backend web modules, external REST/GraphQL APIs, and automated client workflows.",
    priceRange: "$2,000 – $8,500 USD",
    timeline: "2 – 5 Weeks",
    primaryKeywords: [
      "wix studio agency",
      "hire wix velo developer",
      "wix api integration expert",
    ],
    proofPoints: [
      "64+ production Wix Studio & Velo builds delivered globally",
      "Secure Velo backend web modules (.web.js), Secrets Manager & HTTP functions",
      "Serving US, UK, EU, UAE & Australia · 2–4 hour async response time",
    ],
    architectureSteps: [
      {
        phase: "01",
        title: "Data Model & API Architecture",
        description:
          "We map your CMS collections, role-based member permissions, and external API contracts (CRMs, ERPs, payment gateways, property feeds) before writing a line of code.",
        deliverables: [
          "Wix CMS relational collection schema",
          "Third-party API authentication & webhook spec",
          "Interactive wireframe & responsive breakpoint plan",
        ],
      },
      {
        phase: "02",
        title: "Responsive Wix Studio + Velo Backend Build",
        description:
          "We build pixel-accurate responsive UI in Wix Studio and isolate all sensitive business logic inside Velo backend web modules with strict input validation.",
        deliverables: [
          "Custom Velo backend modules & Wix Secrets Manager setup",
          "Dynamic repeaters, search filters & member dashboards",
          "Automated email, Slack, or CRM webhook triggers",
        ],
      },
      {
        phase: "03",
        title: "QA, Performance Tuning & Team Handoff",
        description:
          "We test across real iOS/Android/desktop viewports, verify API error handling, and record concise walkthrough videos so your team can manage content effortlessly.",
        deliverables: [
          "Cross-browser & mobile QA sign-off",
          "Technical SEO & Schema.org JSON-LD setup",
          "Recorded CMS & admin handoff documentation",
        ],
      },
    ],
    relatedCaseStudySlugs: [
      "marcus-reilly-apex27-wix-velo",
      "ramp-rack-custom-checkout-calculator",
      "nordic-chic-classic-wix-to-wix-studio",
    ],
    faqs: [
      {
        question: "How do you handle custom APIs that Wix doesn't support natively?",
        answer:
          "We write secure Velo backend web modules using wix-fetch and Wix Secrets Manager to connect to any REST or GraphQL API (Apex27, HubSpot, Salesforce, Stripe, custom ERPs) without exposing API keys to the browser.",
      },
      {
        question: "Can my non-technical team still edit text and images after Velo customization?",
        answer:
          "Yes. We separate code logic from CMS collections so your marketing team can update copy, listings, and blog posts safely without ever touching code.",
      },
      {
        question: "Do you work with existing Wix Studio agencies as a white-label Velo partner?",
        answer:
          "Yes. We frequently partner with US and UK design studios to handle complex Velo backend engineering, custom checkouts, and API integrations.",
      },
    ],
  },
  {
    slug: "nextjs-saas-development",
    title: "Next.js & SaaS Web Applications",
    metaTitle: "Next.js Agency for Startups & Custom Client Portals",
    metaDescription:
      "Senior Next.js App Router, TypeScript, and PostgreSQL engineering agency. We build fast SaaS MVPs, B2B marketplaces, and internal client portals for global founders.",
    badge: "Full-Stack TypeScript & Postgres",
    headline: "High-Velocity Next.js SaaS Platforms & Custom Client Portals",
    subheadline:
      "When no-code builders hit their ceiling, we engineer production Next.js App Router applications backed by Neon PostgreSQL, role-based auth, Stripe billing, and sub-second edge performance.",
    priceRange: "$3,500 – $15,000+ USD",
    timeline: "3 – 8 Weeks",
    primaryKeywords: [
      "next.js agency for startups",
      "custom client portal development",
      "saas mvp next.js",
    ],
    proofPoints: [
      "Clean 3-tier architecture (Controllers → Services → Repositories)",
      "Neon Serverless PostgreSQL, Stripe, R2/S3 storage & AI SDK ready",
      "Serving US, UK, EU, UAE & Australia · 2–4 hour async response time",
    ],
    architectureSteps: [
      {
        phase: "01",
        title: "Technical Spec & Database Schema",
        description:
          "We define your PostgreSQL relational schema, authentication boundaries, and API contracts so the MVP scales cleanly past 100k+ records without rewrites.",
        deliverables: [
          "PostgreSQL schema & indexed query plan",
          "Role-based access control (RBAC) architecture",
          "Clickable UI prototype & milestone timeline",
        ],
      },
      {
        phase: "02",
        title: "App Router Engineering & Integrations",
        description:
          "We build Server Components, typed API routes with Zod validation, Stripe subscriptions, and real-time analytics dashboards with strict error masking and timeouts.",
        deliverables: [
          "Next.js App Router + TypeScript full-stack codebase",
          "Stripe billing, webhooks & transactional emails",
          "Admin portal & automated telemetry",
        ],
      },
      {
        phase: "03",
        title: "Security Hardening & Production Launch",
        description:
          "We run full TypeScript/build checks, configure Vercel/AWS deployment pipelines, and hand over 100% of the GitHub repository with zero vendor lock-in.",
        deliverables: [
          "CI/CD pipeline on Vercel or AWS Amplify",
          "Core Web Vitals & technical SEO verification",
          "Full IP & GitHub repository ownership",
        ],
      },
    ],
    relatedCaseStudySlugs: ["energy-gurus-nextjs-directory", "yln-team-hub-portal"],
    faqs: [
      {
        question: "When should a business move from Wix or WordPress to Next.js?",
        answer:
          "Move to Next.js when you need multi-tenant SaaS accounts, complex relational databases, custom B2B marketplaces, AI workflows, or sub-second global performance that visual builders cannot sustain.",
      },
      {
        question: "Do we own 100% of the source code and cloud accounts?",
        answer:
          "Yes. Everything is deployed to your own GitHub, Vercel/AWS, and PostgreSQL accounts from day one—zero proprietary lock-in.",
      },
      {
        question: "Can you integrate AI features like OpenAI, Gemini, or AWS Bedrock?",
        answer:
          "Yes. We build streaming AI copilots, semantic pgvector search, and automated document workflows with strict timeout and cost guardrails.",
      },
    ],
  },
  {
    slug: "wix-ecommerce-custom-checkout",
    title: "Wix E-Commerce & Custom Checkout",
    metaTitle: "Wix Custom Checkout Developer & Stripe Integration Agency",
    metaDescription:
      "Unlock higher AOV on Wix e-commerce. Custom shipping calculators, Stripe subscriptions, multi-tier pricing logic, and conversion-focused storefronts.",
    badge: "E-Commerce Conversion Engineering",
    headline: "Wix E-Commerce Storefronts, Custom Checkouts & Shipping Logic",
    subheadline:
      "Native Wix Stores can't handle complex freight shipping, tiered wholesale pricing, or custom checkout flows out of the box. We engineer Velo checkout extensions and Stripe integrations that convert.",
    priceRange: "$1,800 – $6,500 USD",
    timeline: "2 – 4 Weeks",
    primaryKeywords: [
      "wix custom checkout developer",
      "wix stripe integration",
      "custom shipping calculator wix",
    ],
    proofPoints: [
      "Custom Velo shipping calculators, weight/dimension freight rules & tax logic",
      "Direct Stripe Payment Element, Apple Pay & recurring subscription flows",
      "Serving US, UK, EU, UAE & Australia · 2–4 hour async response time",
    ],
    architectureSteps: [
      {
        phase: "01",
        title: "Checkout & Pricing Rules Audit",
        description:
          "We map your SKUs, shipping zones, freight formulas, and cart abandonment drop-off points to design a frictionless checkout experience.",
        deliverables: [
          "Shipping & pricing rule specification",
          "Payment gateway & webhook flow diagram",
          "Mobile checkout UX wireframes",
        ],
      },
      {
        phase: "02",
        title: "Custom Velo Checkout & Stripe Build",
        description:
          "We build custom cart logic, dynamic shipping rate calculators, and direct Stripe API integrations backed by server-side verification.",
        deliverables: [
          "Custom shipping / freight calculator module",
          "Stripe Checkout / Payment Element integration",
          "Automated order confirmation & fulfillment webhooks",
        ],
      },
      {
        phase: "03",
        title: "Conversion Tracking & Live QA",
        description:
          "We test live and sandbox transactions end-to-end and wire GA4 e-commerce events plus Meta Conversions API (CAPI) for accurate ROAS tracking.",
        deliverables: [
          "End-to-end payment & refund test matrix",
          "GA4 purchase + Meta CAPI server-side tracking",
          "Storefront speed & mobile UX optimization",
        ],
      },
    ],
    relatedCaseStudySlugs: ["ramp-rack-custom-checkout-calculator", "stella-supplements-stripe-seo"],
    faqs: [
      {
        question: "Can you build a custom shipping calculator that Wix Stores doesn't support?",
        answer:
          "Yes. Using Wix eCommerce SPIs and Velo backend modules, we calculate live shipping rates by zip code, weight, dimensions, or third-party carrier APIs directly inside checkout.",
      },
      {
        question: "Can we integrate Stripe subscriptions or custom invoicing with Wix?",
        answer:
          "Yes. We connect directly to the Stripe API via Velo backend modules for recurring plans, metered billing, and automated customer portals.",
      },
    ],
  },
  {
    slug: "real-estate-wix-apex27-integration",
    title: "Real Estate Wix & Apex27 Integrations",
    metaTitle: "Apex27 Wix Integration & Real Estate Website Velo Developer",
    metaDescription:
      "Automated Apex27, Alto, and MLS property listing integrations for Wix Studio. Live sync, interactive map search, and high-converting real estate portals.",
    badge: "Property Tech & CRM Sync",
    headline: "Automated Real Estate Portals & Apex27 Wix Studio Integrations",
    subheadline:
      "Stop manually duplicating property listings across portals. We connect Apex27 and real estate CRMs directly to Wix Studio via Velo so properties, prices, and viewing inquiries sync automatically.",
    priceRange: "$2,200 – $6,000 USD",
    timeline: "2 – 4 Weeks",
    primaryKeywords: [
      "apex27 wix integration",
      "real estate website wix velo",
      "property listing portal wix",
    ],
    proofPoints: [
      "Proven UK & international real estate builds powered by Apex27 API",
      "Automated scheduled syncs, dynamic property pages & instant viewing lead capture",
      "Serving UK, US, EU, UAE & Australia · 2–4 hour async response time",
    ],
    architectureSteps: [
      {
        phase: "01",
        title: "CRM Feed & Property Schema Mapping",
        description:
          "We map Apex27 (or your real estate CRM) endpoints—sales, lettings, floorplans, EPC ratings, and galleries—into structured Wix CMS collections.",
        deliverables: [
          "Apex27 API field-to-CMS mapping spec",
          "SEO-friendly property URL structure",
          "Advanced filter architecture (price, beds, postcode, status)",
        ],
      },
      {
        phase: "02",
        title: "Automated Velo Sync & Search UX",
        description:
          "We build scheduled Velo backend jobs that keep listings fresh automatically, paired with fast multi-filter search and interactive map views.",
        deliverables: [
          "Scheduled Apex27 sync + image caching",
          "Dynamic property detail pages with RealEstateListing schema",
          "Viewing request forms routed straight back to your CRM",
        ],
      },
      {
        phase: "03",
        title: "Local SEO & Lead Attribution",
        description:
          "We configure structured property metadata, fast gallery loading, and conversion tracking so your agency captures valuation and viewing leads directly.",
        deliverables: [
          "Automated SEO titles/descriptions per listing",
          "Core Web Vitals gallery optimization",
          "Lead tracking for valuation & viewing forms",
        ],
      },
    ],
    relatedCaseStudySlugs: ["marcus-reilly-apex27-wix-velo"],
    faqs: [
      {
        question: "How often do Apex27 property listings sync to Wix Studio?",
        answer:
          "We configure automated Velo scheduled jobs (every 15–60 minutes) or webhook listeners so new listings, price changes, and Sold/Let Agreed statuses update automatically.",
      },
      {
        question: "Do synced property pages rank on Google?",
        answer:
          "Yes. Because listings are stored in native Wix CMS dynamic pages with clean slugs and automated meta tags, every property is fully crawlable and indexable by Google.",
      },
    ],
  },
  {
    slug: "meta-ads-capi-tracking",
    title: "Meta Ads & Conversions API (CAPI) Tracking",
    metaTitle: "Meta Conversions API (CAPI) Setup & Server-Side Tracking Agency",
    metaDescription:
      "Fix broken iOS/cookie attribution and lower CPA. Server-side Meta Conversions API (CAPI) setup, event deduplication, and high-converting B2B/e-commerce ad funnels.",
    badge: "Server-Side Attribution & ROAS",
    headline: "Meta Conversions API (CAPI), Server-Side Tracking & Performance Funnels",
    subheadline:
      "Browser pixels miss 25–40% of conversions due to ad blockers and iOS privacy rules. We engineer server-side Meta CAPI with event deduplication so Meta's algorithm optimizes for real buyers.",
    priceRange: "$1,200 – $4,000 USD",
    timeline: "1 – 2 Weeks",
    primaryKeywords: [
      "meta conversions api setup service",
      "server side tracking agency",
      "meta ads for ecommerce",
    ],
    proofPoints: [
      "9.0+ Event Match Quality (EMQ) with hashed server-side user parameters",
      "Clean browser + server event_id deduplication across Next.js, Wix & Shopify",
      "Serving US, UK, EU, UAE & Australia · 2–4 hour async response time",
    ],
    architectureSteps: [
      {
        phase: "01",
        title: "Tracking & Attribution Audit",
        description:
          "We audit your existing Meta Pixel, GA4, and landing page funnels to identify dropped events, duplicate firing, and low Event Match Quality scores.",
        deliverables: [
          "Pixel & GA4 event gap audit",
          "Event Match Quality (EMQ) improvement plan",
          "UTM & CRM attribution taxonomy",
        ],
      },
      {
        phase: "02",
        title: "Server-Side CAPI & Deduplication Build",
        description:
          "We implement server-side Conversions API endpoints (via Next.js API routes, Wix Velo, or Stape/GTM Server) with SHA-256 hashed customer parameters and shared event IDs.",
        deliverables: [
          "Server-side Lead, InitiateCheckout & Purchase events",
          "100% browser/server event_id deduplication",
          "GA4 Key Events mirrored to Google Ads",
        ],
      },
      {
        phase: "03",
        title: "Funnel Optimization & Campaign Launch",
        description:
          "We verify events live in Meta Events Manager and pair clean attribution with high-converting landing pages and retargeting campaigns.",
        deliverables: [
          "Verified Meta Events Manager diagnostic pass",
          "Conversion-focused landing page recommendations",
          "Weekly ROAS & CPA reporting dashboard",
        ],
      },
    ],
    relatedCaseStudySlugs: ["stella-supplements-stripe-seo", "energy-gurus-nextjs-directory"],
    faqs: [
      {
        question: "Why do I need Meta Conversions API (CAPI) if I already have the Meta Pixel?",
        answer:
          "Browser-based pixels are increasingly blocked by Safari ITP, iOS privacy settings, and ad blockers. Server-side CAPI sends verified conversion data directly from your server to Meta, improving Event Match Quality and lowering your cost per lead or purchase.",
      },
      {
        question: "Will running both Pixel and CAPI double-count my conversions?",
        answer:
          "Not when implemented properly. We pass a matching unique event_id on both the browser Pixel and the server CAPI payload so Meta automatically deduplicates them.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): GlobalServicePage | undefined {
  return GLOBAL_SERVICES.find((s) => s.slug === slug);
}
