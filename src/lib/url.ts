// Site-relative paths ("/brand/x.webp", "/#contact") must carry the deploy base:
// "/" locally and on Vercel, "/replay-productions" on GitHub Pages (PAGES_BASE).
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const u = (p: string) => (p.startsWith("/") && !p.startsWith("//") ? base + p : p);
