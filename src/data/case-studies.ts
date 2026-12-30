export interface CaseStudy {
  slug: string;
  clientName: string;
  metaTitle: string;
  metaDescription: string;
  region: string;
  industry: string;
  stack: string[];
  parentServiceSlug: string;
  parentServiceAnchor: string;
  headlineResult: string;
  metrics: Array<{ label: string; value: string }>;
  clientContext: string;
  technicalBottleneck: string;
  architectureBuilt: string[];
  measurableResult: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "marcus-reilly-apex27-wix-velo",
    clientName: "Marcus Reilly Property Listings",
    metaTitle: "Marcus Reilly Apex27 Wix Velo Integration Case Study",
    metaDescription:
      "How T & N Designs integrated the Apex27 real estate API into Wix Studio using Velo backend web modules for automated property syncing and lead capture.",
    region: "United Kingdom",
    industry: "Real Estate & Property Tech",
    stack: ["Wix Studio", "Velo Backend Web Modules", "Apex27 REST API", "Wix CMS"],
    parentServiceSlug: "real-estate-wix-apex27-integration",
    parentServiceAnchor: "custom Apex27 Wix Velo API integration",
    headlineResult:
      "Eliminated 100% of manual property re-entry with automated Apex27-to-Wix CMS synchronization and dynamic SEO property pages.",
    metrics: [
      { label: "Manual Listing Entry", value: "0 hrs/wk" },
      { label: "Sync Latency", value: "Automated" },
      { label: "Property Page Indexing", value: "100% Dynamic" },
    ],
    clientContext:
      "Marcus Reilly operates a UK property agency managing active residential sales and lettings inside Apex27 CRM. Their previous website required manual copy-pasting of property descriptions, prices, and photos whenever a listing changed.",
    technicalBottleneck:
      "Wix does not offer a native Apex27 connector. Attempting client-side API calls would expose private CRM tokens, hit CORS limits, and prevent Google from indexing individual property URLs.",
    architectureBuilt: [
      "Engineered secure Velo backend web modules (.web.js) storing Apex27 API credentials inside Wix Secrets Manager.",
      "Built an automated scheduled sync job mapping Apex27 sales/lettings feeds, galleries, and status flags into structured Wix CMS collections.",
      "Created dynamic SEO-friendly property detail pages with multi-parameter search filters (price, bedrooms, status, location) and direct viewing inquiry forms.",
    ],
    measurableResult:
      "Every new listing, price reduction, and Sold/Let Agreed status now updates on the live site automatically. The agency eliminated hours of weekly admin work while gaining clean, crawlable property URLs.",
  },
  {
    slug: "nordic-chic-classic-wix-to-wix-studio",
    clientName: "Nordic Chic France",
    metaTitle: "Nordic Chic France Classic Wix to Wix Studio Migration Case Study",
    metaDescription:
      "Full Classic Wix to Wix Studio redesign and SEO-safe migration for Nordic Chic France with improved mobile responsiveness and preserved search equity.",
    region: "France / Europe",
    industry: "Interior Design & Lifestyle E-Commerce",
    stack: ["Wix Studio", "Responsive CSS Grid", "301 Redirect Mapping", "Technical SEO"],
    parentServiceSlug: "wordpress-to-wix-studio-migration",
    parentServiceAnchor: "Classic Wix to Wix Studio migration",
    headlineResult:
      "Modernized a legacy Classic Wix storefront into a fluid, responsive Wix Studio experience with zero ranking loss during cutover.",
    metrics: [
      { label: "Ranking Drop", value: "0%" },
      { label: "Mobile Breakpoints", value: "Fluid Grid" },
      { label: "Downtime at Cutover", value: "0 mins" },
    ],
    clientContext:
      "Nordic Chic France needed to elevate its brand presentation for European buyers while preserving years of organic Google rankings accumulated on its legacy Classic Wix site.",
    technicalBottleneck:
      "Classic Wix's fixed-pixel editor caused layout clipping on modern tablets and large monitors, slowed mobile load times, and limited custom merchandising layouts.",
    architectureBuilt: [
      "Audited all indexed URLs and mapped 1:1 URL parity and 301 redirects before starting the visual rebuild.",
      "Rebuilt the entire storefront natively in Wix Studio using responsive CSS Grid, fluid typography, and optimized WebP imagery.",
      "Preserved all meta titles, canonicals, product schema, and Search Console verification through a zero-downtime launch.",
    ],
    measurableResult:
      "Delivered a luxury European storefront with crisp responsiveness across every device, faster mobile page speed, and uninterrupted organic search visibility.",
  },
  {
    slug: "ramp-rack-custom-checkout-calculator",
    clientName: "The Ramp Rack",
    metaTitle: "The Ramp Rack Custom Wix Checkout & Shipping Calculator Case Study",
    metaDescription:
      "Custom Velo checkout and dynamic shipping rate calculator built for The Ramp Rack to handle oversized freight rules accurately on Wix.",
    region: "United States",
    industry: "Automotive & Heavy-Duty E-Commerce",
    stack: ["Wix Studio", "Velo eCommerce SPI", "Custom Shipping Logic", "Stripe / Payments"],
    parentServiceSlug: "wix-ecommerce-custom-checkout",
    parentServiceAnchor: "Wix custom checkout and shipping calculator development",
    headlineResult:
      "Replaced manual freight quoting with an instant, accurate custom checkout and shipping calculator built in Wix Velo.",
    metrics: [
      { label: "Checkout Automation", value: "100% Live" },
      { label: "Freight Pricing Errors", value: "Eliminated" },
      { label: "Platform", value: "Wix Velo" },
    ],
    clientContext:
      "The Ramp Rack sells heavy-duty automotive ramp and rack systems across the United States where shipping costs vary dramatically by product dimensions, weight, and destination region.",
    technicalBottleneck:
      "Standard Wix Stores flat-rate shipping rules either overcharged nearby customers (killing conversion) or undercharged distant freight shipments (destroying margin).",
    architectureBuilt: [
      "Architected a custom Velo backend shipping calculator evaluating cart item dimensions, quantity tiers, and destination rules in real time.",
      "Integrated the custom calculation seamlessly into the checkout flow with clear line-item transparency for buyers.",
      "Hardened backend validation so pricing and shipping totals cannot be tampered with client-side.",
    ],
    measurableResult:
      "Buyers now complete oversized orders online in one session without waiting for manual email quotes, protecting margins while lifting checkout completion.",
  },
  {
    slug: "stella-supplements-stripe-seo",
    clientName: "Stella Supplements",
    metaTitle: "Stella Supplements Stripe Payments & E-Commerce SEO Case Study",
    metaDescription:
      "How T & N Designs boosted e-commerce conversion for Stella Supplements with seamless Stripe payments, Core Web Vitals tuning, and technical SEO.",
    region: "United States / Global",
    industry: "Health & Wellness E-Commerce",
    stack: ["Wix Studio", "Stripe API", "Technical SEO", "Conversion Optimization"],
    parentServiceSlug: "wix-ecommerce-custom-checkout",
    parentServiceAnchor: "Wix Stripe integration and e-commerce optimization",
    headlineResult:
      "Streamlined checkout with seamless Stripe payment processing paired with structured product SEO and faster mobile load times.",
    metrics: [
      { label: "Payment Flow", value: "Stripe Native" },
      { label: "Product Schema", value: "Full JSON-LD" },
      { label: "Mobile UX", value: "Optimized" },
    ],
    clientContext:
      "Stella Supplements operates in a competitive D2C wellness market where slow product pages and clunky mobile checkouts immediately spike ad CPA.",
    technicalBottleneck:
      "Fragmented payment steps, unoptimized product images, and missing structured product metadata limited both paid ROAS and organic product discovery.",
    architectureBuilt: [
      "Implemented a streamlined Stripe payment flow supporting fast mobile checkout and clear order confirmations.",
      "Re-engineered product page hierarchy, heading structure, and Product JSON-LD schema for Google Shopping and organic rich snippets.",
      "Compressed media assets and tightened mobile tap targets to reduce friction from landing to purchase.",
    ],
    measurableResult:
      "Delivered a faster, cleaner D2C storefront ready for scalable Meta Ads and organic search acquisition with reliable payment attribution.",
  },
  {
    slug: "energy-gurus-nextjs-directory",
    clientName: "Energy Gurus Online & CRM",
    metaTitle: "Energy Gurus Online Next.js Clean Energy Marketplace & CRM Case Study",
    metaDescription:
      "Full-stack Next.js and PostgreSQL B2B/B2C clean energy marketplace and enterprise CRM built by T & N Designs.",
    region: "United States / Global",
    industry: "Clean Energy Marketplace & B2B SaaS",
    stack: ["Next.js App Router", "TypeScript", "PostgreSQL", "Custom CRM Portal"],
    parentServiceSlug: "nextjs-saas-development",
    parentServiceAnchor: "Next.js SaaS and custom marketplace development",
    headlineResult:
      "Engineered a high-velocity B2B/B2C clean energy marketplace paired with a dedicated internal CRM and operations portal.",
    metrics: [
      { label: "Architecture", value: "Next.js + Postgres" },
      { label: "Modules", value: "Marketplace + CRM" },
      { label: "Access Control", value: "Role-Based" },
    ],
    clientContext:
      "Energy Gurus Online needed a unified digital platform connecting solar contractors, manufacturers, and homeowners—backed by an enterprise CRM to manage high-ticket inquiries.",
    technicalBottleneck:
      "Off-the-shelf website builders could not support multi-role contractor accounts, relational directory filtering, and tightly integrated CRM pipeline workflows.",
    architectureBuilt: [
      "Built a custom Next.js App Router web application with server-rendered directory pages for fast organic indexing.",
      "Designed a relational PostgreSQL schema powering contractor profiles, lead routing, and CRM pipeline status tracking.",
      "Engineered a role-based admin and operations hub giving the internal team real-time visibility into inquiries and partner activity.",
    ],
    measurableResult:
      "Launched a scalable, code-owned clean energy marketplace and CRM that operates with sub-second page transitions and zero third-party SaaS seat bloat.",
  },
  {
    slug: "yln-team-hub-portal",
    clientName: "YLN Team HUB",
    metaTitle: "YLN Team HUB Enterprise Internal Operations Portal Case Study",
    metaDescription:
      "Custom full-stack internal operations and leadership enablement portal built with Next.js, role-based authentication, and structured workflows.",
    region: "United States",
    industry: "Enterprise Operations & Leadership Enablement",
    stack: ["Next.js App Router", "TypeScript", "PostgreSQL", "Role-Based Auth"],
    parentServiceSlug: "nextjs-saas-development",
    parentServiceAnchor: "custom client portal and Next.js development",
    headlineResult:
      "Consolidated scattered team spreadsheets and resources into one secure, role-based internal operations portal.",
    metrics: [
      { label: "Security Model", value: "RBAC Protected" },
      { label: "Stack", value: "Next.js + SQL" },
      { label: "Ownership", value: "100% Custom IP" },
    ],
    clientContext:
      "Your Leadership Network (YLN) required a centralized, private operations portal where leadership teams could access training materials, operational dashboards, and internal tools securely.",
    technicalBottleneck:
      "Managing permissions across disconnected third-party tools created login friction, inconsistent data, and high recurring per-seat licensing costs.",
    architectureBuilt: [
      "Engineered a full-stack Next.js portal with strict server-side session verification and role-based access control.",
      "Created clean, scannable dashboard views designed for non-technical leadership teams on both desktop and mobile.",
      "Deployed on modern serverless infrastructure with automated backups and zero per-seat SaaS fees.",
    ],
    measurableResult:
      "Provided YLN with a fast, branded internal hub that scales effortlessly across new team members while keeping all operational data under their full ownership.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
