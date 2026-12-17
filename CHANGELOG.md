# Changelog

## Unreleased: black, orange and white palette (2026-12-17)

- Owner decision: no blue or violet. Day: page #f2f2f2, white surfaces, band #e4e4e4, ink #111, the Work band black (#0b0b0b). Night: #0a0a0a / #161616 / #1f1f1f, white text, the Work band and footer pure black. All tinted greys (#eceef1, #dde2ea, #15161a, the plum night values, the violet overlays) replaced; an automated scan finds no blue/violet colour left in src. The logo file is unchanged (it keeps its ring). axe 0 (day/night × 1440/390).

## Unreleased: four works per view (2026-12-17)

- Work: the intro line ("מבחר מהארכיון…") removed; the row shows 4 cards per view on desktop, 3 up to 1100px, about 1.25 on phones (`--per-view`). axe 0.

## Unreleased: standard footer (2026-12-17)

- Footer rebuilt as four columns: brand (logo, one-line description, "להשארת פרטים" button), navigation, services, contact (contact links + Vimeo). Bottom bar: copyright, privacy and accessibility links, and a "לראש העמוד" button (scrolls up and clears the #section). Orange top rule; two columns on tablets and phones. axe 0 (day/night × 1440/390).

## Unreleased: back to the roomy layout, works row, hover tiles, top on reload (2026-12-17)

- The "every section fits one screen" change was undone at the owner's request (too crowded): services rows, process, capabilities, about, contact and section spacing are back to the previous version.
- Kept: Work shows its videos in one sideways row (scroll-snap, arrows on larger screens) with the previous text spacing. Card `position: relative` keeps the visually-hidden text inside the scroller.
- FAQ fills one screen below the header, centred, with normal type sizes.
- Hero: only the PGM plays by itself. A small tile plays muted in place while the mouse rests on it and stops when the mouse leaves; a click still cuts it to the PGM, where it plays. The hardware-gated auto-playing side tiles were removed.
- A page reload always starts at the top (no #section kept), and the logo on the home page scrolls back to the top.
- Lead popup: shown 5 s after every page load; closing hides it until the next load (it had stayed hidden for the whole tab after one close).

## Unreleased: tighter sections, a different background per section (2026-12-17)

- Section padding cut from up to 144px to up to 88px per side (`--section`), section-head gap 48→32px.
- New token `--band` (day #dde2ea, night #1e1726). Order: hero paper, work violet, services surface, capabilities stage, about band, process surface, FAQ band, contact paper, so neighbouring sections never share a colour. axe 0 in day/night × 1440/390.
- About: the wide image is now an owner-supplied AI illustration of a control room (`public/media/about/control-room-*.webp`), cropped to drop an AI-drawn copy of the logo with a misspelt name; alt text says it is an illustration (הדמיה).

## Unreleased: no labels on info lines, stacked FAQ (2026-12-17)

- Services and Process: the "מתאים ל:" and "כולל:" labels were removed; only the orange comma-separated line stays, right under each small title (Process moved it above the description).
- FAQ: the heading is now on top and the questions below it, like the other sections (no side column).
- Contact form is shorter: type, need and date share one row, a 2-line details box, tighter spacing (section 1075→851px at 1440, 1757→1487px at 390). On phones name and phone sit side by side.
- Lead popup: a reload shows it again until the visitor closes it (before, it was marked as seen the moment it appeared).

## Unreleased: Re-Play name, shorter lead forms, new service images (2026-12-17)

- Brand name is now "Re-Play הפקות צילום" (owner decision): one hyphen, no spaces, everywhere including the hero ("ה-Re-Play נשאר"), titles, schema and docs.
- Services: "מתאים ל:" moved under each service title as one orange line of comma-separated text (shared `.fits` style, also used for "כולל:" in Process). Images: live broadcast back to 702784165, stage now 863281956 (large stage, LED screens, crowd), production now 1221150721.
- About: the wide image is now 1233974931 instead of the dancers frame.
- Work: removed the "עוד עבודות…" line (the Vimeo button stays).
- Lead popup: a small corner message after 5 s with name, phone and a short note, plus a close button. Contact icons and the form toggle were removed.
- Contact form trimmed to the essentials: name, phone, event type (required), what is needed (dropdown instead of chips), date and details (optional). Removed company, email, venue, audience size and the marketing consent; the privacy page now says no marketing mail is sent.

## Unreleased: layout, typography and hero fixes (2026-12-17)

- Hero multiview: fixed a bug where the live side-tile iframes (created by script) missed the scoped CSS, rendered in normal flow and stretched the whole wall past the screen. The wall's width is now capped by the dynamic viewport height (`100svh` minus header), so it never runs below the fold or under the header. The main screen keeps the player box exactly 16:9 (container query units), and stills use `object-fit: contain`; there is no crop or zoom (hover scale removed). Two columns are kept on landscape screens from 900 px up. The heading size follows its own column (`cqi`), so it never touches the wall. Checked at 3840×2160 to 390×844.
- Section heads: one shared `.section-head` (script line, Hebrew heading, intro, stacked on the same edge) replaces the two-column heads in Work, Services, Process and Capabilities.
- Process: the white pill tags are now a plain "כולל:" line in the same colour as "מתאים ל" in Services.
- About: removed the portfolio counts block ("מה יש בתיק העבודות") and its note.
- Script headings use the logo orange (`--script`: #d4580e by day, the night signal orange by night). "Behind the Lens" was grey because a section rule overrode it.
- Brand name: `<Brand prefix="ו" />` joins a Hebrew prefix with a mid-height hyphen (the maqaf sits at cap height and read as an inverted dash next to "RE-"). The Latin part is in `<bdi dir="ltr">`, and the whole name never breaks across lines.

## Unreleased: brand and content upgrade (2026-12-17)

- Brand name everywhere is "RE- PLAY הפקות צילום" (title, description, Open Graph, WebSite + Organization JSON-LD, content, forms, footer, legal pages). `Brand.astro` keeps the Latin part isolated so the order stays right in RTL.
- New section order: Hero, Work, Services, Capabilities, About (with the experience counts), Client Stories, Process, FAQ, Contact.
- English script headings (Allura, OFL, served locally) above the section headings.
- Capabilities: six verified capabilities on the dark band, no equipment photos or unverified specs.
- Client Stories: shown only with approved testimonials or logos; local demo only.
- About: first person, experience counts computed from the works on the site.
- Services: shorter rows with "מתאים ל" lists and a closing CTA; the card with children replaced by a wide conference hall (1242843113).
- Removed: the "צילמנו לאחרונה" strip and the "מה כדאי לכתוב" list.
- Process heading is "איך אנחנו עובדים". FAQ has six questions, including multi-camera and how to get a quote.
- Lead popup is now a small non-modal panel in the bottom-left corner after 5 s, once per visit, no focus move, with direct contact icons and a collapsible form.
- Direct contact (`ContactLinks.astro`): WhatsApp with a preset message, email with a subject, phone with a confirm dialog; inactive with an explanation until the owner fills `site.json`.
- Header bigger (112 px, logo 92 px; 80/60 px on phones). Footer rebuilt with logo, name, links, contact icons and a dynamic year.
- Hero: eight different videos (PGM plus seven tiles), automatic Vimeo quality instead of a 720p cap, `autopause=0`. On strong desktops the three side tiles also play muted, staggered, and stop off-screen; phones play the PGM only on a fast connection.
- i18n groundwork: Astro `i18n` config (Hebrew at the root, `en` reserved); the `lang` prop in `Base.astro` sets `lang`, `dir` and `og:locale`. No English pages yet.

## Unreleased: design audit fixes (2026-12-17)

- Removed the "שידור חי, מאחורי המסך" section (signal-flow diagram) and its menu links. Live broadcast stays as a service.
- Lead popup (`LeadPopup.astro`): opens 5 s after arrival, once per visit (sessionStorage), never over another dialog, while typing or while the contact form is on screen. Native `<dialog>` (focus trap, Escape, backdrop click), bottom sheet on phones, both themes. Uses the same submit script as the contact form, so with no endpoint it says it is not connected (no fake success). Short privacy notice with a link to the policy; the privacy page mentions the popup flag.
- Brand name in visible text, titles and SEO is now "Re-play Productions" (`site.name`). Hero: "האירוע נגמר / ה־Re-play נשאר", without full stops; 404 heading without a full stop.
- Header: logo 60→70 px, header 80→88 px.
- Hero: heading scaled in the two-column layout so the wider Latin line never touches the multiview; Latin tile titles truncate at their own end.
- One section gap between Services and Process (same background).

## Unreleased: GitHub Pages deployment

- The old Pages build failed because Pages ran Jekyll on the raw Astro source. Added `.github/workflows/pages.yml` (official Astro/GitHub flow: build with Node, upload `dist`, `deploy-pages`). Push = build and `astro check`; deploy = manual run.
- `site`/`base` come from `PAGES_SITE`/`PAGES_BASE` in that build only; local and Vercel builds are unchanged. All paths (images, logos, favicons, links, hero script, JSON-LD) go through `u()` in `src/lib/url.ts`.
- noindex stays on: indexing still depends on `url` in `site.json`, which is empty.
- Accessibility statement shows the accessibility phone number it dials.

## Unreleased: original design restored, day/night mode, accessibility menu

The owner preferred the original light design. It is back as day mode; the dark rounds are archived in Git (tag `restore/round2-dark-2026-12-16`). Everything that was not visual stayed: CSP and headers, accessibility fixes, legal pages and form notice, noindex guard, measurement layer, logo-approval pipeline, logo without the white box.

### Added
- Day/night mode with sun and moon icons in the header. First visit follows the system setting, the choice is remembered, and it is applied before first paint (no flash). Night mode is designed on the same tokens, not an inverted palette; contrast computed for every pair.
- Accessibility menu in the header (`A11yMenu.astro`): text size in four steps, high contrast, link highlighting, reduced animation, stop video and moving content, reset, link to the statement. Settings persist and apply before paint.
- Logo per mode: original colours on a transparent background by day, reversed type by night (`replay-logo-day-*.webp`, generated by `scripts/build-logo.py`).

### Changed
- Header button now reads "להשארת פרטים" and scrolls to the form (also in the phone menu and the bottom bar).
- Hero multiview shows seven different videos: one on PGM and six tiles. A cut swaps the tile with PGM, so no video is ever shown twice. Only one video plays; the still stays until playback starts.
- "הצגת כל 30 העבודות" button removed with its space. "נבחרות" shows 14 works; each category filter shows all its works.
- Day-mode focus ring uses a deeper orange (`--focus`, 5.4:1); the plain orange was 2.6:1 on the grey page.
- On narrow phones the menu button is icon-only, so large text never pushes the header sideways.
- Privacy policy explains the display settings stored in the browser.

### Removed
- `content-visibility` on sections: it broke the scroll to the form.

## Unreleased: premium dark upgrade (branch `upgrade/premium-dark`)

### Design
- Dark "stage" theme derived from the logo's play orb: plum-black base, violet "screening room" bands, orange reserved for action, PGM and focus. All text and control contrast values computed and documented.
- Logo integrated without the white box: transparent and reversed (on-dark) versions generated from the untouched original (`scripts/build-logo.py`). The orb is copied pixel for pixel.
- The logo's orb is now the play control on every work card.
- Hero: plain descriptive h1 instead of a full-stop slogan, smaller display size, the multiview reel given most of the width, and a violet PVW (preview) monitor that follows hover and focus. On phones the reel comes right after the headline.
- Hardware-like square controls instead of pill buttons. Removed numbered steps, chips, the overlapping portrait card and a reused-frame pattern.
- Copy rewritten in plain Hebrew: no colon-led lists, triplets or aphorisms. Dashes removed from video titles.

### Content and legal
- Productions strip driven by `src/data/clients.json`. Client logos render only when approved. Two sensitive names were removed pending the owner's approval.
- Privacy policy rewritten for the site's actual data flows: controller, fields, attribution data, providers and countries, Vimeo, WhatsApp, cookies (none), retention, rights.
- Accessibility statement corrected to IS 5568 Part 1 (2023) AA, with WCAG 2.2 AA as a quality target. It lists only checks actually performed and gives an accessibility contact.
- The form notice now covers every section 11 element (controller, voluntary, consequence of not providing, recipients, rights). The marketing opt-in says "דברי פרסומת" explicitly and stays optional.
- Owner-only facts show as visible "להשלמה לפני פרסום" markers instead of being invented.

### Engineering
- Hashed Content Security Policy (Astro `security.csp`). HSTS, frame-ancestors, nosniff, referrer and permissions policies in `vercel.json`.
- Measurement layer (`src/lib/track.ts`): `lead_form_success` is the only conversion, click events stay separate, and UTM first-touch is sent with the form. No tags are loaded.
- Generated `robots.txt` and `sitemap.xml`. Title shortened to 52 characters.
- Background video is revealed only after Vimeo reports playback, so the poster stays when the player fails.

## 0.1.0
- Initial light-theme site.
