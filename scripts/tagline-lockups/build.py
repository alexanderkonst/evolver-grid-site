"""Rebuilds the four tagline lockups and the share image for the tagline «the original / ME» (issue #678).

Why this script exists: the repo held the lockups only as finished rasters (no master, no font file). So the emblem (and the bar) are KEPT
pixel for pixel from the previous rasters, stored unchanged in src/ (you-be-original-*.webp/png, opengraph-image-v4.png), and only the text
block is replaced. Version 2 (Sasha's review of the first try: «not harmonious yet»); the rules it follows:

  1. SAME BOX. The new text block occupies the box of the old «YOU / be original.» block: same left edge, same total width (the width of
     YOU), same top and bottom ink edge, so the same vertical centring against the mark. Both lines are centred on the block axis.
  2. ME AT THE FULL WEIGHT OF YOU. ME has the cap height of the old Y, the stem weight of the old Y (the font weight is solved so that
     stem / cap height equals the old one), and the letter-spacing feel of the old YOU (the old extra gap between letters, over the
     natural gap of the font, is applied between M and E). Two letters, so ME is centred in the block, not stretched.
  3. «the original» TAKES THE PLACE AND THE MATERIAL OF «be original.»: same height (ascender to descender), same stem weight (solved the
     same way), same colour treatment (colour field read off the old small letters, plus the bevel for the gold lockups). Tracking: the
     old tracking (solved from the old ink width) makes the line as wide as the old small line, which is narrower than YOU, so the block
     would lose the old left edge and total width. Rule 1 wins: the line is tracked out to the full block width (SMALL_FILL = 1). The
     tracking of the old line is printed as track_small_old next to the one used.
  4. ORDER: small line above, big word below, centred on each other. The gap from the bottom of «the original» (descender of the g) to the
     top of ME equals the old gap from the bottom of YOU to the top of «be original.» (ascender of the b).
  5. ONE COLOUR FIELD. ME takes the colours of the old YOU, «the original» the colours of the old «be original.», both read at the same
     horizontal position as the old letters and stretched over the new line's height. On the holographic lockups the small line's field
     is mirrored top to bottom, so the colour at the foot of «the original» is the colour at the head of the old small line, which is what
     meets the head of ME: the iridescence runs on from one line to the other as in the old YOU / be original.
  6. FONT: Outfit (SIL OFL, src/fonts/), the closest open geometric sans to the old lettering of those compared (Montserrat, Poppins,
     Jost, Urbanist, Raleway, Outfit): the old «be original.» has a single-storey a and g and a near-circular o, which Outfit has and the
     others mostly do not. The old letters themselves were never a font file in the repo.

Usage: python3 scripts/tagline-lockups/build.py [out-dir-for-previews]   (needs numpy and Pillow with WebP)
Writes (same names, formats and sizes as before):
  src/assets/you-be-original-main-lockup.webp       856x641  WebP alpha lossless
  src/assets/you-be-original-lockup.webp            640x198  WebP alpha lossless
  src/assets/you-be-original-holo.webp              640x229  WebP alpha q95
  src/assets/you-be-original-holo-transparent.png   859x308  PNG RGBA
  public/opengraph-image-v5.png                     1200x630 PNG RGB (main lockup canvas x974/856 centred on white, as v4 was)
Preview mode (an out-dir is given) writes the four lockups and the share image there on white (holo on dark) and writes nothing else.
"""
import os
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SRC = HERE / "src"
FONT = str(SRC / "fonts" / "Outfit-Variable.ttf")
SS = 4  # supersampling for the glyph mask

SMALL_TXT, BIG_TXT = "the original", "ME"
# How far the small line is tracked out toward the full block width: 0 = the old «be original.» tracking (the line keeps its old width, so
# the block is narrower than the old box and the left edge moves right), 1 = the line spans the old block box exactly (left edge and total
# width of the old YOU). Box first: 1. Set SMALL_FILL=0 in the environment to see the other reading (alt comparison, docs/specs/.../compare/).
SMALL_FILL = float(os.environ.get("SMALL_FILL", "1.0"))
OLD_SMALL_TXT, OLD_BIG_TXT = "be original.", "YOU"

# name -> source, target, clear-from-x, old big bbox, old small bbox, colour-field sigma (x, y), save kwargs, bevel, flip-small
# bbox = (x0, y0, x1, y1), inclusive, measured on the old files at alpha > 40.
# bevel = (strength of the light/shade from the top left, strength of the darker rim); flip_small = mirror the small line's colour field.
JOBS = {
    "main": dict(src="you-be-original-main-lockup.webp", dst="src/assets/you-be-original-main-lockup.webp", clear_x=400,
                 big=(405, 234, 692, 337), small=(442, 361, 657, 402), sigma=(30, 1.5), webp="lossless", bevel=(0.30, 0.18), flip_small=False),
    "lockup": dict(src="you-be-original-lockup.webp", dst="src/assets/you-be-original-lockup.webp", clear_x=200,
                   big=(224, 12, 638, 137), small=(258, 151, 628, 197), sigma=(30, 1.5), webp="lossless", bevel=(0.30, 0.18), flip_small=False),
    "holo": dict(src="you-be-original-holo.webp", dst="src/assets/you-be-original-holo.webp", clear_x=240,
                 big=(267, 10, 635, 140), small=(308, 166, 604, 224), sigma=(14, 12), sigma_small=(6, 5), webp="lossy", bevel=(0.12, 0.10), flip_small=True),
    "holo-transparent": dict(src="you-be-original-holo-transparent.png", dst="src/assets/you-be-original-holo-transparent.png", clear_x=320,
                             big=(359, 14, 852, 189), small=(414, 224, 811, 301), sigma=(18, 16), sigma_small=(7, 6), webp=False, bevel=(0.12, 0.10), flip_small=True),
}


# ---------------------------------------------------------------------------------------------- numerics
def gauss_kernel(sigma):
    r = max(1, int(round(sigma * 3)))
    x = np.arange(-r, r + 1)
    k = np.exp(-0.5 * (x / max(sigma, 1e-3)) ** 2)
    return k / k.sum()


def blur(a, sx, sy):
    kx, ky = gauss_kernel(sx), gauss_kernel(sy)
    pad_x, pad_y = len(kx) // 2, len(ky) // 2
    p = np.pad(a, ((pad_y, pad_y), (pad_x, pad_x)) + ((0, 0),) * (a.ndim - 2), mode="edge")
    tmp = np.zeros((p.shape[0], a.shape[1]) + a.shape[2:])
    for i, w in enumerate(kx):
        tmp += w * p[:, i:i + a.shape[1]]
    out = np.zeros_like(a, dtype=np.float64)
    for i, w in enumerate(ky):
        out += w * tmp[i:i + a.shape[0]]
    return out


def colour_field(rgba, bbox, sigma):
    """Smooth RGB over the old glyph pixels of one line, extrapolated into the gaps (normalised convolution)."""
    x0, y0, x1, y1 = bbox
    m = 12
    ox, oy = max(0, x0 - m), max(0, y0 - m)
    sub = rgba[oy:y1 + m + 1, ox:x1 + m + 1].astype(np.float64)
    a = (sub[..., 3] > 200).astype(np.float64)
    num = blur(sub[..., :3] * a[..., None], *sigma)
    den = blur(a, *sigma)[..., None]
    field = num / np.maximum(den, 1e-6)
    wide = blur(sub[..., :3] * a[..., None], sigma[0] * 4, sigma[1] * 4) / np.maximum(blur(a, sigma[0] * 4, sigma[1] * 4)[..., None], 1e-6)
    field = np.where(den < 1e-3, wide, field)
    return field, (ox, oy)


# ---------------------------------------------------------------------------------------------- the old letters
def col_segments(mask):
    cols = mask.any(0)
    out, s = [], None
    for i, c in enumerate(cols):
        if c and s is None:
            s = i
        if not c and s is not None:
            out.append((s, i - 1))
            s = None
    if s is not None:
        out.append((s, len(cols) - 1))
    return out


def measure_old(rgba, big, small):
    """Cap height, stem, letter gaps of the old YOU and height, stem, width of the old small line (alpha > 128)."""
    a = rgba[..., 3] > 128
    x0, y0, x1, y1 = big
    sg = col_segments(a[y0:y1 + 1, x0:x1 + 1])
    assert len(sg) == 3, "YOU must read as three separate letters"
    ys = np.nonzero(a[y0:y1 + 1, x0 + sg[0][0]:x0 + sg[0][1] + 1].any(1))[0]
    y_top, y_base = ys.min() + y0, ys.max() + y0                      # the Y: flat top and bottom, so these are cap top and baseline
    stem_y = int(a[y_base - 6, x0 + sg[0][0]:x0 + sg[0][1] + 1].sum())  # the Y's stem, six rows above its foot
    gaps = [sg[i + 1][0] - sg[i][1] - 1 for i in range(2)]
    sx0, sy0, sx1, sy1 = small
    ssg = col_segments(a[sy0:sy1 + 1, sx0:sx1 + 1])
    assert len(ssg) == 11, "«be original.» must read as eleven separate marks"
    s_l = ssg[9]                                                       # the l
    l_rows = np.nonzero(a[sy0:sy1 + 1, sx0 + s_l[0]:sx0 + s_l[1] + 1].any(1))[0]
    return dict(cap=y_base - y_top + 1, y_top=int(y_top), y_base=int(y_base), stem_big=stem_y, gaps=gaps,
                small_asc=int(l_rows.max() - l_rows.min() + 1), stem_small=s_l[1] - s_l[0] + 1,
                small_h=sy1 - sy0 + 1, small_w=sx1 - sx0 + 1, block=(min(x0, sx0), max(x1, sx1)))


# ---------------------------------------------------------------------------------------------- the new letters (font)
def font_at(px, wght):
    f = ImageFont.truetype(FONT, max(1, int(round(px * SS))))
    f.set_variation_by_axes([wght])
    f.wght = wght
    return f


_INK = {}


def glyph_ink(c, f):
    """(ink left, ink right, advance), in font-size pixels (unsupersampled), relative to the pen position; ink from rendering."""
    key = (c, f.size, f.wght)
    if key not in _INK:
        _INK[key] = _glyph_ink(c, f)
    return _INK[key]


def _glyph_ink(c, f):
    pad = int(f.size)
    im = Image.new("L", (int(f.size * 2) + 2 * pad, int(f.size * 2)), 0)
    ImageDraw.Draw(im).text((pad, int(f.size * 1.4)), c, font=f, fill=255, anchor="ls")
    cols = np.nonzero((np.asarray(im) > 127).any(0))[0]
    if len(cols) == 0:  # the space
        return 0.0, 0.0, f.getlength(c) / SS
    return (cols.min() - pad) / SS, (cols.max() + 1 - pad) / SS, f.getlength(c) / SS


def ref_metrics(wght):
    """Per 1000 px of font size: cap height (H), ascender (l), descender (g), stem of I and l."""
    f = font_at(1000 / SS, wght)  # f.size == 1000 supersampled px
    def height(c, bottom=False):
        im = Image.new("L", (f.size * 2, f.size * 2), 0)
        ImageDraw.Draw(im).text((f.size // 2, int(f.size * 1.4)), c, font=f, fill=255, anchor="ls")
        rows = np.nonzero((np.asarray(im) > 127).any(1))[0]
        return (rows.max() + 1 - int(f.size * 1.4)) if bottom else (int(f.size * 1.4) - rows.min())
    cap, asc, desc = height("H"), height("l"), height("g", bottom=True)
    iL, iR, _ = glyph_ink("I", f)
    lL, lR, _ = glyph_ink("l", f)
    k = 1000.0 / (f.size / SS)  # f.size is 1000 supersampled px = 1000 / SS real px; scale the numbers to 1000 px
    return dict(cap=cap / SS * k, asc=asc / SS * k, desc=desc / SS * k, stem_I=(iR - iL) * k, stem_l=(lR - lL) * k)


def solve_weight(target_ratio, stem_key, height_key):
    """Font weight at which stem / height equals the old letters' ratio (monotone in the weight, so bisection)."""
    lo, hi = 100.0, 900.0
    for _ in range(18):
        mid = (lo + hi) / 2
        m = ref_metrics(mid)
        if m[stem_key] / m[height_key] < target_ratio:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def layout(txt, f, tracks):
    """Pen x for each char (unkerned advances + tracking) and the ink extent of the line, in font-size pixels."""
    xs, x = [], 0.0
    for i, c in enumerate(txt):
        xs.append(x)
        x += glyph_ink(c, f)[2] + (tracks[i] if i < len(tracks) else 0.0)
    ink0 = xs[0] + glyph_ink(txt[0], f)[0]
    ink1 = xs[-1] + glyph_ink(txt[-1], f)[1]
    return xs, ink0, ink1


def render_mask(shape, txt, f, tracks, cx, baseline):
    """Alpha mask (0..1) of the whole canvas with txt centred (ink) on cx and standing on the baseline."""
    H, W = shape
    xs, ink0, ink1 = layout(txt, f, tracks)
    ox = cx - (ink0 + ink1) / 2.0
    im = Image.new("L", (W * SS, H * SS), 0)
    d = ImageDraw.Draw(im)
    for c, x in zip(txt, xs):
        d.text(((ox + x) * SS, baseline * SS), c, font=f, fill=255, anchor="ls")
    return np.asarray(im.resize((W, H), Image.BOX)).astype(np.float64) / 255.0, (ox + ink0, ox + ink1)


def bevel_shade(mask, strength, rim, stem_px):
    """Light from the top left: shade > 1 on edges that face it, < 1 on the others, plus a darker rim. Scaled to the stem."""
    sigma = max(0.8, stem_px * 0.16)
    h = blur(mask, sigma, sigma)
    gy, gx = np.gradient(h)
    peak = 1.0 / (sigma * np.sqrt(2 * np.pi))
    lit = np.clip((gx + gy) / (np.sqrt(2) * peak) * 1.0, -1.5, 1.5)
    edge = 1.0 - np.abs(2 * h - 1.0)
    return 1.0 + strength * lit - rim * edge ** 2


# ---------------------------------------------------------------------------------------------- one lockup
def build(job):
    rgba = np.asarray(Image.open(SRC / job["src"]).convert("RGBA")).copy()
    H, W = rgba.shape[:2]
    big_old, small_old = job["big"], job["small"]
    om = measure_old(rgba, big_old, small_old)
    field_big, off_big = colour_field(rgba, big_old, job["sigma"])
    field_small, off_small = colour_field(rgba, small_old, job.get("sigma_small", job["sigma"]))
    bx0, by0, bx1, by1 = big_old
    sx0, sy0, sx1, sy1 = small_old

    # ---- weights: stem / height of the new letters equal to the old ones
    w_big = solve_weight(om["stem_big"] / om["cap"], "stem_I", "cap")
    w_small = solve_weight(om["stem_small"] / om["small_asc"], "stem_l", "asc")
    mb, ms = ref_metrics(w_big), ref_metrics(w_small)

    # ---- sizes: ME has the cap height of the old Y; «the original» the ascender-to-descender height of the old «be original.»
    big_px = om["cap"] / (mb["cap"] / 1000.0)
    small_px = om["small_h"] / ((ms["asc"] + ms["desc"]) / 1000.0)
    f_big, f_small = font_at(big_px, w_big), font_at(small_px, w_small)

    # ---- tracking
    # small: solved from the old ink width (11 gaps in «be original.» and in «the original»)
    xs, i0, i1 = layout(SMALL_TXT, f_small, [])
    block_w = om["block"][1] - om["block"][0] + 1
    target_w = om["small_w"] + SMALL_FILL * (block_w - om["small_w"])
    track_small = ((target_w - (i1 - i0)) / (len(SMALL_TXT) - 1))
    track_small = max(track_small, -0.04 * small_px)
    info_track_old = (om["small_w"] - (i1 - i0)) / (len(SMALL_TXT) - 1)
    # big: how much wider than the font's natural gap the old YOU sat, applied between M and E
    def nat_gap(a, b):
        return glyph_ink(a, f_big)[2] - glyph_ink(a, f_big)[1] + glyph_ink(b, f_big)[0]
    extra = np.mean([om["gaps"][0] - nat_gap("Y", "O"), om["gaps"][1] - nat_gap("O", "U")])
    track_big = max(extra, 0.03 * om["cap"] - nat_gap("M", "E"))

    # ---- vertical placement: the old block's ink box top..bottom is the new block's; gap(descender of the g -> top of ME) = old gap
    block_top, block_bot = by0, sy1
    block_cx = (om["block"][0] + om["block"][1]) / 2.0
    gap_old = sy0 - (om["y_base"] + 1)                                   # old: foot of the Y -> top of the b
    asc_small = ms["asc"] / 1000.0 * small_px
    desc_small = ms["desc"] / 1000.0 * small_px
    cap_px = mb["cap"] / 1000.0 * big_px
    total_new = asc_small + desc_small + gap_old + cap_px
    shift = ((block_top + block_bot + 1) - (total_new + 2 * block_top)) / 2.0  # centre the new block on the old one
    small_base = block_top + shift + asc_small
    big_base = small_base + desc_small + gap_old + cap_px

    out = rgba.copy()
    out[:, job["clear_x"]:, :] = 0
    info = dict(w_big=w_big, w_small=w_small, big_px=big_px, small_px=small_px, track_small=track_small, track_small_old=info_track_old, track_big=track_big,
                cap=om["cap"], gap_old=gap_old, shift=shift)

    for txt, f, tr, base, fld, off, old_bb, flip, stem_px in (
        (SMALL_TXT, f_small, [track_small] * (len(SMALL_TXT) - 1), small_base, field_small, off_small, small_old, job["flip_small"], om["stem_small"]),
        (BIG_TXT, f_big, [track_big], big_base, field_big, off_big, big_old, False, om["stem_big"]),
    ):
        mask, (ink_x0, ink_x1) = render_mask((H, W), txt, f, tr, block_cx, base)
        ys, xs_ = np.nonzero(mask > 0.5)
        ny0, ny1 = ys.min(), ys.max()
        ox0, oy0, ox1, oy1 = old_bb
        fh, fw = fld.shape[:2]
        yy, xx = np.mgrid[0:H, 0:W]
        v = np.clip((yy - ny0) / max(ny1 - ny0, 1), 0, 1)
        if flip:
            v = 1.0 - v
        fy = np.clip(np.round(oy0 + v * (oy1 - oy0) - off[1]).astype(int), 0, fh - 1)
        # same horizontal position as the old letters (the new block has the old block's axis and box)
        fx = np.clip(np.round(xx - off[0]).astype(int), 0, fw - 1)
        col = fld[fy, fx]
        shade = bevel_shade(mask, job["bevel"][0], job["bevel"][1], stem_px)
        col = np.clip(col * shade[..., None], 0, 255)
        dst = out.astype(np.float64)
        a_old = dst[..., 3:4] / 255.0
        a_n = mask[..., None]
        a_out = a_n + a_old * (1 - a_n)
        rgb = (col * a_n + dst[..., :3] * a_old * (1 - a_n)) / np.maximum(a_out, 1e-6)
        out[..., :3] = np.clip(rgb, 0, 255).round().astype(np.uint8)
        out[..., 3] = np.clip(a_out[..., 0] * 255, 0, 255).round().astype(np.uint8)
    return out, info


def save(arr, path, webp):
    """webp: "lossless" (emblem and bar stay exactly as decoded from the old file; <= 100 KB), "lossy" (q95, for the holographic one that
    would pass 100 KB lossless) or False for PNG."""
    im = Image.fromarray(arr, "RGBA")
    if webp == "lossless":
        im.save(path, "WEBP", lossless=True, quality=100, method=6)
    elif webp:
        im.save(path, "WEBP", quality=95, alpha_quality=100, method=6)
    else:
        im.save(path, "PNG", optimize=True)


def og_v5(main_rgba):
    """public/opengraph-image-v5.png: the main lockup canvas scaled x974/856 and centred on white, exactly how v4 was made."""
    canvas = Image.fromarray(main_rgba, "RGBA")
    s = 974.0 / canvas.width
    new = canvas.resize((974, int(round(canvas.height * s))), Image.LANCZOS)
    bg = Image.new("RGBA", (1200, 630), (255, 255, 255, 255))
    bg.alpha_composite(new, ((1200 - new.width) // 2, (630 - new.height) // 2))
    return bg.convert("RGB")


if __name__ == "__main__":
    preview = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    main_out = None
    for name, job in JOBS.items():
        arr, info = build(job)
        print(name, {k: round(float(v), 2) for k, v in info.items()})
        if preview:
            preview.mkdir(parents=True, exist_ok=True)
            bg = Image.new("RGBA", (arr.shape[1], arr.shape[0]), (255, 255, 255, 255) if name != "holo" else (20, 20, 28, 255))
            bg.alpha_composite(Image.fromarray(arr, "RGBA"))
            bg.save(preview / f"{name}.png")
        else:
            save(arr, ROOT / job["dst"], job["webp"])
        if name == "main":
            main_out = arr
    og = og_v5(main_out)
    if preview:
        og.save(preview / "og-v5.png")
    else:
        og.save(ROOT / "public/opengraph-image-v5.png", "PNG", optimize=True)
