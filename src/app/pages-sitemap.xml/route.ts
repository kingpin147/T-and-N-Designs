import { GLOBAL_SERVICES } from "@/data/services";
import { CASE_STUDIES } from "@/data/case-studies";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = "https://www.tnndesigns.com";
  const today = new Date().toISOString().split("T")[0];

  const staticPaths = [
    "",
    "/about",
    "/careers",
    "/work",
    "/services",
    "/process",
    "/reviews",
    "/faq",
    "/contact",
    "/blog",
  ];

  const servicePaths = GLOBAL_SERVICES.map((s) => `/services/${s.slug}`);
  const caseStudyPaths = CASE_STUDIES.map((cs) => `/work/${cs.slug}`);
  const allPaths = [...staticPaths, ...servicePaths, ...caseStudyPaths];

  const urlsXml = allPaths
    .map(
      (p) => `  <url>
    <loc>${baseUrl}${p}</loc>
    <lastmod>${today}</lastmod>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
