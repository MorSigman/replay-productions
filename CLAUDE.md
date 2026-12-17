# Re-play Productions site: notes for Claude

Hebrew RTL marketing site for an event-video production company (owner: Hermon Azripar). Astro 7, static. Read README.md for commands and layout.

## Rules for this project

- **Never invent business facts.** No clients, numbers, awards, testimonials, phone numbers, IDs or addresses. Owner-only facts go in `src/data/site.json`; when one is empty, show `<Todo what="…" />` (a visible "להשלמה לפני פרסום" marker), never a plausible placeholder.
- **Client logos:** only through `src/data/clients.json` with `approved: true` and a `source`. Use the brand's official dark-background file and no CSS filters. Productions are not clients. See `docs/legal/logo-permissions.md`.
- **The original logo `public/brand/replay-logo.png` is never edited.** Regenerate variants with `python scripts/build-logo.py`.
- **Design = the original light design (commit `de80f45`), chosen by the owner on 2026-12-16.** Do not invent a new direction. **Palette = black, orange and white with neutral greys only, no blue and no violet** (owner decision 2026-12-17; the logo file keeps its ring). Day mode is `:root` in `src/styles/global.css`; night mode is `:root[data-theme="dark"]` with the same token names. A colour used in a component must be a token that exists in both modes (never a raw `var(--ink)` as a dark panel: use `--stage`; text on orange is `--on-signal`; focus rings use `--focus`). Check both modes and both 1440/390 after any visual change. Section backgrounds alternate (paper, violet, surface, stage, `--band`): two neighbouring sections never share a colour.
- **Hero multiview:** PGM plus seven tiles (six on phones), all different videos (`work.json` → `multiview`, 8 ids). A cut swaps the tile with the PGM. Only the PGM autoplays; a tile plays in place only while the mouse hovers it (owner decision 2026-12-17). Never show the same video twice. Players use Vimeo `background=1&muted=1&dnt=1&autopause=0` with automatic quality (no fixed `quality=`); a still stays until the player reports `play`.
- **Brand name:** exactly "Re-Play הפקות צילום" (`site.name`). In markup use `<Brand />` (with a Hebrew prefix: `<Brand prefix="ו" />`, joined by a plain hyphen, not a maqaf). It isolates the Latin part in `<bdi dir="ltr">` and never wraps. Capital R and capital P, one hyphen, no spaces (owner decision 2026-12-17). No "RE- PLAY", "Re-play", "REPLAY" or "ריפליי".
- **Direct contact:** WhatsApp, email and phone come only from `site.json` → `contact`, rendered by `ContactLinks.astro`. Empty values show an explained inactive state; the phone link asks for confirmation before dialing.
- **Section heads:** `<header class="section-head">` with `.script` (Allura, logo orange `--script`, `aria-hidden`), the h2, then `.section-head__lead`, stacked. Never a two-column head. On a `--stage` band use `.script--stage`. Information lists are one plain orange `.fits` line right under the h3, comma-separated, with no label ("מתאים ל", "כולל" were removed 2026-12-17) and no pill tags. FAQ is stacked too: head, then the list.
- **Hero size:** the multiview width is capped by `100svh` minus the header, so it always fits the screen. Script-created elements (iframes) need `:global()` selectors.
- **Client stories:** `Testimonials.astro` renders only approved items in `testimonials.json` (with `approvedAt`) or approved logos; the demo shows only in `npm run dev:logos`.
- **Header tools:** day/night toggle and the accessibility menu (`A11yMenu.astro`) live in the header, not as floating buttons. Their settings are applied before paint by the inline script in `Base.astro` (localStorage `replay:theme`, `replay:a11y`).
- **Copy:** plain Hebrew. No full stops at the end of headings, no slogan rhythm, no colon-led lists, no dramatic dashes.
- **CSP:** inline scripts are hashed automatically. Do not add `style="…"` attributes (they are blocked). A new third-party origin must be added in `astro.config.mjs`.
- **Tracking:** `src/lib/track.ts` only pushes to `dataLayer`. Do not load GA/GTM/Meta without a consent mechanism and an updated privacy page. Never put form PII into events or URLs.
- **Legal pages** follow `docs/legal/legal-research.md` section I. Do not claim compliance or tests that were not run.

## Before saying done

`npm run check` (0 errors) → `npm run build` → `npm run preview` → check desktop 1440 and mobile 390 in the browser, with the Console free of CSP errors → update the relevant `docs/reports/*.md`.

## Git

- **The GitHub repository is public.** GitHub Pages deploys through `.github/workflows/pages.yml`: a push to `upgrade/premium-dark` only builds; the deploy job runs only on a manual "Run workflow", after the owner approves the content. Never make it deploy on push without that approval.
- **Paths:** write site-relative URLs through `u()` from `src/lib/url.ts` (`u("/brand/x.webp")`, `u("/#contact")`), never a bare `"/..."`: the Pages build lives under `/replay-productions`.

Work happens on branch `upgrade/premium-dark`. Do not push to `main` or deploy to Production without explicit approval: it may auto-deploy.
