import { defineConfig } from "astro/config";
import site from "./src/data/site.json" with { type: "json" };

// Static output only: every page is plain HTML + CSS + a few small scripts.
export default defineConfig({
  site: site.url || undefined,
  output: "static",
  build: { inlineStylesheets: "always" }, // ~14KB of CSS: inlining removes the render-blocking request
  devToolbar: { enabled: false },
});
