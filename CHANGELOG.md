# Changelog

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
