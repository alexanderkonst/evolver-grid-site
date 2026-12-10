"""Rebuilds the four tagline lockups and the share image for the tagline «original / ME» (issue #678, final wording of Sasha, 2026-12-08 23:14 MST:
no article). EN is built and shipped; ES («YO» over «original») and RU («вот» over «Я», Sasha 2026-12-09) are built as review pictures and unwired lockup files.

Why this script exists: the repo held the lockups only as finished rasters (no master, no font file). So the emblem (and the bar) are KEPT
pixel for pixel from the previous rasters, stored unchanged in src/ (you-be-original-*.webp/png, opengraph-image-v4.png), and only the text
block is replaced. RULES v4 (Sasha approved the sketch docs/specs/tagline-the-original-me/compare/hark-v4-approved-sketch.webp, 2026-12-09 14:23 MST; they supersede the
v3 to v5 rules this script followed before):
  1. BIG WORD (ME): Inter (the identified font of the old YOU, identify_font.py), wght 425, opsz 32, NATURAL tracking 0.03 em in all four lockups (no tracking solved
     to the old YOU width). Cap height = the old YOU word's ink height (round O and U included: 104 px on main, as in the sketch).
  2. SMALL LINE «original»: Inter wght 400, tracking 0.08 em in all four, font size solved so that its ink width = the ink width of the big word below it.
  3. ORDER top to bottom, per language (ORDERS): EN «original», then ME. RU (Sasha 2026-12-09, «Вот я»): «вот» (Inter 400, 0.08 em, width = width of «Я»), then «Я» (Inter 425, 0.03 em). ES (Sasha, 2026-12-09 14:32 MST): the big word YO on top, then «original» below it,
     sized to the ink width of YO. The gap rule (4) is the same, ink to ink.
  4. GAP between the two lines (ink to ink) = the old gap between YOU and «be original.». The block (top of «original» to baseline of the big word) is vertically
     centred on the emblem; its height must fit the height of the mark (emblem / divider).
  5. HORIZONTAL: the left edge of the big word stays where the old YOU's left edge was (so mark to text distance is the old one); «original» is centred over the big word.
     Then the WHOLE lockup (emblem + divider + block) is re-centred on its canvas: nothing touches the canvas edge.
  6. MATERIAL copied from the old letters (colour field plus bevel profile, see Material). Gold lockups (main, lockup): the field of the old YOU, mapped over each line (this
     is what the approved sketch does: each line runs the YOU gradient top to bottom). GOLD_FIELD=block gives ONE field over the whole block instead (paler «original» on white).
     Holographic lockups (holo, holo-transparent): ONE colour field (the old YOU's, which carries the saturated colours) stretched over the whole new block (both lines), so the
     gradient flows across both lines and «original» is not flat.

Usage: python3 scripts/tagline-lockups/build.py [--lang es|ru] [--preview DIR] [--compare DIR]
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
# (0.97 on the largest raster; Montserrat, the v2-v4 stand-in, 0.72). Inter variable (SIL OFL 1.1), optical size 30 (the display cut: best fit plateau is 28-32),
# weight solved per line from the stroke of the old letters (it lands at about Regular, 400). See compare/font-candidates.png and compare/you-overlay-*.png.
# If Sasha has the real file: TAGLINE_FONT=/path/to/font.ttf python3 build.py  (a variable font gets its weight solved per line; a static one is used as is).
FONT = os.environ.get("TAGLINE_FONT") or str(SRC / "fonts" / "Inter[opsz,wght].ttf")
OPSZ = 32.0   # Inter optical-size axis (14..32): 32 = the display cut ("Inter Display"); ignored by fonts without that axis
INK_A = 40  # alpha (0..255) above which a pixel counts as ink for centring and margins (the emblem's antialiasing fringe is fainter)
SS = 4  # supersampling for the glyph mask
# The old lettering has NO pair kerning (measured: ink gap Y-O 24 px vs O-U 37 px at cap height 169, where Inter kerns Y-O down to 2 px): every letter sits at its plain
# advance plus one tracking. So the new text is typeset with kerning off (needs raqm for the feature switch; without it Pillow's basic layout does not kern Inter anyway).
NOKERN = {"features": ["-kern"]} if features.check("raqm") else {}

# Gold lockups: "you" (default, the approved sketch) = the colour field of the old YOU is mapped over each line, top to bottom, so both lines run the YOU gold gradient.
# "block" = ONE field (the old YOU's) stretched over the whole new block (the small line then sits in the pale top of the gradient: paler on white).
# "lines" = each line keeps the colour of its own old line. GOLD_FIELD=block python3 build.py writes that variant.
GOLD_MODE = os.environ.get("GOLD_FIELD", "you")
# Tagline per language. EN: «original» above, ME below (no article). ES (Sasha, 2026-12-09 14:32 MST): YO above, «original» below. RU (Sasha, 2026-12-09: «Вот я»): «вот» above, «Я» below, the same v4 rules.
TAGLINES = {"en": ("as", "I"), "es": ("original", "YO"), "ru": ("вот", "Я")}
THREE = ("as", "I", "am")   # EN (Sasha, 2026-12-09 18:08 CST): ONE line «as I am», «as» / «am» small, «I» big; build_line()
WORD_GAP = 0.32   # ink gap between the words of the EN line, in em of the small size
ORDERS = {"en": "one_line", "es": "big_top", "ru": "small_top"}
ORDER = ORDERS["en"]
LANG = "en"
SMALL_TXT, BIG_TXT = TAGLINES[LANG]
# RULES v4 (Sasha, approved sketch 2026-12-09): the same in every lockup.
W_BIG, W_SMALL = 425.0, 400.0     # Inter weights: big word, small line (optical size OPSZ = 32 for both)
TRACK_BIG = 0.03                  # natural letter-spacing of the big word, em
TRACK_SMALL = 0.08                # letter-spacing of «original», em; its font SIZE is solved so that its ink width = the ink width of the big word
OLD_SMALL_TXT, OLD_BIG_TXT = "be original.", "YOU"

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
    # The width is a staircase in the font size (glyph advances snap at 1/SS px: steps of up to 1.5 px on a short word like «вот»): of the sizes next to the solved one
    # take the one whose width, at tracking 0.08 em, is closest to the target, so the tracking has to absorb as little as possible.
    q0 = int(round(px * SS))
    px = min((q / SS for q in range(q0 - 8, q0 + 9)), key=lambda p: (abs(ink_width(SMALL_TXT, p, wght, TRACK_SMALL * p) - target_w), abs(p - px)))
    track = TRACK_SMALL * px
    # The glyph size is quantised to 1/SS px (font_at), the tracking is not: when that leaves the line more than 0.75 px off the target (seen on ES «YO», main: 2 px),
    # close the rest with the tracking (a few thousandths of an em; 0.08 em stays 0.08 to two decimals).
    err = target_w - ink_width(SMALL_TXT, px, wght, track)
    if abs(err) > 0.75:
        track += err / (len(SMALL_TXT) - 1)
    return px, track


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
        self.field_wide = norm_conv(sub[..., :3], w, max(4.0, 3.0 * self.hw))   # smoother: for a field stretched over gaps between letters (one field over both lines)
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
def paste_line(out, mask, xo, yo, col):
    """Alpha-composite one coloured line (mask float 0..1 at canvas offset xo, yo; col = RGB per mask pixel) onto the RGBA canvas `out`, in place."""
    H, W = out.shape[:2]
    hh, ww = mask.shape
    y_lo, y_hi = max(0, yo), min(H, yo + hh)
    x_lo, x_hi = max(0, xo), min(W, xo + ww)
    a_new = mask[y_lo - yo:y_hi - yo, x_lo - xo:x_hi - xo]
    c_new = col[y_lo - yo:y_hi - yo, x_lo - xo:x_hi - xo]
    dst = out[y_lo:y_hi, x_lo:x_hi].astype(np.float64)
    a_dst = dst[..., 3:4] / 255.0
    a_n = a_new[..., None]
    a_out = a_n + a_dst * (1 - a_n)
    rgb = (c_new * a_n + dst[..., :3] * a_dst * (1 - a_n)) / np.maximum(a_out, 1e-6)
    out[y_lo:y_hi, x_lo:x_hi, :3] = np.clip(rgb, 0, 255).round().astype(np.uint8)
    out[y_lo:y_hi, x_lo:x_hi, 3] = np.clip(a_out[..., 0] * 255, 0, 255).round().astype(np.uint8)


def mark_centre_y(alpha, clear_x):
    ys = np.nonzero((alpha[:, :clear_x] > 0.5).any(axis=1))[0]
    return (ys.min() + ys.max() + 1) / 2.0


def shift_x(arr, dx):
    """Translate an RGBA canvas by dx whole pixels (zero padded; the margins are transparent, nothing wraps)."""
    out = np.zeros_like(arr)
    W = arr.shape[1]
    if dx >= 0:
        out[:, dx:] = arr[:, :W - dx]
    else:
        out[:, :W + dx] = arr[:, -dx:]
    return out


MARGIN = 6   # px of clear canvas above and below ALL ink (alpha > 0, the emblem's faint fringe included) in every lockup; checked on the saved files (file_margins)


def font_evidence(job):
    """Evidence for the font (compare/you-overlay-*.png): weight, size and tracking of YOU in the new face, fitted on the UNSCALED old raster."""
    rgba0 = np.asarray(Image.open(SRC / job["src"]).convert("RGBA")).copy()
    old0 = measure_old(rgba0, job["big"], job["small"])
    w_fit, iou = fit_big_weight(rgba0, job["big"], old0)
    px_fit, tr_fit = you_params(old0, w_fit)
    you = dict(px=px_fit, wght=w_fit, track=tr_fit, cx=(job["big"][0] + job["big"][2] + 1) / 2.0, baseline=old0["baseline"], box=job["big"])
    return iou, you, old0["box"]


def fit_old_to_canvas(job):
    """Load the old lockup and, where its emblem + bar leave less than MARGIN px of clear canvas above or below (lockup, holo, holo-transparent: the old mark runs to the edge,
    its antialiasing fringe touches pixel row 0), shrink the WHOLE old lockup uniformly and centre its ink vertically, so top and bottom margins are equal and >= MARGIN.
    Everything the build measures off the old lettering (cap height, gap, widths, material) is measured on this scaled raster, so all the v4 ratios hold at the new scale.
    Returns (rgba, job with big / small / clear_x mapped onto it, scale)."""
    rgba = np.asarray(Image.open(SRC / job["src"]).convert("RGBA")).copy()
    H, W = rgba.shape[:2]
    cxl = job["clear_x"]
    rows = np.nonzero((rgba[:, :cxl, 3] > 0).any(axis=1))[0]
    r0, r1 = int(rows.min()), int(rows.max())
    if r0 >= MARGIN and H - 1 - r1 >= MARGIN:
        return rgba, job, 1.0
    ink_h = r1 + 1 - r0
    Hn = int(math.floor(H * (H - 2 * MARGIN) / ink_h))
    Wn = int(round(W * Hn / H))
    sx, sy = Wn / W, Hn / H
    f = rgba.astype(np.float32)
    f[..., :3] *= f[..., 3:4] / 255.0                          # premultiplied: no dark fringes while resampling
    chans = [np.asarray(Image.fromarray(f[..., c], "F").resize((Wn, Hn), Image.LANCZOS)) for c in range(4)]
    sm = np.stack(chans, axis=-1)
    sm[..., 3] = np.clip(sm[..., 3], 0, 255)
    sm[..., :3] = np.clip(sm[..., :3] / np.maximum(sm[..., 3:4] / 255.0, 1e-3), 0, 255)
    oy = int(round(H / 2.0 - (r0 + r1 + 1) / 2.0 * sy))
    ox = (W - Wn) // 2
    out = np.zeros_like(rgba)
    ya, xa = max(oy, 0), max(ox, 0)
    yb, xb = min(oy + Hn, H), min(ox + Wn, W)
    out[ya:yb, xa:xb] = np.clip(np.round(sm[ya - oy:yb - oy, xa - ox:xb - ox]), 0, 255).astype(np.uint8)

    def remap(b):
        x0, y0, x1, y1 = b
        X0, Y0 = int(math.floor(x0 * sx + ox)) - 3, int(math.floor(y0 * sy + oy)) - 3
        X1, Y1 = int(math.ceil((x1 + 1) * sx + ox)) + 3, int(math.ceil((y1 + 1) * sy + oy)) + 3
        sub = out[Y0:Y1, X0:X1, 3] > INK_A
        ys, xs = np.nonzero(sub)
        return (int(xs.min()) + X0, int(ys.min()) + Y0, int(xs.max()) + X0, int(ys.max()) + Y0)

    j2 = dict(job, big=remap(job["big"]), small=remap(job["small"]), clear_x=int(round(cxl * sx + ox)))
    return out, j2, sy


def margins_of(arr, thr):
    """Clear pixels between the canvas edge and the ink (alpha > thr) on each side."""
    H, W = arr.shape[:2]
    rows = np.nonzero((arr[..., 3] > thr).any(axis=1))[0]
    cols = np.nonzero((arr[..., 3] > thr).any(axis=0))[0]
    return dict(left=int(cols.min()), right=int(W - 1 - cols.max()), top=int(rows.min()), bottom=int(H - 1 - rows.max()))


def build(job):
    # RULES v4: fixed weights, fixed tracking. (The fitted weight is ONLY the evidence for the font: compare/you-overlay-*.png, measured on the unscaled raster.)
    iou_you, you_ev, old_box_orig = font_evidence(job)
    rgba, job, canvas_scale = fit_old_to_canvas(job)
    H, W = rgba.shape[:2]
    old = measure_old(rgba, job["big"], job["small"])
    a_old = rgba[..., 3].astype(np.float64) / 255.0
    w_big, w_small = W_BIG, W_SMALL

    # mark window (emblem / divider rows): the block must fit inside it
    bx0, by0, bx1, by1 = old["box"]
    cy = mark_centre_y(a_old, job["clear_x"])
    m_rows = np.nonzero((a_old[:, :job["clear_x"]] > 0.5).any(axis=1))[0]
    win_top, win_bot = float(m_rows.min()), float(m_rows.max() + 1)

    _, top_r, bot_r = metric_ratios(w_small)
    cap_r, _, _ = metric_ratios(w_big)
    fb = font_at(250.0, w_big).getbbox(BIG_TXT, anchor="ls")   # ink of the big word per px of size, above / below the baseline (ME is flat: cap, 0; ES «YO»: the round O overshoots both ways)
    bt_r, bb_r = -fb[1] / SS / 250.0, fb[3] / SS / 250.0

    def block_at(scale):
        # BIG WORD: cap height = the ink height of the old YOU word (the sketch: 104 px on main), natural tracking 0.03 em.
        cap_px = old["big_ink_h"] * scale
        big_px = cap_px / cap_r
        track_big = TRACK_BIG * big_px
        me_w = ink_width(BIG_TXT, big_px, w_big, track_big)
        # SMALL LINE: wght 400, tracking 0.08 em, font size solved so that its ink width = the big word's ink width.
        small_px, track_small = fit_small_to_big(me_w, old["small_h"] * 0.8 * scale, w_small, len(SMALL_TXT) - 1)
        small_asc, small_desc = top_r * small_px, bot_r * small_px
        gap = old["gap"] * scale
        return dict(cap_px=cap_px, big_px=big_px, track_big=track_big, me_w=me_w, small_px=small_px, track_small=track_small,
                    small_asc=small_asc, small_h=small_asc + small_desc, gap=gap, total_h=small_asc + small_desc + gap + (bt_r + bb_r) * big_px)

    # Every length of the block (letters, gap) scales together, so the block height is linear in `scale`. On three canvases the block at the old sizes fits the mark;
    # on the 198 px «lockup» canvas it is taller than the emblem, and then the whole block (sizes, gap) is scaled down uniformly until it fits exactly: all the
    # ratios of the rules (tracking, width of «original» = width of ME, gap / cap height) stay as they are.
    blk = block_at(1.0)
    scale = 1.0
    # A big word with round overshoot (ES «YO») gets 1 px of air against the mark's rows: the antialiased fringe of the O must not reach the canvas edge (rule 5).
    room = (win_bot - win_top) - (1.0 if bb_r > 0.002 else 0.0)
    if blk["total_h"] > room:
        scale = room / blk["total_h"]
        blk = block_at(scale)
        blk = block_at(scale * room / blk["total_h"])   # one correction step: ink_width rounding
    cap_px, big_px, track_big, me_w = blk["cap_px"], blk["big_px"], blk["track_big"], blk["me_w"]
    small_px, track_small, small_asc, small_h, gap = blk["small_px"], blk["track_small"], blk["small_asc"], blk["small_h"], blk["gap"]

    # vertical: the block (top of «original» to baseline of the big word) centred on the mark (emblem / divider); gap = the old gap, ink to ink
    total_h = blk["total_h"]
    top = cy - total_h / 2.0
    if ORDER == "small_top":                                    # EN: «original» above, ME below
        small_base = top + small_asc
        big_base = top + small_h + gap + bt_r * big_px
    else:                                                       # ES: YO above, «original» below (the old YOU / be original. order: baseline of the big word to the top of the small line = the old gap)
        big_base = top + bt_r * big_px
        small_base = big_base + bb_r * big_px + gap + small_asc

    # horizontal: the left edge of the big word is the old YOU's left edge (same distance from the mark); «original» is centred over it
    cx = job["big"][0] + me_w / 2.0
    # The left ink edge of the big word must land on the old YOU's left edge to the pixel (pixels above alpha 0.5): a diagonal first letter (ES «Y») can come out 1 px
    # right of the centred position, so nudge cx by sub-pixel steps until it does.
    for _ in range(6):
        m0, xo0, _y = typeset(BIG_TXT, big_px, w_big, track_big, cx, big_base)
        lx = int(np.nonzero((m0 > 0.5).any(axis=0))[0].min()) + xo0
        if lx == job["big"][0]:
            break
        cx += (job["big"][0] - lx) * 0.25
    mark_right_old = int(np.nonzero((a_old[:, :job["big"][0]] > 0.5).any(axis=0))[0].max()) + 1

    out = rgba.copy()
    out[:, job["clear_x"]:, :] = 0

    mat_big = Material(rgba, job["big"])
    mat_small = Material(rgba, job["small"])
    lines = {}
    for key, txt, px, wg, tr, base in (("small", SMALL_TXT, small_px, w_small, track_small, small_base), ("big", BIG_TXT, big_px, w_big, track_big, big_base)):
        mask, xo, yo = typeset(txt, px, wg, tr, cx, base)
        ys, xs = np.nonzero(mask > 0.5)
        lines[key] = (mask, xo, yo, (xs.min() + xo, ys.min() + yo, xs.max() + xo, ys.max() + yo))
    nb = (min(l[3][0] for l in lines.values()), min(l[3][1] for l in lines.values()), max(l[3][2] for l in lines.values()), max(l[3][3] for l in lines.values()))

    placed = {}
    for key, mat, own_bb in (("small", mat_small, job["small"]), ("big", mat_big, job["big"])):
        mask, xo, yo, (nx0, ny0, nx1, ny1) = lines[key]
        hh, ww = mask.shape
        yy, xx = np.mgrid[0:hh, 0:ww]
        gx, gy = xx + xo, yy + yo
        if job["mode"] == "block":
            # ONE field: the field of the old YOU is stretched over the new block's box (both lines), so the gradient runs across both lines as one field
            # (the old «be original.» region is not used: its thin strokes carry too little colour to define a field)
            ox0, oy0, ox1, oy1 = job["big"]
            u = (gx - nb[0]) / max(nb[2] - nb[0], 1)
            v = (gy - nb[1]) / max(nb[3] - nb[1], 1)
            fx = np.clip(np.round(ox0 + u * (ox1 - ox0) - mat_big.off[0]).astype(int), 0, mat_big.field.shape[1] - 1)
            fy = np.clip(np.round(oy0 + v * (oy1 - oy0) - mat_big.off[1]).astype(int), 0, mat_big.field.shape[0] - 1)
            base_rgb = mat_big.field_wide[fy, fx]
        else:
            # "you": both lines take the field of the old YOU, each mapped over its own ink box. "lines": each line takes the field of its own old line.
            fmat, (ox0, oy0, ox1, oy1) = (mat_big, job["big"]) if job["mode"] == "you" else (mat, own_bb)
            u = (gx - nx0) / max(nx1 - nx0, 1)
            v = (gy - ny0) / max(ny1 - ny0, 1)
            fx = np.clip(np.round(ox0 + u * (ox1 - ox0) - fmat.off[0]).astype(int), 0, fmat.field.shape[1] - 1)
            fy = np.clip(np.round(oy0 + v * (oy1 - oy0) - fmat.off[1]).astype(int), 0, fmat.field.shape[0] - 1)
            base_rgb = fmat.field[fy, fx]
        col = np.clip(base_rgb + mat.bevel(mask), 0, 255)
        paste_line(out, mask, xo, yo, col)
        placed[key] = (nx0, ny0, nx1, ny1)

    # re-centre the WHOLE lockup (mark + text) on its canvas, by whole pixels
    cols = np.nonzero((out[..., 3] > INK_A).any(axis=0))[0]
    ink_l, ink_r = int(cols.min()), int(cols.max())
    dx = int(round(W / 2.0 - (ink_l + ink_r + 1) / 2.0))
    out = shift_x(out, dx)
    rows = np.nonzero((out[..., 3] > INK_A).any(axis=1))[0]
    cols = np.nonzero((out[..., 3] > INK_A).any(axis=0))[0]
    margins = dict(left=int(cols.min()), right=int(W - 1 - cols.max()), top=int(rows.min()), bottom=int(H - 1 - rows.max()))

    new_top, new_bot = min(placed["small"][1], placed["big"][1]), max(placed["small"][3], placed["big"][3]) + 1
    info = dict(
        w_me=w_big, w_orig=w_small, me_px=big_px, orig_px=small_px, track_me=track_big, track_orig=track_small,
        old_box=old["box"], shift=dx, margins=margins, mark_cy=cy, win=(win_top, win_bot), block=(new_top, new_bot),
        block_fits=bool(new_top >= win_top - 0.5 and new_bot <= win_bot + 0.5), block_cy=(new_top + new_bot) / 2.0,
        mark_to_text_old=float(job["big"][0] - mark_right_old), mark_to_text_new=float(placed["big"][0] - mark_right_old),
        scale=scale, block_cx=cx, me_cx=(placed["big"][0] + placed["big"][2] + 1) / 2.0, orig_cx=(placed["small"][0] + placed["small"][2] + 1) / 2.0,
        gap_old=old["gap"], gap_new=(placed["big"][1] - (placed["small"][3] + 1)) if ORDER == "small_top" else (placed["small"][1] - (placed["big"][3] + 1)), cap_h=old["cap_h"], old_big_ink_h=old["big_ink_h"],
        me_h=placed["big"][3] + 1 - placed["big"][1], orig_h=placed["small"][3] + 1 - placed["small"][1], old_small_h=old["small_h"],
        you_iou=iou_you, you=you_ev, old_box_orig=old_box_orig, canvas_scale=canvas_scale, margins_any=margins_of(out, 0),
        me_w=placed["big"][2] - placed["big"][0] + 1, orig_w=placed["small"][2] - placed["small"][0] + 1, old_big_w=old["big_w"], old_small_w=old["small_w"],
    )
    return out, info


def ink_ratios(txt, wght):
    """Ink extent of txt per px of font size: (above the baseline, below the baseline)."""
    b = font_at(250.0, wght).getbbox(txt, anchor="ls")
    return -b[1] / SS / 250.0, b[3] / SS / 250.0


def build_line(job):
    """EN «as I am» (Sasha, 2026-12-09 18:08 CST; it replaces the three stacked lines): ONE line, no stacking. «as» and «am» are lowercase, Inter 400, tracking 0.08 em, one size for both
    (the size of the old «be original.» letters, taken from its round «o»). «I» is the emphasis word, Inter 425, tracking 0.03 em, cap height = the ink height of the old YOU
    (rule 1), the role «Я» has in the RU logo (RU: the big word at the old YOU's height, small word at the old «be original.» size). «I» stands on the baseline; «as» and «am» are centred on the middle of «I»'s cap height (their ink middle at its middle), not on the baseline.
    Vertical: the line (top of «I» to the baseline) is centred on the emblem and fits the height of the mark. Horizontal: «as» starts where the old YOU's left edge was (bar to text
    distance as before), the words are separated by WORD_GAP em of the small size (ink to ink); then the whole lockup is re-centred on its canvas (nothing touches the edge).
    ONE colour field (the old YOU's) over the whole line."""
    iou_you, you_ev, old_box_orig = font_evidence(job)   # evidence for the font only (compare/you-overlay-*.png), on the unscaled raster
    rgba, job, canvas_scale = fit_old_to_canvas(job)
    H, W = rgba.shape[:2]
    old = measure_old(rgba, job["big"], job["small"])
    a_old = rgba[..., 3].astype(np.float64) / 255.0
    w_big, w_small = W_BIG, W_SMALL

    cy = mark_centre_y(a_old, job["clear_x"])
    m_rows = np.nonzero((a_old[:, :job["clear_x"]] > 0.5).any(axis=1))[0]
    win_top, win_bot = float(m_rows.min()), float(m_rows.max() + 1)
    room = (win_bot - win_top) - 2.0   # 1 px of air at top and bottom: the round «a», «s», «m» overshoot the baseline, and their antialiased fringe must not reach the mark's rows

    ow_r, oh_r = o_ratios(w_small)
    small_px = 0.5 * (old["o_w"] / ow_r + old["o_h"] / oh_r)
    track_small = TRACK_SMALL * small_px
    cap_r, _, _ = metric_ratios(w_big)
    i_target = old["big_ink_h"]                                  # rule 1: cap height = the ink height of the old YOU
    i_h = min(i_target, room)
    big_px = i_h / cap_r
    t_s, b_s = ink_ratios("asm", w_small)                        # the small words: ink above / below the baseline per px (round letters overshoot a little)

    base = cy + i_h / 2.0                                        # baseline: the cap-height «I» is centred on the emblem
    word_gap = WORD_GAP * small_px
    spec = [("as", THREE[0], small_px, w_small, track_small), ("I", THREE[1], big_px, w_big, TRACK_BIG * big_px), ("am", THREE[2], small_px, w_small, track_small)]

    def ink_cols(m, xo):
        xs = np.nonzero((m > 0.5).any(axis=0))[0]
        return int(xs.min()) + xo, int(xs.max()) + xo

    # place the words left to right: the left ink pixel of «as» = the old YOU's left ink pixel, then each next word's left ink pixel = the previous right ink pixel + 1 + word_gap
    left_target = float(job["big"][0])
    placed_cx, lines = {}, {}
    for key, txt, px, wg, tr in spec:
        w = ink_width(txt, px, wg, tr)
        cx = left_target + w / 2.0
        # the small words are centred on the middle of «I»'s cap height (Sasha, 2026-12-09 18:17 CST): their optical middle (the middle of their ink, they have no ascenders or
        # descenders: the x-height band) sits at the middle of «I», so their baseline is lower than «I»'s by (ink middle above the small baseline) - (half the cap height)
        wbase = base if key == "I" else base - i_h / 2.0 + 0.5 * (t_s - b_s) * small_px
        for _ in range(8):
            m0, xo0, _y = typeset(txt, px, wg, tr, cx, wbase)
            lx = ink_cols(m0, xo0)[0]
            if lx == int(round(left_target)):
                break
            cx += (int(round(left_target)) - lx) * 0.5
        mask, xo, yo = typeset(txt, px, wg, tr, cx, wbase)
        ys, xs = np.nonzero(mask > 0.5)
        bb = (int(xs.min()) + xo, int(ys.min()) + yo, int(xs.max()) + xo, int(ys.max()) + yo)
        lines[key] = (mask, xo, yo, bb)
        left_target = bb[2] + 1 + word_gap
        if key == "I":   # the space right of «I» is exactly the space left of «I» (ink to ink, whole pixels)
            left_target = bb[2] + 1 + (bb[0] - lines["as"][3][2] - 1)
    nb = (lines["as"][3][0], min(l[3][1] for l in lines.values()), lines["am"][3][2], max(l[3][3] for l in lines.values()))
    mark_right_old = int(np.nonzero((a_old[:, :job["big"][0]] > 0.5).any(axis=0))[0].max()) + 1

    out = rgba.copy()
    out[:, job["clear_x"]:, :] = 0
    mat_big, mat_small = Material(rgba, job["big"]), Material(rgba, job["small"])
    placed = {}
    for key in ("as", "I", "am"):
        mask, xo, yo, (nx0, ny0, nx1, ny1) = lines[key]
        mat = mat_big if key == "I" else mat_small
        hh, ww = mask.shape
        yy, xx = np.mgrid[0:hh, 0:ww]
        gx, gy = xx + xo, yy + yo
        ox0, oy0, ox1, oy1 = job["big"]
        # ONE field over the whole line: the old YOU's field is stretched over the line's box (x: «as» left to «am» right, y: top of «I» to the lowest ink)
        u = (gx - nb[0]) / max(nb[2] - nb[0], 1)
        v = (gy - nb[1]) / max(nb[3] - nb[1], 1)
        fx = np.clip(np.round(ox0 + u * (ox1 - ox0) - mat_big.off[0]).astype(int), 0, mat_big.field.shape[1] - 1)
        fy = np.clip(np.round(oy0 + v * (oy1 - oy0) - mat_big.off[1]).astype(int), 0, mat_big.field.shape[0] - 1)
        base_rgb = (mat_big.field_wide if job["mode"] == "block" else mat_big.field)[fy, fx]
        paste_line(out, mask, xo, yo, np.clip(base_rgb + mat.bevel(mask), 0, 255))
        placed[key] = (nx0, ny0, nx1, ny1)

    cols = np.nonzero((out[..., 3] > INK_A).any(axis=0))[0]
    dx = int(round(W / 2.0 - (int(cols.min()) + int(cols.max()) + 1) / 2.0))
    out = shift_x(out, dx)
    rows = np.nonzero((out[..., 3] > INK_A).any(axis=1))[0]
    cols = np.nonzero((out[..., 3] > INK_A).any(axis=0))[0]
    margins = dict(left=int(cols.min()), right=int(W - 1 - cols.max()), top=int(rows.min()), bottom=int(H - 1 - rows.max()))
    new_top, new_bot = min(v[1] for v in placed.values()), max(v[3] for v in placed.values()) + 1
    base_lines = {k: placed[k][3] + 1 for k in placed}           # lowest ink row + 1 (round letters overshoot the baseline by up to ~1 px)
    old_w = job["big"][2] - job["big"][0] + 1
    info = dict(
        w_me=w_big, w_orig=w_small, me_px=big_px, orig_px=small_px, track_me=TRACK_BIG * big_px, track_orig=track_small,
        old_box=old["box"], shift=dx, margins=margins, mark_cy=cy, win=(win_top, win_bot), block=(new_top, new_bot),
        block_fits=bool(new_top >= win_top - 0.5 and new_bot <= win_bot + 0.5), block_cy=(new_top + new_bot) / 2.0, base=base, base_lines=base_lines,
        mark_to_text_old=float(job["big"][0] - mark_right_old), mark_to_text_new=float(placed["as"][0] - mark_right_old),
        scale=i_h / i_target, gap_old=old["gap"], cap_h=old["cap_h"], old_big_ink_h=old["big_ink_h"],
        me_h=placed["I"][3] + 1 - placed["I"][1], orig_h=placed["as"][3] + 1 - placed["as"][1], old_small_h=old["small_h"],
        you_iou=iou_you, you=you_ev, old_box_orig=old_box_orig, canvas_scale=canvas_scale, margins_any=margins_of(out, 0),
        me_w=placed["I"][2] - placed["I"][0] + 1, orig_w=placed["as"][2] - placed["as"][0] + 1, am_w=placed["am"][2] - placed["am"][0] + 1,
        word_gap_px=[placed["I"][0] - placed["as"][2] - 1, placed["am"][0] - placed["I"][2] - 1], line_w=nb[2] - nb[0] + 1, old_big_w=old_w, old_small_w=old["small_w"],
        small_mid_row=0.5 * (min(placed["as"][1], placed["am"][1]) + max(placed["as"][3], placed["am"][3]) + 1), big_mid_row=0.5 * (placed["I"][1] + placed["I"][3] + 1),
        i_target=i_target, old_o=(old["o_w"], old["o_h"]), field_mode="block", block_cx=(nb[0] + nb[2] + 1) / 2.0,
    )
    return out, info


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
    x0, y0, x1, y1 = box
    d.rectangle([x0 - 1, y0 - 1, x1 + 1, y1 + 1], outline=(255, 0, 140, 255), width=1)  # the old text block box
    im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)
    title = Image.new("RGBA", (im.width, 28), (200, 200, 200, 255))
    ImageDraw.Draw(title).text((6, 5), label, font=ImageFont.truetype(FONT, 16), fill=(0, 0, 0, 255))
    out = Image.new("RGBA", (im.width, im.height + 28), (200, 200, 200, 255))
    out.paste(title, (0, 0))
    out.paste(im, (0, 28))
    return out


def compare_sheets(results, outdir, lang="en"):
    """One before/after PNG per lockup (magenta frame = the old text block box; on the AFTER side it is shifted by the re-centring) and one sheet with all four."""
    outdir.mkdir(parents=True, exist_ok=True)
    rows = []
    for name, (new_arr, job, info) in results.items():
        old_arr = np.asarray(Image.open(SRC / job["src"]).convert("RGBA"))
        scale = max(1.0, 760.0 / old_arr.shape[1])
        for bg in ((255, 255, 255), (20, 20, 28)):
            tag = ("-on-white" if bg[0] == 255 else "-on-dark")
            sfx = "" if lang == "en" else f"-{lang}"
            a = panel(old_arr, bg, info["old_box_orig"], scale, f"{name}{tag} · BEFORE «YOU / be original.»")
            ob = info["old_box"]
            sb = (ob[0] + info["shift"], ob[1], ob[2] + info["shift"], ob[3])   # the new lockup is re-centred on its canvas: the old frame moves with it
            b = panel(new_arr, bg, sb, scale, f"{name}{tag} · AFTER «{' / '.join((" ".join(THREE),) if ORDER == 'one_line' else (SMALL_TXT, BIG_TXT) if ORDER == 'small_top' else (BIG_TXT, SMALL_TXT))}»")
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
    """Proof that the font is the old font: «YOU» typeset in the same face with the weight and tracking FITTED to the old YOU (ME itself uses the v4 rule values, wght 425 and 0.03 em). Red = old only,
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
    global SMALL_TXT, BIG_TXT, ORDER
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=sorted(TAGLINES), default="en", help="tagline language (default en); es and ru are written to --preview / --compare only")
    ap.add_argument("--preview", type=Path, help="write previews only (assets untouched)")
    ap.add_argument("--compare", type=Path, help="also write the before/after PNGs here")
    args = ap.parse_args()
    SMALL_TXT, BIG_TXT = TAGLINES[args.lang]
    if args.lang == "ru":
        assert SMALL_TXT == SMALL_TXT.lower() == "вот", "RU small word is lowercase «вот» (Sasha)"
    ORDER = ORDERS[args.lang]
    es_only = args.lang != "en"   # only the English lockups are the shipped assets; other languages are pictures for review (no image of them is wired in the app)
    if es_only and not (args.preview or args.compare):
        ap.error("--lang es / ru write review pictures only: pass --compare DIR or --preview DIR")
    results = {}
    metrics = {}
    for name, job in JOBS.items():
        arr, info = (build_line if ORDER == "one_line" else build)(job)
        results[name] = (arr, job, info)
        print(name, {k: (round(v, 2) if isinstance(v, float) else v) for k, v in info.items()})
        if ORDER == "one_line":
            metrics[name] = dict(
                small=THREE[0], big=THREE[1], small2=THREE[2], order=ORDER, small_w=int(info["orig_w"]), small2_w=int(info["am_w"]), big_w=int(info["me_w"]), line_w=int(info["line_w"]), old_big_w=int(info["old_big_w"]),
                small_px=round(info["orig_px"], 2), small_tracking_em=round(info["track_orig"] / info["orig_px"], 4), big_px=round(info["me_px"], 2), big_tracking_em=round(info["track_me"] / info["me_px"], 4),
                big_h_px=int(info["me_h"]), big_target_h_px=int(info["i_target"]), big_wght=info["w_me"], small_wght=info["w_orig"], word_gap_px=info["word_gap_px"], word_gap_em=WORD_GAP,
                baseline=round(info["base"], 2), ink_bottom_rows=info["base_lines"], small_mid_row=round(info["small_mid_row"], 2), big_mid_row=round(info["big_mid_row"], 2),
                mark_to_text_px=round(info["mark_to_text_new"], 1), mark_to_text_old_px=round(info["mark_to_text_old"], 1),
                block_fits_mark=info["block_fits"], block_rows=[round(float(v), 1) for v in info["block"]], mark_rows=[round(float(v), 1) for v in info["win"]],
                block_cy=round(info["block_cy"], 1), mark_cy=round(info["mark_cy"], 1), margins=info["margins"], margins_any=info["margins_any"], canvas_scale=round(info["canvas_scale"], 4), shift_px=info["shift"], field=info["field_mode"],
                block_cx=round(info["block_cx"], 2),
            )
        else:
          metrics[name] = dict(
            small=SMALL_TXT, big=BIG_TXT, order=ORDER, small_w=int(info["orig_w"]), big_w=int(info["me_w"]),
            small_px=round(info["orig_px"], 2), small_tracking_em=round(info["track_orig"] / info["orig_px"], 4),
            big_px=round(info["me_px"], 2), big_tracking_em=round(info["track_me"] / info["me_px"], 4),
            big_wght=info["w_me"], small_wght=info["w_orig"], gap_px=int(info["gap_new"]), gap_old_px=int(info["gap_old"]),
            mark_to_text_px=round(info["mark_to_text_new"], 1), mark_to_text_old_px=round(info["mark_to_text_old"], 1),
            block_fits_mark=info["block_fits"], block_rows=[round(float(v), 1) for v in info["block"]], mark_rows=[round(float(v), 1) for v in info["win"]],
            margins=info["margins"], margins_any=info["margins_any"], canvas_scale=round(info["canvas_scale"], 4), small_ink_h_px=int(info["orig_h"]), small_px_for_h=round(info["orig_px"], 2), shift_px=info["shift"], block_scale=round(info["scale"], 4),
            small_cx=round(float(info["orig_cx"]), 2), big_cx=round(float(info["me_cx"]), 2), block_cx=round(info["block_cx"], 2),
        )
        if args.preview:
            args.preview.mkdir(parents=True, exist_ok=True)
            on_bg(arr, job["bg"]).save(args.preview / f"{name}.png")
        elif not es_only:
            save(arr, ROOT / job["dst"], job["webp"])
            metrics[name]["file_margins"] = margins_of(np.asarray(Image.open(ROOT / job["dst"]).convert("RGBA")), 0)
        elif args.compare:
            # ES / RU lockup files, ready for when the app serves that language: same names and formats as the EN assets, with -es / -ru, kept next to the review pictures (not wired in the app)
            es_dir = args.compare / args.lang
            es_dir.mkdir(parents=True, exist_ok=True)
            dst = Path(job["dst"])
            save(arr, es_dir / f"{dst.stem}-{args.lang}{dst.suffix}", job["webp"])
            metrics[name]["file_margins"] = margins_of(np.asarray(Image.open(es_dir / f"{dst.stem}-{args.lang}{dst.suffix}").convert("RGBA")), 0)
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
