// Build-time environment read on the server only (Astro runs in Node).
declare const process: { env: Record<string, string | undefined> };
