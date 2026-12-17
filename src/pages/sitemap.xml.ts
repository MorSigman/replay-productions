import type { APIRoute } from "astro";

// Indexable pages only (legal pages are noindex). Without site.url a sitemap
// cannot hold absolute URLs, so the file is empty until the domain is set.
const pages = [{ path: "/", priority: "1.0" }];

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? pages.map((p) => `  <url><loc>${new URL(p.path, site).href}</loc><priority>${p.priority}</priority></url>`).join("\n")
    : "";
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
