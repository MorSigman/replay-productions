import { defineConfig } from "astro/config";
import site from "./src/data/site.json" with { type: "json" };

// The form posts with fetch() to an external endpoint (see src/data/site.json),
// so its origin must be allowed in connect-src. Empty endpoint = same-origin only.
const formOrigin = site.form.endpoint ? new URL(site.form.endpoint).origin : "";

// Static output only: every page is plain HTML + CSS + a few small scripts.
export default defineConfig({
  // GitHub Pages demo build sets PAGES_SITE/PAGES_BASE (.github/workflows/pages.yml).
  // Indexing still follows site.json url only (src/lib/indexing.ts), so the demo stays noindex.
  site: process.env.PAGES_SITE || site.url || undefined,
  base: process.env.PAGES_BASE || undefined,
  output: "static",
  // Hebrew lives at the root; an English edition would go under /en (no EN pages yet).
  i18n: { locales: ["he", "en"], defaultLocale: "he", routing: { prefixDefaultLocale: false } },
  build: { inlineStylesheets: "always" }, // ~14KB of CSS: inlining removes the render-blocking request
  devToolbar: { enabled: false },
  markdown: { syntaxHighlight: false }, // no code blocks on the site; Shiki inline styles would conflict with the CSP
  security: {
    // Astro hashes every inline script and style it emits and writes a
    // <meta http-equiv="Content-Security-Policy"> into each page.
    // Headers that a <meta> CSP cannot carry (frame-ancestors etc.) are in vercel.json.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:", // Vite inlines tiny font subsets as data: URIs
        "media-src 'self'",
        "frame-src https://player.vimeo.com",
        `connect-src 'self'${formOrigin ? " " + formOrigin : ""}`,
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "upgrade-insecure-requests",
      ],
    },
  },
});
