# Re-play Productions site: notes for Claude

Hebrew RTL marketing site for an event-video production company (owner: Hermon Azripar). Astro 7, static. Read README.md for commands and layout.

## Rules for this project

- **Never invent business facts.** No clients, numbers, awards, testimonials, phone numbers, IDs or addresses. Owner-only facts go in `src/data/site.json`; when one is empty, show `<Todo what="…" />` (a visible "להשלמה לפני פרסום" marker), never a plausible placeholder.
- **Client logos:** only through `src/data/clients.json` with `approved: true` and a `source`. Use the brand's official dark-background file and no CSS filters. Productions are not clients. See `docs/legal/logo-permissions.md`.
- **The original logo `public/brand/replay-logo.png` is never edited.** Regenerate variants with `python scripts/build-logo.py`.
- **Orange (`--signal`) is for action, PGM and focus only.** Violet marks PVW and hover. Keep corners at 2–4px and avoid pills, glows, decorative gradients, numbered eyebrows and step numerals. See `docs/design/decisions.md`.
- **Copy:** plain Hebrew. No full stops at the end of headings, no slogan rhythm, no colon-led lists, no dramatic dashes.
- **CSP:** inline scripts are hashed automatically. Do not add `style="…"` attributes (they are blocked). A new third-party origin must be added in `astro.config.mjs`.
- **Tracking:** `src/lib/track.ts` only pushes to `dataLayer`. Do not load GA/GTM/Meta without a consent mechanism and an updated privacy page. Never put form PII into events or URLs.
- **Legal pages** follow `docs/legal/legal-research.md` section I. Do not claim compliance or tests that were not run.

## Before saying done

`npm run check` (0 errors) → `npm run build` → `npm run preview` → check desktop 1440 and mobile 390 in the browser, with the Console free of CSP errors → update the relevant `docs/reports/*.md`.

## Git

Work happens on branch `upgrade/premium-dark`. Do not push to `main` or deploy to Production without explicit approval: it may auto-deploy.
