// Local preview of the client-logo strip with neutral placeholder logos.
// Same as `npm run dev`, plus DEMO_LOGOS=1. Works on Windows, macOS and Linux.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const astro = fileURLToPath(new URL("../node_modules/astro/bin/astro.mjs", import.meta.url));
spawn(process.execPath, [astro, "dev", "--port", "4323"], { stdio: "inherit", env: { ...process.env, DEMO_LOGOS: "1" } })
  .on("exit", (code) => process.exit(code ?? 0));
