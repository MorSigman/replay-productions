import type { APIRoute } from "astro";

// The sitemap line needs an absolute URL, so it appears once site.url is set in src/data/site.json.
export const GET: APIRoute = ({ site }) =>
  new Response(
    ["User-agent: *", "Allow: /", "Disallow: /404", ...(site ? [`Sitemap: ${new URL("sitemap.xml", site).href}`] : [])].join("\n") + "\n",
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
