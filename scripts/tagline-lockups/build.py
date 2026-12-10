"""Rebuilds the four tagline lockups and the share image for the ONE-WORD tagline (issue #678; Sasha, 2026-12-09 18:38 CST: EN «I», ES «YO», RU «Я»; no small words, no
article, no second line). EN is built and shipped; ES and RU lockup files go to src/assets/lockups/<lang>/ (served by language, src/lib/taglineLockups.ts) and their review pictures to --compare.

Why this script exists: the repo held the lockups only as finished rasters (no master, no font file). So the emblem (and the bar) are KEPT from the previous rasters, stored
unchanged in src/ (you-be-original-*.webp/png, opengraph-image-v4.png), and only the text is replaced. RULES (they supersede every earlier layout: «original / ME», «as / I / am»,
«as I am», «вот / Я»):
  1. THE WORD: Inter (the identified font of the old YOU, identify_font.py), wght 425, opsz 32, tracking 0.03 em, kerning off. Cap height = the old YOU word's ink height
     (104 px on main), reduced only as far as the ink must fit the height of the mark (emblem / bar) with 1 px of air. The same size rule in every language.
  2. VERTICAL: the ink of the word is centred on the emblem.
  3. HORIZONTAL: the left ink edge of the word is where the old YOU's left edge was (bar to text distance as before); then the WHOLE lockup (emblem + bar + word) is re-centred on its
     canvas by whole pixels: nothing touches or clips the canvas edge (fit_old_to_canvas keeps >= MARGIN clear px above and below ALL ink).
  4. MATERIAL: ONE gradient, the colour field plus bevel profile of the old YOU, mapped over the ink box of the word. Gold lockups: the field itself; holographic lockups
     (holo, holo-transparent): its smoothed version (field_wide), as before.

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

# The tagline per language: ONE word (Sasha, 2026-12-09 18:38 CST).
TAGLINES = {"en": "I", "es": "YO", "ru": "Я"}
LANG = "en"
BIG_TXT = TAGLINES[LANG]
W_BIG = 425.0                     # Inter weight of the word (optical size OPSZ = 32)
TRACK_BIG = 0.03                  # natural letter-spacing of the word, em
OLD_SMALL_TXT, OLD_BIG_TXT = "be original.", "YOU"

# name -> source, target, clear-from-x, old big bbox, old small bbox, colour mode, save kind.
# bbox = (x0, y0, x1, y1), inclusive, measured on the old files at alpha > 40.
JOBS = {
    "main": dict(src="you-be-original-main-lockup.webp", dst="src/assets/you-be-original-main-lockup.webp", clear_x=400,
                 big=(405, 234, 692, 337), small=(442, 361, 657, 402), mode="you", webp="lossless", bg=(255, 255, 255)),
    "lockup": dict(src="you-be-original-lockup.webp", dst="src/assets/you-be-original-lockup.webp", clear_x=200,
                   big=(224, 12, 638, 137), small=(258, 151, 628, 197), mode="you", webp="lossless", bg=(255, 255, 255)),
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
    """Cap height of the face (flat letters, «E») per px of font size at weight `wght`."""
    ref = 250.0  # reference size in px (font_at renders it at ref * SS)
    f = font_at(ref, wght)
    cap = -f.getbbox("E", anchor="ls")[1] / SS / ref
    return cap, 0.0, 0.0


def ink_width(txt, px, wght, track_px):
    """Ink width (px, sub-pixel at both edges) of txt, edge to edge."""
    m, _, _ = typeset(txt, px, wght, track_px, 300.0, 100.0)
    col = m.max(axis=0)
    xs = np.nonzero(col > 0.5)[0]
    lo, hi = xs.min(), xs.max()
    left = col[lo - 1] if lo > 0 else 0.0
    right = col[hi + 1] if hi + 1 < len(col) else 0.0
    return float(hi - lo + 1 + min(left, 0.5) + min(right, 0.5))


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


def ink_ratios(txt, wght):
    """Ink extent of txt per px of font size: (above the baseline, below the baseline)."""
    b = font_at(250.0, wght).getbbox(txt, anchor="ls")
    return -b[1] / SS / 250.0, b[3] / SS / 250.0


def build_word(job):
    """ONE word, nothing else (Sasha, 2026-12-09 18:38 CST: EN «I», ES «YO», RU «Я»; it replaced every earlier tagline, small words included). Inter wght 425, opsz 32, tracking 0.03 em,
    the same font size rule in every language: cap height = the ink height of the old YOU (as before: 104 px on main), reduced only as far as the ink must fit the height of the mark
    (emblem / bar) with 1 px of air. Vertical: the ink of the word is centred on the emblem. Horizontal: the left ink edge of the word is the old YOU's left ink edge (so bar to text
    distance is the old one), then the WHOLE lockup (emblem + bar + word) is re-centred on its canvas by whole pixels. ONE gradient: the colour field of the old YOU is mapped over the
    ink box of the word (gold lockups: the field itself; holographic lockups: its smoothed version, as before). Nothing touches the canvas edge (fit_old_to_canvas)."""
    iou_you, you_ev, old_box_orig = font_evidence(job)   # evidence for the font only (compare/you-overlay-*.png), on the unscaled raster
    rgba, job, canvas_scale = fit_old_to_canvas(job)
    H, W = rgba.shape[:2]
    old = measure_old(rgba, job["big"], job["small"])
    a_old = rgba[..., 3].astype(np.float64) / 255.0
    w_big = W_BIG

    cy = mark_centre_y(a_old, job["clear_x"])
    m_rows = np.nonzero((a_old[:, :job["clear_x"]] > 0.5).any(axis=1))[0]
    win_top, win_bot = float(m_rows.min()), float(m_rows.max() + 1)
    room = (win_bot - win_top) - 2.0   # 1 px of air at the top and the bottom of the mark's rows (the round O of «YO» overshoots the baseline)

    cap_r, _, _ = metric_ratios(w_big)
    bt_r, bb_r = ink_ratios(BIG_TXT, w_big)                    # ink above / below the baseline per px of font size (flat «I», «Я»: cap, 0)
    cap_target = old["big_ink_h"]                              # rule: cap height = the ink height of the old YOU
    big_px = cap_target / cap_r
    scale = 1.0
    if (bt_r + bb_r) * big_px > room:
        scale = room / ((bt_r + bb_r) * big_px)
        big_px *= scale
    track_big = TRACK_BIG * big_px
    ink_h = (bt_r + bb_r) * big_px
    base = cy + (bt_r - bb_r) * big_px / 2.0                   # the ink of the word is centred on the emblem

    # the left ink pixel of the word = the old YOU's left ink pixel (a diagonal first letter, ES «Y», can land a pixel off the centred position: nudge by sub-pixels)
    left = job["big"][0]
    w_ink = ink_width(BIG_TXT, big_px, w_big, track_big)
    cx = left + w_ink / 2.0
    for _ in range(8):
        m0, xo0, _y = typeset(BIG_TXT, big_px, w_big, track_big, cx, base)
        lx = int(np.nonzero((m0 > 0.5).any(axis=0))[0].min()) + xo0
        if lx == left:
            break
        cx += (left - lx) * 0.5
    mask, xo, yo = typeset(BIG_TXT, big_px, w_big, track_big, cx, base)
    ys, xs = np.nonzero(mask > 0.5)
    nx0, ny0, nx1, ny1 = int(xs.min()) + xo, int(ys.min()) + yo, int(xs.max()) + xo, int(ys.max()) + yo
    mark_right_old = int(np.nonzero((a_old[:, :job["big"][0]] > 0.5).any(axis=0))[0].max()) + 1

    out = rgba.copy()
    out[:, job["clear_x"]:, :] = 0
    mat_big = Material(rgba, job["big"])
    hh, ww = mask.shape
    yy, xx = np.mgrid[0:hh, 0:ww]
    gx, gy = xx + xo, yy + yo
    ox0, oy0, ox1, oy1 = job["big"]
    # ONE gradient: the old YOU's field over the ink box of the word
    u = (gx - nx0) / max(nx1 - nx0, 1)
    v = (gy - ny0) / max(ny1 - ny0, 1)
    fx = np.clip(np.round(ox0 + u * (ox1 - ox0) - mat_big.off[0]).astype(int), 0, mat_big.field.shape[1] - 1)
    fy = np.clip(np.round(oy0 + v * (oy1 - oy0) - mat_big.off[1]).astype(int), 0, mat_big.field.shape[0] - 1)
    base_rgb = (mat_big.field_wide if job["mode"] == "block" else mat_big.field)[fy, fx]
    paste_line(out, mask, xo, yo, np.clip(base_rgb + mat_big.bevel(mask), 0, 255))

    # re-centre the WHOLE lockup (mark + word) on its canvas, by whole pixels
    cols = np.nonzero((out[..., 3] > INK_A).any(axis=0))[0]
    dx = int(round(W / 2.0 - (int(cols.min()) + int(cols.max()) + 1) / 2.0))
    out = shift_x(out, dx)
    rows = np.nonzero((out[..., 3] > INK_A).any(axis=1))[0]
    cols = np.nonzero((out[..., 3] > INK_A).any(axis=0))[0]
    margins = dict(left=int(cols.min()), right=int(W - 1 - cols.max()), top=int(rows.min()), bottom=int(H - 1 - rows.max()))
    new_top, new_bot = ny0, ny1 + 1
    info = dict(
        w_big=w_big, big_px=big_px, track_big=track_big, old_box=old["box"], shift=dx, margins=margins, mark_cy=cy, win=(win_top, win_bot), block=(new_top, new_bot),
        block_fits=bool(new_top >= win_top - 0.5 and new_bot <= win_bot + 0.5), block_cy=(new_top + new_bot) / 2.0, base=base,
        mark_to_text_old=float(job["big"][0] - mark_right_old), mark_to_text_new=float(nx0 - mark_right_old), scale=scale,
        cap_h=old["cap_h"], old_big_ink_h=old["big_ink_h"], big_h=new_bot - new_top, cap_target=cap_target, big_w=nx1 - nx0 + 1, old_big_w=job["big"][2] - job["big"][0] + 1,
        you_iou=iou_you, you=you_ev, old_box_orig=old_box_orig, canvas_scale=canvas_scale, margins_any=margins_of(out, 0), word_cx=(nx0 + nx1 + 1) / 2.0 + dx,
        field_mode=("block" if job["mode"] == "block" else "you"),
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
            b = panel(new_arr, bg, sb, scale, f"{name}{tag} · AFTER «{BIG_TXT}»")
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
    global BIG_TXT
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=sorted(TAGLINES), default="en", help="tagline language (default en); es and ru write src/assets/lockups/<lang>/ (needs --compare DIR or --preview DIR; with --preview nothing is written to the assets)")
    ap.add_argument("--preview", type=Path, help="write previews only (assets untouched)")
    ap.add_argument("--compare", type=Path, help="also write the before/after PNGs here")
    args = ap.parse_args()
    BIG_TXT = TAGLINES[args.lang]
    es_only = args.lang != "en"   # only the English lockups are the shipped assets; other languages go to src/assets/lockups/<lang>/ and are chosen by language in the app (src/lib/taglineLockups.ts)
    if es_only and not (args.preview or args.compare):
        ap.error("--lang es / ru write src/assets/lockups/<lang>/ plus review pictures: pass --compare DIR (or --preview DIR for pictures only)")
    results = {}
    metrics = {}
    for name, job in JOBS.items():
        arr, info = build_word(job)
        results[name] = (arr, job, info)
        print(name, {k: (round(v, 2) if isinstance(v, float) else v) for k, v in info.items()})
        metrics[name] = dict(
            word=BIG_TXT, order="single", big_w=int(info["big_w"]), old_big_w=int(info["old_big_w"]), big_h_px=int(info["big_h"]), big_target_h_px=int(round(info["cap_target"])),
            big_px=round(info["big_px"], 2), big_tracking_em=round(info["track_big"] / info["big_px"], 4), big_wght=info["w_big"], size_scale=round(info["scale"], 4),
            mark_to_text_px=round(info["mark_to_text_new"], 1), mark_to_text_old_px=round(info["mark_to_text_old"], 1),
            block_fits_mark=info["block_fits"], block_rows=[round(float(v), 1) for v in info["block"]], mark_rows=[round(float(v), 1) for v in info["win"]],
            block_cy=round(info["block_cy"], 1), mark_cy=round(info["mark_cy"], 1), margins=info["margins"], margins_any=info["margins_any"],
            canvas_scale=round(info["canvas_scale"], 4), shift_px=info["shift"], field=info["field_mode"], word_cx=round(float(info["word_cx"]), 1),
        )
        if args.preview:
            args.preview.mkdir(parents=True, exist_ok=True)
            on_bg(arr, job["bg"]).save(args.preview / f"{name}.png")
        elif not es_only:
            save(arr, ROOT / job["dst"], job["webp"])
            metrics[name]["file_margins"] = margins_of(np.asarray(Image.open(ROOT / job["dst"]).convert("RGBA")), 0)
        elif args.compare:
            # ES / RU lockup files, served by language through src/lib/taglineLockups.ts: same names and formats as the EN assets, with -es / -ru, in src/assets/lockups/<lang>/
            es_dir = ROOT / "src/assets/lockups" / args.lang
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
