"""Rebuilds the four tagline lockups and the share image for the tagline «original / ME» (issue #678, final wording of Sasha, 2026-12-08 23:14 MST:
no article; ES stays «YO original»; RU untouched).

Why this script exists: the repo held the lockups only as finished rasters (no master, no font file). So the emblem and the divider are KEPT pixel for pixel from the
previous rasters, stored unchanged in src/ (you-be-original-*.webp/png, opengraph-image-v4.png), and only the text block is replaced.

VERSION v4-approved (Sasha approved Hark's sketch, 2026-12-09 14:23 MST: «наконец-то! Оно! делаем»; sketch = compare/hark-v4-approved-sketch.webp, compare/hark-v4-sketch.py).
Rules, the same in every lockup and language (RU unchanged):
  1. Big word (ME; ES: YO): Inter, wght 425, opsz 32 (the face identified from the old YOU by identify_font.py), natural tracking 0.03 em, height = ink height of the old
     YOU word. No tracking solved to the old YOU width.
  2. «original»: Inter wght 400, tracking 0.08 em, font size solved so that its ink width = ink width of the big word below it.
  3. Order top to bottom: «original», then the big word (EN and ES).
  4. Gap between the lines = old gap between YOU and «be original.». The block (top of «original» to baseline of the big word) is centred vertically on the emblem and fits
     the divider height (= the emblem's height). Only the 640x198 lockup needs a fit: at the old YOU height the block is 11 px taller than the emblem, so there the whole block
     is scaled by one factor (0.934; every ratio, tracking and the equal widths stay).
  5. Horizontal: distance divider to the block's left edge = old distance divider to YOU. «original» centred over the big word. Then the whole lockup (emblem + divider +
     block) is re-centred on its canvas by whole pixels.
  6. Material, one gold / holo field as the old YOU. Gold (main, lockup): the old YOU's vertical gold ramp over the ink height of each line, as in the sketch. Holo (holo,
     holo-transparent): ONE colour field read off the old block (YOU + «be original.»), the new block's ink box mapped onto the old block's box, so the gradient flows across
     both lines; the bevel profile of the old letters is laid over it.
  7. --compare writes the before/after sheets (EN, ES; white and dark) and metrics-<lang>.json.
GOLD_FIELD=block python3 build.py maps the gold lockups like the holo ones (one field over both lines; «original» then comes out pale on white).

Usage: python3 scripts/tagline-lockups/build.py [--lang es] [--preview DIR] [--compare DIR]
  (no flag: writes the assets)  (--preview DIR: writes previews only, assets untouched)  (--compare DIR: also writes before/after PNGs)
Needs numpy, scipy and Pillow with WebP.
Writes (same names, formats and sizes as before):
  src/assets/you-be-original-main-lockup.webp       856x641  WebP alpha lossless
  src/assets/you-be-original-lockup.webp            640x198  WebP alpha lossless
  src/assets/you-be-original-holo.webp              640x229  WebP alpha q95
  src/assets/you-be-original-holo-transparent.png   859x308  PNG RGBA
  public/opengraph-image-v5.png                     1200x630 PNG RGB (main lockup canvas x974/856 centred on white, as v4 was)
"""
import argparse
import json
import math
import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, features
from scipy import ndimage as ndi

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SRC = HERE / "src"
# FONT (v5, Sasha 2026-12-09: «ME in exactly the font of the old YOU»). The old lettering is not a font file in the repo or its history, so it was IDENTIFIED from the
# rasters: identify_font.py rendered Y, O, U of 40 open faces at the old cap height and scored the overlap with the old letters (IoU). Inter wins by a wide margin
# (0.97 on the largest raster; Montserrat, the v2-v4 stand-in, 0.72). Inter variable (SIL OFL 1.1), optical size 32 (the display cut: best fit plateau is 28-32),
# weight 425 for the big word and 400 for the small line (v4 rules; the overlay pictures fit the weight per raster by overlap, 410-450). See compare/font-candidates.png and compare/you-overlay-*.png.
# If Sasha has the real file: TAGLINE_FONT=/path/to/font.ttf python3 build.py  (a variable font gets the v4 weights; a static one is used as is).
FONT = os.environ.get("TAGLINE_FONT") or str(SRC / "fonts" / "Inter[opsz,wght].ttf")
OPSZ = 32.0   # Inter optical-size axis (14..32): 32 = the display cut ("Inter Display"); ignored by fonts without that axis
SS = 4  # supersampling for the glyph mask
# The old lettering has NO pair kerning (measured: ink gap Y-O 24 px vs O-U 37 px at cap height 169, where Inter kerns Y-O down to 2 px): every letter sits at its plain
# advance plus one tracking. So the new text is typeset with kerning off (needs raqm for the feature switch; without it Pillow's basic layout does not kern Inter anyway).
NOKERN = {"features": ["-kern"]} if features.check("raqm") else {}

# Gold lockups: "ramp" (default, as in the approved sketch) or "block" (one field over both lines, see the docstring).
GOLD_MODE = os.environ.get("GOLD_FIELD", "ramp")
# Tagline per language: small line above, big word below. EN «original / ME» (no article); ES «original / YO». RU is on hold and not built here.
TAGLINES = {"en": ("original", "ME"), "es": ("original", "YO")}
LANG = "en"
SMALL_TXT, BIG_TXT = TAGLINES[LANG]
TRACK_SMALL = 0.08   # letter-spacing of «original», em, the same on all four lockups (rule 2 of v4; the size follows from the width rule: small line ink width = big word ink width)
OLD_SMALL_TXT, OLD_BIG_TXT = "be original.", "YOU"
# RULES v4 (Sasha approved the sketch docs/specs/tagline-the-original-me/compare/hark-v4-approved-sketch.webp, reference: hark-v4-sketch.py). Same in every lockup and language:
W_BIG, TRACK_BIG = 425.0, 0.03     # big word (ME / YO): Inter wght 425, opsz 32, natural tracking 0.03 em; height = ink height of the old YOU word
W_SMALL = 400.0                    # «original»: Inter wght 400, tracking TRACK_SMALL (0.08 em), size solved so its ink width = ink width of the big word

# name -> source, target, clear-from-x, old big bbox, old small bbox, colour mode, save kind.
# bbox = (x0, y0, x1, y1), inclusive, measured on the old files at alpha > 40.
JOBS = {
    "main": dict(src="you-be-original-main-lockup.webp", dst="src/assets/you-be-original-main-lockup.webp", clear_x=400,
                 big=(405, 234, 692, 337), small=(442, 361, 657, 402), mode=GOLD_MODE, webp="lossless", bg=(255, 255, 255)),
    "lockup": dict(src="you-be-original-lockup.webp", dst="src/assets/you-be-original-lockup.webp", clear_x=200,
                   big=(224, 12, 638, 137), small=(258, 151, 628, 197), mode=GOLD_MODE, webp="lossless", bg=(255, 255, 255)),
    "holo": dict(src="you-be-original-holo.webp", dst="src/assets/you-be-original-holo.webp", clear_x=240,
                 big=(267, 10, 635, 140), small=(308, 166, 604, 224), mode="block", webp="lossy", bg=(20, 20, 28)),
    "holo-transparent": dict(src="you-be-original-holo-transparent.png", dst="src/assets/you-be-original-holo-transparent.png", clear_x=320,
                             big=(359, 14, 852, 189), small=(414, 224, 811, 301), mode="block", webp=False, bg=(255, 255, 255)),
}


# ------------------------------------------------------------------ measuring the old lettering
def components(alpha, bbox, min_area=6):
    """Connected ink components of the old line, sorted left to right: (x0, x1, y0, y1) absolute, x1 / y1 exclusive."""
    x0, y0, x1, y1 = bbox
    sub = alpha[y0:y1 + 1, x0:x1 + 1] > 0.5
    lab, _ = ndi.label(sub)
    out = []
    for o in ndi.find_objects(lab):
        h, w = o[0].stop - o[0].start, o[1].stop - o[1].start
        if h * w > min_area:
            out.append((x0 + o[1].start, x0 + o[1].stop, y0 + o[0].start, y0 + o[0].stop))
    return sorted(out)


def run_width(alpha, row, x_from, x_to):
    """Width (px, sub-pixel from the alpha) of the first ink run on `row` between x_from and x_to."""
    line = alpha[row, x_from:x_to]
    on = np.nonzero(line > 0.5)[0]
    if not len(on):
        return 0.0
    i = on[0]
    while i > 0 and line[i - 1] > 0.05:
        i -= 1
    j = on[0]
    while j < len(line) and line[j] > 0.05:
        j += 1
    return float(line[i:j].sum())


def measure_old(rgba, big, small):
    a = rgba[..., 3].astype(np.float64) / 255.0
    yc, oc, uc = components(a, big)[:3]
    cap_h = yc[3] - yc[2]                       # flat Y: top to baseline
    baseline = yc[3]                            # pixel boundary under the flat letters
    row_u = uc[2] + int(round(0.35 * (uc[3] - uc[2])))
    stem_big = run_width(a, row_u, uc[0], uc[0] + (uc[1] - uc[0]) // 2)
    sc = components(a, small)
    b = sc[0]                                   # the «b»: stem + bowl
    row_b = b[2] + int(round(0.22 * (b[3] - b[2])))
    stem_small = run_width(a, row_b, b[0], b[1])
    sx0, sy0, sx1, sy1 = small
    bx0, by0, bx1, by1 = big
    o = sc[2]                                   # the round «o» of «be original.» (b, e, o ...)
    return dict(
        cap_h=float(cap_h), baseline=float(baseline), big_ink_h=float(by1 + 1 - by0), o_w=float(o[1] - o[0]), o_h=float(o[3] - o[2]), stem_big_ratio=stem_big / cap_h,
        stem_small_ratio=stem_small / (b[3] - b[2]),
        small_h=float(sy1 + 1 - sy0), small_top=float(sy0), small_bottom=float(sy1 + 1),
        small_w=float(sx1 - sx0 + 1), big_w=float(bx1 - bx0 + 1),
        gap=float(sy0 - baseline),             # flat baseline of YOU to the top of the small line
        box=(min(bx0, sx0), min(by0, sy0), max(bx1, sx1), max(by1, sy1)),
    )


# ------------------------------------------------------------------ the font
_fonts = {}


_axes = {}


def _set_weight(f, wght):
    """Weight axis = wght, optical-size axis = OPSZ, any other axis at its default. A static font has no axes: nothing to set."""
    key = getattr(f, "path", FONT)
    if key not in _axes:
        try:
            _axes[key] = f.get_variation_axes()
        except (OSError, AttributeError):
            _axes[key] = []
    vals = []
    for ax in _axes[key]:
        n = ax["name"].decode() if isinstance(ax["name"], bytes) else str(ax["name"])
        n = n.lower()
        if "weight" in n or n == "wght":
            v = wght
        elif "optical" in n or n == "opsz":
            v = OPSZ
        else:
            v = ax["default"]
        vals.append(float(min(max(v, ax["minimum"]), ax["maximum"])))
    if vals:
        f.set_variation_by_axes(vals)


def font_at(px, wght):
    key = (int(round(px * SS)), int(round(wght)))
    if key not in _fonts:
        f = ImageFont.truetype(FONT, key[0])
        _set_weight(f, wght)
        _fonts[key] = f
    return _fonts[key]


def stem_ratio(char, wght, row_frac):
    """stem width / glyph height of `char` at weight `wght`, measured on a 400 px render like the old lettering was."""
    f = ImageFont.truetype(FONT, 400)
    _set_weight(f, wght)
    im = Image.new("L", (600, 700), 0)
    ImageDraw.Draw(im).text((100, 500), char, font=f, fill=255, anchor="ls")
    a = np.asarray(im) > 127
    ys, xs = np.nonzero(a)
    h = ys.max() - ys.min() + 1
    row = ys.min() + int(round(row_frac * h))
    xr = np.nonzero(a[row])[0]
    return (xr.max() - xr.min() + 1) / h


def solve_weight(char, row_frac, target):
    ws = np.arange(100, 901, 10)
    rs = np.array([stem_ratio(char, w, row_frac) for w in ws])
    return float(np.interp(target, rs, ws))


def metric_ratios(wght):
    ref = 250.0  # reference size in px (font_at renders it at ref * SS)
    f = font_at(ref, wght)
    cap = -f.getbbox("E", anchor="ls")[1] / SS / ref
    top = -f.getbbox(SMALL_TXT, anchor="ls")[1] / SS / ref
    bot = f.getbbox(SMALL_TXT, anchor="ls")[3] / SS / ref
    return cap, top, bot


def o_ratios(wght):
    """Width and height of the round «o» of «original» in the new face, per px of font size."""
    ref = 250.0
    m, _, _ = typeset("original", ref, wght, 0.0, 300.0, 100.0)
    c = components(m, (0, 0, m.shape[1] - 1, m.shape[0] - 1))[0]   # leftmost component = the «o»
    return (c[1] - c[0]) / ref, (c[3] - c[2]) / ref


def ink_width(txt, px, wght, track_px):
    """Ink width (px, sub-pixel at both edges) of txt, edge to edge."""
    m, _, _ = typeset(txt, px, wght, track_px, 300.0, 100.0)
    col = m.max(axis=0)
    xs = np.nonzero(col > 0.5)[0]
    lo, hi = xs.min(), xs.max()
    left = col[lo - 1] if lo > 0 else 0.0
    right = col[hi + 1] if hi + 1 < len(col) else 0.0
    return float(hi - lo + 1 + min(left, 0.5) + min(right, 0.5))


def fit_small_to_big(target_w, px0, wght, n_gaps):
    """Make the small line exactly target_w wide at ONE tracking (TRACK_SMALL em) on all four lockups: the size follows from the width. Returns (px, track_px).
    px0 (the old small size) is only the starting point of the search."""
    px = px0
    for _ in range(4):
        px *= target_w / ink_width(SMALL_TXT, px, wght, TRACK_SMALL * px)
    return px, TRACK_SMALL * px


def big_px_ink_h(px, wght):
    """Ink height of ME (flat letters) at font size px."""
    cap_r, _, _ = metric_ratios(wght)
    return cap_r * px


def natural_width(txt, px, wght):
    return font_at(px, wght).getlength(txt, **NOKERN) / SS


def typeset(txt, px, wght, track_px, cx, baseline):
    """Alpha mask (float 0..1) of txt with the ink centred on cx (float) and the baseline at y=baseline (float, pixel boundary).
    Returns (mask, x_off, y_off): mask[0, 0] sits at canvas (x_off, y_off)."""
    f = font_at(px, wght)
    asc, desc = f.getmetrics()
    total = sum(f.getlength(c, **NOKERN) for c in txt) / SS + track_px * (len(txt) - 1)
    W = int(total + px * 0.8) + 8
    pad_top = int(math.ceil(asc / SS)) + 4
    H = pad_top + int(math.ceil(desc / SS)) + 8
    base_int = math.floor(baseline)
    base_frac = baseline - base_int

    def render(start_x_ss):
        im = Image.new("L", (W * SS, H * SS), 0)
        d = ImageDraw.Draw(im)
        x = start_x_ss
        by = int(round((pad_top + base_frac) * SS))
        for i, c in enumerate(txt):
            d.text((x, by), c, font=f, fill=255, anchor="ls")
            x += f.getlength(c, **NOKERN) + track_px * SS   # plain advance, no pair kerning (see NOKERN)
        return np.asarray(im)

    start = int(round(px * 0.4 * SS))
    m = render(start)
    xs = np.nonzero(m.max(axis=0) > 5)[0]
    centre_ss = (xs.min() + xs.max() + 1) / 2.0 / SS
    x_off = math.floor(cx - centre_ss)
    shift = (cx - centre_ss) - x_off                 # 0..1 px
    m = render(start + int(round(shift * SS)))
    a = np.asarray(Image.fromarray(m).reduce(SS)).astype(np.float64) / 255.0   # box filter: no ringing
    return a, x_off, base_int - pad_top


# ------------------------------------------------------------------ material copied from the old letters
NB, NA, LUT = 12, 8, 64


def norm_conv(rgb, w, sigma):
    num = np.stack([ndi.gaussian_filter(rgb[..., c] * w, sigma, mode="nearest") for c in range(3)], axis=-1)
    den = ndi.gaussian_filter(w, sigma, mode="nearest")[..., None]
    field = num / np.maximum(den, 1e-9)
    wide_num = np.stack([ndi.gaussian_filter(rgb[..., c] * w, sigma * 4, mode="nearest") for c in range(3)], axis=-1)
    wide_den = ndi.gaussian_filter(w, sigma * 4, mode="nearest")[..., None]
    return np.where(den < 1e-3, wide_num / np.maximum(wide_den, 1e-9), field)


def edge_geometry(mask):
    """Distance from the glyph edge (inside, px), and the direction bin of the inward edge normal (-1 where flat)."""
    p = np.pad(mask, 2)
    dist = ndi.distance_transform_edt(p)[2:-2, 2:-2]
    ds = ndi.gaussian_filter(dist, 0.8)
    gy, gx = np.gradient(ds)
    mag = np.hypot(gx, gy)
    ang = np.arctan2(gy, gx)
    k = np.floor((ang + math.pi) / (2 * math.pi) * NA).astype(int) % NA
    k[mag < 0.25] = -1
    return dist, k


class Material:
    """Colour field + bevel profile of ONE old line."""

    def __init__(self, rgba, bbox):
        x0, y0, x1, y1 = bbox
        pad = 4
        X0, Y0 = max(0, x0 - pad), max(0, y0 - pad)
        X1, Y1 = min(rgba.shape[1], x1 + pad + 1), min(rgba.shape[0], y1 + pad + 1)
        sub = rgba[Y0:Y1, X0:X1].astype(np.float64)
        a = sub[..., 3] / 255.0
        mask = a > 0.5
        dist, k = edge_geometry(mask)
        self.hw = float(np.percentile(dist[mask], 95))
        w = (a > 0.9).astype(np.float64)
        sigma = max(1.5, 1.2 * self.hw)
        self.field = norm_conv(sub[..., :3], w, sigma)
        self.off = (X0, Y0)
        # bevel profile: mean (old - field) by (direction, distance from the edge)
        inside = w > 0
        dn = np.clip(dist / self.hw, 0, 1)
        bi = np.minimum((dn * NB).astype(int), NB - 1)
        delta = sub[..., :3] - self.field
        tab_all = np.zeros((NB, 3))
        cnt_all = np.zeros(NB)
        sel = inside
        for c in range(3):
            tab_all[:, c] = np.bincount(bi[sel], weights=delta[..., c][sel], minlength=NB)
        cnt_all = np.bincount(bi[sel], minlength=NB).astype(float)
        tab_all = tab_all / np.maximum(cnt_all, 1)[:, None]
        tab_dir = np.zeros((NA, NB, 3))
        for d in range(NA):
            s = inside & (k == d)
            cnt = np.bincount(bi[s], minlength=NB).astype(float)
            for c in range(3):
                tab_dir[d, :, c] = np.bincount(bi[s], weights=delta[..., c][s], minlength=NB)
            tab_dir[d] = tab_dir[d] / np.maximum(cnt, 1)[:, None]
            weak = cnt < 8  # too few samples: fall back to the all-direction profile
            tab_dir[d][weak] = tab_all[weak]
            tab_dir[d] = 0.6 * tab_dir[d] + 0.4 * tab_all  # damp the direction-specific part: few samples per direction make blotches
        centres = (np.arange(NB) + 0.5) / NB
        grid = np.linspace(0, 1, LUT)
        self.lut_all = np.stack([np.interp(grid, centres, tab_all[:, c]) for c in range(3)], axis=-1)
        self.lut_dir = np.stack([np.stack([np.interp(grid, centres, tab_dir[d, :, c]) for c in range(3)], axis=-1) for d in range(NA)])

    def bevel(self, mask_new):
        """Additive RGB offsets (HxWx3) for a new glyph mask (float alpha)."""
        m = mask_new > 0.5
        dist, k = edge_geometry(m)
        hw_new = float(np.percentile(dist[m], 95))
        dn = np.clip(dist / max(hw_new, 1e-6), 0, 1)
        li = np.round(dn * (LUT - 1)).astype(int)
        out = self.lut_all[li]
        for d in range(NA):
            s = k == d
            out[s] = self.lut_dir[d][li[s]]
        return out


def block_field(rgba, boxes, sigma):
    """ONE colour field over the whole old text block (both lines), for the holographic lockups."""
    xs0 = min(b[0] for b in boxes) - 4
    ys0 = min(b[1] for b in boxes) - 4
    xs1 = max(b[2] for b in boxes) + 5
    ys1 = max(b[3] for b in boxes) + 5
    X0, Y0 = max(0, xs0), max(0, ys0)
    X1, Y1 = min(rgba.shape[1], xs1), min(rgba.shape[0], ys1)
    sub = rgba[Y0:Y1, X0:X1].astype(np.float64)
    w = np.zeros(sub.shape[:2])
    for (bx0, by0, bx1, by1) in boxes:
        w[max(0, by0 - 2 - Y0):by1 + 3 - Y0, max(0, bx0 - 2 - X0):bx1 + 3 - X0] = 1.0
    w *= (sub[..., 3] > 0.9 * 255)
    return norm_conv(sub[..., :3], w, sigma), (X0, Y0)


def place_mask(m, xo, yo, X0, Y0, shape):
    """Put a typeset mask (canvas offset xo, yo) into a window of `shape` whose top-left is canvas (X0, Y0)."""
    B = np.zeros(shape)
    ys0, xs0 = max(0, yo - Y0), max(0, xo - X0)
    ys1, xs1 = min(shape[0], yo - Y0 + m.shape[0]), min(shape[1], xo - X0 + m.shape[1])
    B[ys0:ys1, xs0:xs1] = m[ys0 - (yo - Y0):ys1 - (yo - Y0), xs0 - (xo - X0):xs1 - (xo - X0)]
    return B


def you_params(old, w):
    """Size, tracking and centre of «YOU» (= of ME) in the new face at weight w: the flat Y cap height of the old word, and the tracking that gives the old ink width."""
    cap_r, _, _ = metric_ratios(w)
    px = old["cap_h"] / cap_r
    track = (old["big_w"] - ink_width(OLD_BIG_TXT, px, w, 0.0)) / (len(OLD_BIG_TXT) - 1)
    return px, track


def fit_big_weight(rgba, big, old):
    """Weight (opsz fixed) at which «YOU» typeset in the new face overlaps the old YOU best (IoU of the binary masks), with size and tracking solved as above.
    Measured on the raster itself: the stroke of the old gold letters carries a rim, so a stem measurement alone is biased; the overlap is the criterion."""
    x0, y0, x1, y1 = big
    pad = min(8, x0, y0)
    X0, Y0 = x0 - pad, y0 - pad
    A = rgba[Y0:y1 + pad + 1, X0:x1 + pad + 1, 3] / 255.0 > 0.5
    cx, base = (x0 + x1 + 1) / 2.0, old["baseline"]
    best = (-1.0, 400.0)
    for w in range(340, 601, 10):
        px, tr = you_params(old, w)
        m, xo, yo = typeset(OLD_BIG_TXT, px, w, tr, cx, base)
        B = place_mask(m, xo, yo, X0, Y0, A.shape) > 0.5
        iou = (A & B).sum() / max((A | B).sum(), 1)
        if iou > best[0]:
            best = (iou, float(w))
    return best[1], best[0]


# ------------------------------------------------------------------ build one lockup
def mark_centre_y(alpha, clear_x):
    ys = np.nonzero((alpha[:, :clear_x] > 0.5).any(axis=1))[0]
    return (ys.min() + ys.max() + 1) / 2.0


def old_ramp(rgba, bbox):
    """Per-row colour of the old YOU (alpha-weighted mean of the row's ink): the vertical gold gradient of the old big word."""
    x0, y0, x1, y1 = bbox
    sub = rgba[y0:y1 + 1, x0:x1 + 1].astype(np.float64)
    al = sub[..., 3:4] / 255.0
    return (sub[..., :3] * al).sum(1) / np.maximum(al.sum(1), 1e-3)


def build(job):
    rgba = np.asarray(Image.open(SRC / job["src"]).convert("RGBA")).copy()
    H, W = rgba.shape[:2]
    old = measure_old(rgba, job["big"], job["small"])
    a_all = rgba[..., 3].astype(np.float64) / 255.0

    # RULES v4 (approved sketch). 1. Big word: Inter wght 425 / opsz 32, tracking 0.03 em, height = ink height of the old YOU word (flat letters of ME / YO).
    w_big, w_small = W_BIG, W_SMALL
    cap_r, _, _ = metric_ratios(w_big)
    _, top_r, bot_r = metric_ratios(w_small)
    fb = font_at(250.0, w_big).getbbox(BIG_TXT, anchor="ls")   # ink of the big word per px of size: above and below the baseline (ES «YO»: the round O overshoots, ME is flat)
    bt_r, bb_r = -fb[1] / SS / 250.0, fb[3] / SS / 250.0
    # 4. Gap between the lines = old gap between YOU and «be original.» (the old word's flat baseline, and its overshoot bottom (round O, U): the midpoint of the two).
    gap0 = (old["gap"] + (old["small_top"] - (job["big"][3] + 1))) / 2.0
    m_rows = np.nonzero((a_all[:, :job["clear_x"]] > 0.5).any(axis=1))[0]
    win_top, win_bot = float(m_rows.min()), float(m_rows.max() + 1)

    def layout(k):
        """Everything at scale k (k = 1: heights of the old YOU and the old gap). The ratios between the lines never change; only k does."""
        bpx = k * old["big_ink_h"] / cap_r
        tb = TRACK_BIG * bpx
        w_me = ink_width(BIG_TXT, bpx, w_big, tb)
        # 2. «original»: Inter wght 400, tracking 0.08 em, size solved so that its ink width = ink width of the big word below it.
        spx, ts = fit_small_to_big(w_me, 40.0, w_small, len(SMALL_TXT) - 1)
        sh = (top_r + bot_r) * spx
        return bpx, tb, w_me, spx, ts, sh, k * gap0, sh + k * gap0 + (bt_r + bb_r) * bpx

    k = 1.0
    big_px, track_big, me_w, small_px, track_small, small_h, gap, total_h = layout(k)
    # 4 (cont.). The block fits the divider (= the emblem's height, 1 px clear at both ends). Only the lockup canvas (640x198) needs this: at the old YOU height the block is 11 px taller than the emblem.
    # Then the WHOLE block is scaled by one factor (all ratios, tracking and the equal widths stay as they are).
    room = (win_bot - win_top) - 2.0
    if total_h > room:
        for _ in range(6):
            k *= room / total_h
            big_px, track_big, me_w, small_px, track_small, small_h, gap, total_h = layout(k)
    small_asc = top_r * small_px
    cy = mark_centre_y(a_all, job["clear_x"])                    # block centred vertically on the emblem (the divider has the emblem's height)
    top = cy - total_h / 2.0
    small_base = top + small_asc
    me_top = top + small_h + gap
    me_base = me_top + bt_r * big_px
    # 5. Horizontal: left edge of the block (= left edge of the big word) sits where the old YOU began, «original» centred over the big word; the whole lockup is re-centred below.
    bx0 = job["big"][0]
    cx = bx0 + me_w / 2.0

    ov_w, _ = fit_big_weight(rgba, job["big"], old)
    out = rgba.copy()
    out[:, job["clear_x"]:, :] = 0

    # 6. Material. Gold: the old YOU's vertical gold ramp over each line's ink height (as in the sketch: one and the same gold on both lines).
    # Holo: ONE colour field of the old block (both lines), the new block's ink box mapped onto the old block's box, so the gradient flows across both lines.
    ramp = old_ramp(rgba, job["big"])
    mat_big = Material(rgba, job["big"])
    mat_small = Material(rgba, job["small"])
    boxes = [job["big"], job["small"]]
    ob = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
    if job["mode"] == "block":
        fld, foff = block_field(rgba, boxes, max(1.5, 1.2 * mat_big.hw))

    lines = []
    for key, txt, px, wg, tr, base, mat in (
        ("small", SMALL_TXT, small_px, w_small, track_small, small_base, mat_small),
        ("big", BIG_TXT, big_px, w_big, track_big, me_base, mat_big),
    ):
        mask, xo, yo = typeset(txt, px, wg, tr, cx, base)
        ys, xs = np.nonzero(mask > 0.5)
        lines.append((key, mask, xo, yo, (xs.min() + xo, ys.min() + yo, xs.max() + xo, ys.max() + yo), mat))
    nb = (min(l[4][0] for l in lines), min(l[4][1] for l in lines), max(l[4][2] for l in lines), max(l[4][3] for l in lines))

    placed = {}
    for key, mask, xo, yo, (nx0, ny0, nx1, ny1), mat in lines:
        hh, ww = mask.shape
        yy, xx = np.mgrid[0:hh, 0:ww]
        gx, gy = xx + xo, yy + yo
        if job["mode"] == "ramp":
            v = np.clip((gy - ny0) / max(ny1 - ny0, 1), 0, 1)
            col = ramp[np.round(v * (len(ramp) - 1)).astype(int)]
        else:
            u = (gx - nb[0]) / max(nb[2] - nb[0], 1)
            v = (gy - nb[1]) / max(nb[3] - nb[1], 1)
            fx = np.clip(np.round(ob[0] + u * (ob[2] - ob[0]) - foff[0]).astype(int), 0, fld.shape[1] - 1)
            fy = np.clip(np.round(ob[1] + v * (ob[3] - ob[1]) - foff[1]).astype(int), 0, fld.shape[0] - 1)
            col = np.clip(fld[fy, fx] + mat.bevel(mask), 0, 255)
        y_lo, y_hi = max(0, yo), min(H, yo + hh)
        x_lo, x_hi = max(0, xo), min(W, xo + ww)
        a_new = mask[y_lo - yo:y_hi - yo, x_lo - xo:x_hi - xo]
        c_new = col[y_lo - yo:y_hi - yo, x_lo - xo:x_hi - xo]
        dst = out[y_lo:y_hi, x_lo:x_hi].astype(np.float64)
        a_old = dst[..., 3:4] / 255.0
        a_n = a_new[..., None]
        a_out = a_n + a_old * (1 - a_n)
        rgb = (c_new * a_n + dst[..., :3] * a_old * (1 - a_n)) / np.maximum(a_out, 1e-6)
        out[y_lo:y_hi, x_lo:x_hi, :3] = np.clip(rgb, 0, 255).round().astype(np.uint8)
        out[y_lo:y_hi, x_lo:x_hi, 3] = np.clip(a_out[..., 0] * 255, 0, 255).round().astype(np.uint8)
        placed[key] = (nx0, ny0, nx1, ny1)

    # 5 (cont.). Re-centre the whole lockup (emblem + divider + block) on its canvas, horizontally, by whole pixels (the emblem stays pixel-identical, only moved).
    xs_ink = np.nonzero((out[..., 3] > 40).any(axis=0))[0]
    shift = int(round((W - 1) / 2.0 - (xs_ink.min() + xs_ink.max()) / 2.0))
    if xs_ink.min() + shift < 0 or xs_ink.max() + shift > W - 1:
        raise SystemExit("re-centred lockup would leave the canvas")
    out = np.roll(out, shift, axis=1)
    placed = {k: (v[0] + shift, v[1], v[2] + shift, v[3]) for k, v in placed.items()}
    ink = np.nonzero((out[..., 3] > 40).any(axis=0))[0]
    inkr = np.nonzero((out[..., 3] > 40).any(axis=1))[0]

    new_all = (min(placed["small"][1], placed["big"][1]), max(placed["small"][3], placed["big"][3]) + 1)
    info = dict(
        w_me=w_big, w_orig=w_small, me_px=big_px, orig_px=small_px, track_me=track_big, track_orig=track_small,
        old_box=old["box"], mark_cy=cy, overflow=total_h - (win_bot - win_top), old_box_cy=cy, new_box_cy=(new_all[0] + new_all[1]) / 2.0,
        block_cx=cx + shift, me_cx=(placed["big"][0] + placed["big"][2] + 1) / 2.0, orig_cx=(placed["small"][0] + placed["small"][2] + 1) / 2.0,
        gap_old=gap0, scale=k, gap_new=placed["big"][1] - (placed["small"][3] + 1), cap_h=old["cap_h"], old_ink_h=old["big_ink_h"], shift=shift,
        me_h=placed["big"][3] + 1 - placed["big"][1], orig_h=placed["small"][3] + 1 - placed["small"][1], old_small_h=old["small_h"],
        # the YOU overlay (proof of the font, not a lockup rule): YOU at the flat cap height of the old Y, tracking solved to the old YOU width, weight fitted by overlap
        you=dict(px=you_params(old, ov_w)[0], wght=ov_w, track=you_params(old, ov_w)[1], cx=(job["big"][0] + job["big"][2] + 1) / 2.0, baseline=old["baseline"], box=job["big"]),
        me_w=placed["big"][2] - placed["big"][0] + 1, orig_w=placed["small"][2] - placed["small"][0] + 1, old_big_w=old["big_w"], old_small_w=old["small_w"],
        left_old=job["big"][0] - xs_mark_right(a_all, job["clear_x"]), left_new=placed["big"][0] - (xs_mark_right(a_all, job["clear_x"]) + shift),
        margins=dict(left=int(ink.min()), right=int(W - 1 - ink.max()), top=int(inkr.min()), bottom=int(H - 1 - inkr.max())),
        text_rows=(int(new_all[0]), int(new_all[1] - 1)), mark_rows=(int(win_top), int(win_bot - 1)),
    )
    return out, info


def xs_mark_right(alpha, clear_x):
    """Right ink edge (inclusive x) of what stays of the old lockup left of the text: emblem + divider."""
    return int(np.nonzero((alpha[:, :clear_x] > 0.5).any(axis=0))[0].max())


# ------------------------------------------------------------------ outputs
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


def on_bg(arr, rgb):
    bg = Image.new("RGBA", (arr.shape[1], arr.shape[0]), rgb + (255,))
    bg.alpha_composite(Image.fromarray(arr, "RGBA"))
    return bg


def panel(arr, bg, box, scale, label):
    im = on_bg(arr, bg)
    d = ImageDraw.Draw(im)
    if box:
        x0, y0, x1, y1 = box
        d.rectangle([x0 - 1, y0 - 1, x1 + 1, y1 + 1], outline=(255, 0, 140, 255), width=1)  # the old text block box (before only: the new lockup is re-centred on its canvas)
    im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)
    title = Image.new("RGBA", (im.width, 28), (200, 200, 200, 255))
    ImageDraw.Draw(title).text((6, 5), label, font=ImageFont.truetype(FONT, 16), fill=(0, 0, 0, 255))
    out = Image.new("RGBA", (im.width, im.height + 28), (200, 200, 200, 255))
    out.paste(title, (0, 0))
    out.paste(im, (0, 28))
    return out


def compare_sheets(results, outdir, lang="en"):
    """One before/after PNG per lockup (magenta frame = the old text block box, identical on both sides) and one sheet with all four."""
    outdir.mkdir(parents=True, exist_ok=True)
    rows = []
    for name, (new_arr, job, info) in results.items():
        old_arr = np.asarray(Image.open(SRC / job["src"]).convert("RGBA"))
        scale = max(1.0, 760.0 / old_arr.shape[1])
        for bg in ((255, 255, 255), (20, 20, 28)):
            tag = ("-on-white" if bg[0] == 255 else "-on-dark")
            sfx = "" if lang == "en" else f"-{lang}"
            a = panel(old_arr, bg, info["old_box"], scale, f"{name}{tag} · BEFORE «YOU / be original.»")
            b = panel(new_arr, bg, None, scale, f"{name}{tag} · AFTER «{SMALL_TXT} / {BIG_TXT}»")
            row = Image.new("RGBA", (a.width + b.width + 12, a.height), (200, 200, 200, 255))
            row.paste(a, (0, 0))
            row.paste(b, (a.width + 12, 0))
            row.convert("RGB").save(outdir / f"{name}{tag}{sfx}-before-after.png", optimize=True)
            rows.append(row)
    sheet = Image.new("RGBA", (max(r.width for r in rows), sum(r.height for r in rows) + 12 * len(rows)), (200, 200, 200, 255))
    y = 0
    for r in rows:
        sheet.paste(r, (0, y))
        y += r.height + 12
    sheet.convert("RGB").save(outdir / f"all-four{'' if lang == 'en' else '-' + lang}-before-after.png", optimize=True)


def you_overlay(results, outdir):
    """Proof that the font is the old font: «YOU» typeset with the very parameters of ME (same face, size, weight, tracking) on the old YOU. Red = old only,
    blue = new only, dark = both. One picture per lockup (old raster | new render | overlay) and one sheet with all four. Writes the IoU into you-overlay.json."""
    outdir.mkdir(parents=True, exist_ok=True)
    rows, report = [], {}
    for name, (new_arr, job, info) in results.items():
        y = info["you"]
        old = np.asarray(Image.open(SRC / job["src"]).convert("RGBA")).astype(np.float64)
        x0, y0, x1, y1 = y["box"]
        pad = min(12, x0, y0)
        X0, Y0, X1, Y1 = x0 - pad, y0 - pad, x1 + pad + 1, y1 + pad + 1
        A = old[Y0:Y1, X0:X1, 3] / 255.0
        m, xo, yo = typeset(OLD_BIG_TXT, y["px"], y["wght"], y["track"], y["cx"], y["baseline"])
        B = place_mask(m, xo, yo, X0, Y0, A.shape)
        iou = float(((A > 0.5) & (B > 0.5)).sum() / max(((A > 0.5) | (B > 0.5)).sum(), 1))
        report[name] = dict(iou=round(iou, 4), face=Path(FONT).name, opsz=OPSZ, wght=round(float(y["wght"]), 1), px=round(float(y["px"]), 2),
                            tracking_em=round(float(y["track"] / y["px"]), 4))
        ab, a_only, b_only = A * B, A * (1 - B), B * (1 - A)
        white = np.full(A.shape + (3,), 255.0)
        ov = white - a_only[..., None] * (white - np.array([225, 40, 40])) - b_only[..., None] * (white - np.array([40, 100, 235])) \
            - ab[..., None] * (white - np.array([25, 25, 25]))
        old_flat = white - A[..., None] * (white - np.array([25, 25, 25]))
        new_flat = white - B[..., None] * (white - np.array([25, 25, 25]))
        sc = max(1.0, 420.0 / A.shape[1])
        tiles = []
        for img, cap in ((old_flat, "OLD YOU (raster from main)"), (new_flat, f"NEW «YOU» · {Path(FONT).stem.split('[')[0]} wght {y['wght']:.0f}"),
                         (ov, f"OVERLAY red=old blue=new · IoU {iou:.3f}")):
            im = Image.fromarray(img.round().astype(np.uint8), "RGB")
            im = im.resize((int(im.width * sc), int(im.height * sc)), Image.LANCZOS)
            t = Image.new("RGB", (im.width, im.height + 26), (200, 200, 200))
            t.paste(im, (0, 26))
            ImageDraw.Draw(t).text((6, 5), f"{name} · {cap}", font=ImageFont.truetype(FONT, 14), fill=(0, 0, 0))
            tiles.append(t)
        row = Image.new("RGB", (sum(t.width for t in tiles) + 8 * 2, tiles[0].height), (200, 200, 200))
        xx = 0
        for t in tiles:
            row.paste(t, (xx, 0))
            xx += t.width + 8
        row.save(outdir / f"you-overlay-{name}.png", optimize=True)
        rows.append(row)
    sheet = Image.new("RGB", (max(r.width for r in rows), sum(r.height + 8 for r in rows)), (200, 200, 200))
    yy = 0
    for r in rows:
        sheet.paste(r, (0, yy))
        yy += r.height + 8
    sheet.save(outdir / "you-overlay-all-four.png", optimize=True)
    (outdir / "you-overlay.json").write_text(json.dumps(report, indent=2) + "\n")


def main():
    global SMALL_TXT, BIG_TXT
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=sorted(TAGLINES), default="en", help="tagline language (default en); es is written to --preview / --compare only")
    ap.add_argument("--preview", type=Path, help="write previews only (assets untouched)")
    ap.add_argument("--compare", type=Path, help="also write the before/after PNGs here")
    args = ap.parse_args()
    SMALL_TXT, BIG_TXT = TAGLINES[args.lang]
    es_only = args.lang != "en"   # only the English lockups are the shipped assets; other languages are pictures for review (no image of them is wired in the app)
    if es_only and not (args.preview or args.compare):
        ap.error("--lang es writes review pictures only: pass --compare DIR or --preview DIR")
    results = {}
    metrics = {}
    for name, job in JOBS.items():
        arr, info = build(job)
        results[name] = (arr, job, info)
        print(name, {k: (round(v, 2) if isinstance(v, float) else v) for k, v in info.items()})
        metrics[name] = dict(
            small=SMALL_TXT, big=BIG_TXT, small_w=int(info["orig_w"]), big_w=int(info["me_w"]),
            small_px=round(info["orig_px"], 2), small_tracking_em=round(info["track_orig"] / info["orig_px"], 4),
            big_px=round(info["me_px"], 2), big_tracking_em=round(info["track_me"] / info["me_px"], 4),
            small_cx=round(float(info["orig_cx"]), 2), big_cx=round(float(info["me_cx"]), 2), block_cx=round(info["block_cx"], 2),
            big_wght=info["w_me"], small_wght=info["w_orig"], opsz=OPSZ, big_h=int(info["me_h"]), old_ink_h=int(info["old_ink_h"]),
            gap_px=int(info["gap_new"]), gap_old_px=round(info["gap_old"], 1), left_old=int(info["left_old"]), left_new=int(info["left_new"]),
            shift=info["shift"], scale=round(info["scale"], 4), margins=info["margins"], text_rows=list(info["text_rows"]), mark_rows=list(info["mark_rows"]),
        )
        if args.preview:
            args.preview.mkdir(parents=True, exist_ok=True)
            on_bg(arr, job["bg"]).save(args.preview / f"{name}.png")
        elif not es_only:
            save(arr, ROOT / job["dst"], job["webp"])
    og = og_v5(results["main"][0])
    if args.preview:
        og.save(args.preview / "og-v5.png")
    elif not es_only:
        og.save(ROOT / "public/opengraph-image-v5.png", "PNG", optimize=True)
    out_dir = args.compare or (args.preview / "compare" if args.preview else None)
    if out_dir:
        compare_sheets(results, out_dir, args.lang)
        if args.lang == "en":
            you_overlay(results, out_dir)
        (out_dir / f"metrics-{args.lang}.json").write_text(json.dumps(metrics, indent=2) + "\n")


if __name__ == "__main__":
    main()
