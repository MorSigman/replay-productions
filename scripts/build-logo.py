"""Builds web versions of the Re-play logo from the untouched original.

Source: public/brand/replay-logo.png (840x332, black type + grey rules on white,
orange/violet play orb). The original is never modified.

Method (no colour filters on the brand mark):
- The play orb (a measured circle) is copied pixel-for-pixel, fully opaque,
  so its orange, violet and white triangle stay exactly as designed.
- Everything outside the orb is black/grey on white. White is turned into
  transparency with exact "colour to alpha" unmultiply, so edges stay smooth.
- on-dark: only the black type and grey rules are switched to the site's
  light ink (a standard reversed lockup). The orb is untouched.

Outputs (public/brand/):
  replay-logo-transparent.png   original colours, transparent background
  replay-logo-on-dark.png/.webp reversed type for dark backgrounds (+ 420/840 webp)
  replay-logo-day-420/840.webp   original colours, transparent, for day mode
  replay-mark.png               the orb alone, transparent (favicons, social)
and favicons in public/: favicon-32.png, favicon-64.png, apple-touch-icon.png,
icon-512.png, favicon.ico

Usage: python scripts/build-logo.py   (needs Pillow)
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/brand/replay-logo.png"
OUT = ROOT / "public/brand"
PUB = ROOT / "public"

# Measured on the 840x332 original (see docs/design/logo.md)
CX, CY, R = 324.5, 172.0, 137.0
KEEP_R = R - 3  # outer 3px of the orb edge is anti-aliased against white: unmultiply it
LIGHT_INK = (243, 241, 246)  # --ink on the dark theme
STAGE = (14, 11, 19)         # site background for opaque icons

assert SRC.exists(), SRC
src = Image.open(SRC).convert("RGB")
W, H = src.size
assert (W, H) == (840, 332), f"unexpected source size {W}x{H}; re-measure the orb"


def unmultiply_white(rgb):
    """Colour-to-alpha against white: exact inverse of compositing over white."""
    r, g, b = rgb
    a = max(255 - r, 255 - g, 255 - b)
    if a <= 6:  # JPEG noise in the white field
        return (0, 0, 0, 0)
    f = 255 / a
    return (
        max(0, min(255, round(255 - (255 - r) * f))),
        max(0, min(255, round(255 - (255 - g) * f))),
        max(0, min(255, round(255 - (255 - b) * f))),
        a,
    )


def build(recolor=None):
    out = Image.new("RGBA", (W, H))
    sp, op = src.load(), out.load()
    for y in range(H):
        for x in range(W):
            if (x - CX) ** 2 + (y - CY) ** 2 <= KEEP_R ** 2:
                op[x, y] = (*sp[x, y], 255)
            else:
                r, g, b, a = unmultiply_white(sp[x, y])
                # the orb's own anti-aliased rim (just outside KEEP_R) keeps its dark colour
                on_rim = (x - CX) ** 2 + (y - CY) ** 2 <= (R + 3) ** 2
                op[x, y] = (*recolor, a) if (recolor and a and not on_rim) else (r, g, b, a)
    return out.crop(out.getbbox())


transparent = build()
on_dark = build(LIGHT_INK)
transparent.save(OUT / "replay-logo-transparent.png", optimize=True)
on_dark.save(OUT / "replay-logo-on-dark.png", optimize=True)
for w in (420, 840):
    h = round(on_dark.height * w / on_dark.width)
    on_dark.resize((w, h), Image.Resampling.LANCZOS).save(OUT / f"replay-logo-on-dark-{w}.webp", quality=92, method=6)
    # day mode: the original colours on a transparent background
    transparent.resize((w, round(transparent.height * w / transparent.width)), Image.Resampling.LANCZOS).save(OUT / f"replay-logo-day-{w}.webp", quality=92, method=6)

# The orb alone: a clean circular cut, fully opaque inside, anti-aliased edge (4x supersampled mask)
box = (round(CX - R), round(CY - R), round(CX + R), round(CY + R))
orb = src.crop(box).convert("RGBA")
S = 4
mask = Image.new("L", (orb.width * S, orb.height * S), 0)
ImageDraw.Draw(mask).ellipse((S, S, orb.width * S - S, orb.height * S - S), fill=255)
orb.putalpha(mask.resize(orb.size, Image.Resampling.LANCZOS))
orb.save(OUT / "replay-mark.png", optimize=True)


def icon(size, pad_ratio, bg):
    canvas = Image.new("RGBA", (size, size), (*bg, 255) if bg else (0, 0, 0, 0))
    inner = round(size * (1 - 2 * pad_ratio))
    m = orb.resize((inner, inner), Image.Resampling.LANCZOS)
    canvas.alpha_composite(m, ((size - inner) // 2, (size - inner) // 2))
    return canvas


icon(32, 0.0, None).save(PUB / "favicon-32.png", optimize=True)
icon(64, 0.0, None).save(PUB / "favicon-64.png", optimize=True)
icon(180, 0.12, STAGE).convert("RGB").save(PUB / "apple-touch-icon.png", optimize=True)
icon(512, 0.12, STAGE).save(PUB / "icon-512.png", optimize=True)
icon(256, 0.0, None).save(PUB / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

print("logo:", transparent.size, "mark:", orb.size)
