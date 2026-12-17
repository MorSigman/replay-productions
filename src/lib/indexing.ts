// Search engines may index the site only when it has its real address (site.url)
// and this is not a Vercel Preview/Development build. Everything else
// (local builds, protected previews) ships noindex + "Disallow: /".
import site from "../data/site.json";

const env = process.env.VERCEL_ENV;
export const indexable = Boolean(site.url) && (env === undefined || env === "production");
