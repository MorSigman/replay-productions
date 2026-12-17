# RE- PLAY הפקות צילום

Marketing site and landing page for an Israeli event-video production company: multi-camera conference filming, live streaming, stage shows and event recaps. Hebrew, right-to-left, static.

**Status:** not ready for public launch. Business details, the form provider and legal sign-off are still missing. See [docs/pre-launch-checklist.md](docs/pre-launch-checklist.md).

## Stack

- [Astro](https://astro.build) 7, static output, no client framework. A few small inline scripts.
- Fonts self-hosted via Fontsource: Karantina (display) and IBM Plex Sans Hebrew (text), both SIL OFL 1.1.
- Videos hosted on Vimeo (`dnt=1`). Posters and metadata are pulled at build time by `npm run media`.
- Content Security Policy with hashed inline scripts (Astro `security.csp`). HTTP security headers in `vercel.json`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | dev server at http://localhost:4321 |
| `npm run build` | production build into `dist/` |
| `npm run preview` | serve `dist/` at http://localhost:4322 |
| `npm run check` | Astro + TypeScript type check |
| `npm run dev:logos` | dev server at http://localhost:4323 with neutral placeholder logos in the client strip (local preview only, never in a build) |
| `npm run check:clients` | validate `src/data/clients.json`; also runs before every build |
| `npm run media` | download Vimeo posters for `src/data/work.json` (needs ffmpeg). Add `-- --force` to refresh |
| `python scripts/build-logo.py` | rebuild logo variants and favicons from the original (needs Pillow) |

## Where things live

| Path | What |
|---|---|
| `src/data/site.json` | business details, legal fields, providers, form endpoint. **Empty fields show as "להשלמה לפני פרסום" on the site.** |
| `src/data/work.json` | portfolio: Vimeo ids, titles, categories, featured items, hero multiview sources |
| `src/data/clients.json` | productions strip and client logos (a logo renders only when `approved: true` with a recorded source) |
| `src/data/faq.ts` | FAQ, also emitted as FAQPage JSON-LD |
| `src/components/` | one component per page section |
| `src/lib/track.ts` | measurement layer: events to `window.dataLayer` only, no tags loaded |
| `src/styles/global.css` | design tokens for day (`:root`) and night (`[data-theme="dark"]`), accessibility settings, base styles |
| `src/components/A11yMenu.astro` | accessibility settings menu in the header |
| `src/components/ContactLinks.astro` | WhatsApp, email and phone from `site.json` → `contact`; inactive with an explanation while empty |
| `src/data/testimonials.json` | approved client testimonials (the section stays hidden while empty) |
| `src/lib/indexing.ts` | noindex unless `site.url` is set and the build is not a Preview |
| `public/brand/` | the original logo (unchanged) and generated web versions |
| `docs/` | research, legal, design decisions, reports, owner approvals |

## Docs

- Design: [docs/design/decisions.md](docs/design/decisions.md), [docs/design/logo.md](docs/design/logo.md)
- Research: [competitors](docs/research/competitor-research.md), [clients and productions](docs/research/clients-and-productions.md), [SEO and conversion](docs/research/seo-and-conversion.md)
- Legal: [research](docs/legal/legal-research.md), [compliance matrix](docs/legal/compliance-matrix.md), [logo permissions](docs/legal/logo-permissions.md)
- Reports: [accessibility](docs/reports/accessibility.md), [security](docs/reports/security.md), [SEO](docs/reports/seo.md), [performance](docs/reports/performance.md), [testing](docs/reports/testing.md)
- Before launch: [pre-launch checklist](docs/pre-launch-checklist.md), [what the owner must supply](docs/owner-approvals.md)

## Deploying

Built for Vercel (headers in `vercel.json`). On another host, move the headers to that host's format (for example `_headers` on Netlify or Cloudflare Pages). Deploy a Preview first; promote to Production only after the pre-launch checklist is closed.

**GitHub Pages demo** (noindex): `.github/workflows/pages.yml` builds with `PAGES_SITE=https://morsigman.github.io` and `PAGES_BASE=/replay-productions`. Every site-relative path goes through `u()` in `src/lib/url.ts`, so the same code works at `/` (local, Vercel) and under the base. A push only builds; publishing is a manual "Run workflow" after the owner approves the content. One-time setup: Settings → Pages → Source: GitHub Actions. Pages cannot send HTTP headers, so only the `<meta>` CSP applies there (frame-ancestors and the rest in `vercel.json` do not).
