// Downloads the Vimeo poster of every item in src/data/work.json and writes
// responsive WebP files to public/media/work/<id>-<w>.webp, plus
// src/data/vimeo-meta.json (duration, aspect, thumbnail size).
// Requires ffmpeg on PATH. Usage: npm run media  (add --force to re-download)
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const force = process.argv.includes("--force");
const root = new URL("..", import.meta.url);
const outDir = new URL("public/media/work/", root);
const metaPath = new URL("src/data/vimeo-meta.json", root);
const WIDTHS = [480, 960, 1600];

const work = JSON.parse(await readFile(new URL("src/data/work.json", root), "utf8"));
let meta = {};
try { meta = JSON.parse(await readFile(metaPath, "utf8")); } catch { /* first run */ }
await mkdir(outDir, { recursive: true });

const exists = (u) => access(u).then(() => true, () => false);

for (const item of work.items) {
  const done = await exists(new URL(`${item.id}-${WIDTHS.at(-1)}.webp`, outDir));
  if (done && meta[item.id] && !force) continue;

  const res = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${item.id}&width=1920`);
  if (!res.ok) { console.error(`✗ ${item.id}: oEmbed ${res.status}`); continue; }
  const o = await res.json();
  const thumbUrl = o.thumbnail_url.replace(/-d_\d+(x\d+)?/, "-d_1920");
  const img = await fetch(thumbUrl);
  if (!img.ok) { console.error(`✗ ${item.id}: thumbnail ${img.status}`); continue; }
  const src = join(tmpdir(), `vimeo-${item.id}.jpg`);
  await writeFile(src, Buffer.from(await img.arrayBuffer()));

  for (const w of WIDTHS) {
    const dest = new URL(`${item.id}-${w}.webp`, outDir);
    await run("ffmpeg", ["-loglevel", "error", "-y", "-i", src, "-vf", `scale='min(${w},iw)':-2`, "-c:v", "libwebp", "-quality", w > 1000 ? "78" : "72", fileURLToPath(dest)]);
  }
  meta[item.id] = {
    duration: o.duration,
    uploaded: o.upload_date ? o.upload_date.slice(0, 10) : null,
    width: o.width,
    height: o.height,
    vertical: o.height > o.width,
  };
  console.log(`✓ ${item.id} ${item.title}`);
}

await writeFile(metaPath, JSON.stringify(meta, null, 2) + "\n");
console.log(`meta: ${Object.keys(meta).length} items`);
