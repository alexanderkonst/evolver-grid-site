"""Rebuilds the four tagline lockups and the share image for the tagline «the original / ME» (issue #678).

Why this script exists: the repo held the lockups only as finished rasters (no master, no font file). So the emblem (and the bar) are KEPT
pixel for pixel from the previous rasters, stored unchanged in src/ (you-be-original-*.webp/png, opengraph-image-v4.png), and only the text
block is replaced:
  1. the old text columns are cleared (alpha 0);
  2. the new text («the original» small on top, «ME» large below) is typeset with Liberation Sans Regular (SIL OFL, src/fonts/), the closest
     available face to the old lettering; the old letters were not a font file that is in the repo;
  3. the colour is taken from the OLD letters: a smooth colour field is read off the old big line and the old small line (normalised
     convolution over the old glyph pixels), then laid over the new glyphs by normalised position. Gold stays gold, holographic stays holographic.
The text block keeps the old box (left, right, top, bottom), the old gap between lines and the old tracking (as a fraction of the font size);
the large line is now ME, as Sasha decided (issue #678, Q3: «the big line is ME», no period).

Usage: python3 scripts/tagline-lockups/build.py [out-dir-for-previews]   (needs numpy and Pillow with WebP)
Writes (same names, formats and sizes as before):
  src/assets/you-be-original-main-lockup.webp       856x641  WebP alpha lossless
  src/assets/you-be-original-lockup.webp            640x198  WebP alpha lossless
  src/assets/you-be-original-holo.webp              640x229  WebP alpha q95
  src/assets/you-be-original-holo-transparent.png   859x308  PNG RGBA
  public/opengraph-image-v5.png                     1200x630 PNG RGB (main lockup canvas x974/856 centred on white, as v4 was)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SRC = HERE / "src"
FONT = str(SRC / "fonts" / "LiberationSans-Regular.ttf")
SS = 4  # supersampling for the glyph mask

SMALL_TXT, BIG_TXT = "the original", "ME"

# name -> (source, target, clear-from-x, old big bbox, old small bbox, colour-field sigma (x, y), save kwargs)
# bbox = (x0, y0, x1, y1), inclusive, measured on the old files at alpha > 40.
JOBS = {
    "main": dict(src="you-be-original-main-lockup.webp", dst="src/assets/you-be-original-main-lockup.webp", clear_x=400,
                 big=(405, 234, 692, 337), small=(442, 361, 657, 402), sigma=(30, 1.5), webp="lossless"),
    "lockup": dict(src="you-be-original-lockup.webp", dst="src/assets/you-be-original-lockup.webp", clear_x=200,
                   big=(224, 12, 638, 137), small=(258, 151, 628, 197), sigma=(30, 1.5), webp="lossless"),
    "holo": dict(src="you-be-original-holo.webp", dst="src/assets/you-be-original-holo.webp", clear_x=240,
                 big=(267, 10, 635, 140), small=(308, 166, 604, 224), sigma=(14, 12), webp="lossy"),
    "holo-transparent": dict(src="you-be-original-holo-transparent.png", dst="src/assets/you-be-original-holo-transparent.png", clear_x=320,
                             big=(359, 14, 852, 189), small=(414, 224, 811, 301), sigma=(18, 16), webp=False),
}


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
    # where the support is still too thin, widen the blur
    wide = blur(sub[..., :3] * a[..., None], sigma[0] * 4, sigma[1] * 4) / np.maximum(blur(a, sigma[0] * 4, sigma[1] * 4)[..., None], 1e-6)
    field = np.where(den < 1e-3, wide, field)
    return field, (ox, oy)


def font_at(px):
    return ImageFont.truetype(FONT, int(round(px * SS)))


def natural_width(txt, px):
    f = font_at(px)
    return f.getlength(txt) / SS


def typeset(txt, px, track_px, cx, baseline):
    """Alpha mask (float 0..1, full canvas coordinates handled by caller) of txt, centred on cx, baseline at y=baseline. Returns (mask, x_off, y_off)."""
    f = font_at(px)
    advs = [f.getlength(c) / SS for c in txt]
    # kerning-aware: use pair lengths
    total = f.getlength(txt) / SS + track_px * (len(txt) - 1)
    asc, desc = f.getmetrics()
    W = int(total + px * 0.6) + 8
    H = int((asc + desc) / SS + px * 0.4) + 8
    im = Image.new("L", (W * SS, H * SS), 0)
    d = ImageDraw.Draw(im)
    x = 4 * SS + px * 0.3 * SS
    base_y = int((asc / SS + px * 0.2 + 4) * SS)
    for i, c in enumerate(txt):
        d.text((x, base_y), c, font=f, fill=255, anchor="ls")
        # advance with kerning to the next char
        nxt = txt[i + 1] if i + 1 < len(txt) else ""
        adv = (f.getlength(c + nxt) - f.getlength(nxt)) if nxt else f.getlength(c)
        x += adv + track_px * SS
    a = np.asarray(im.resize((W, H), Image.LANCZOS)).astype(np.float64) / 255.0
    ys, xs = np.nonzero(a > 0.02)
    ink_x0, ink_x1 = xs.min(), xs.max() + 1
    # place so that the ink is centred on cx
    x_off = int(round(cx - (ink_x0 + ink_x1) / 2.0))
    y_off = int(round(baseline - (base_y / SS)))
    return a, x_off, y_off, (ink_x0 + x_off, ink_x1 + x_off)


def ink_bbox(mask, x_off, y_off):
    ys, xs = np.nonzero(mask > 0.5)
    return xs.min() + x_off, ys.min() + y_off, xs.max() + x_off, ys.max() + y_off


def build(job):
    rgba = np.asarray(Image.open(SRC / job["src"]).convert("RGBA")).copy()
    H, W = rgba.shape[:2]
    big_old, small_old = job["big"], job["small"]
    field_big, off_big = colour_field(rgba, big_old, job["sigma"])
    field_small, off_small = colour_field(rgba, small_old, job["sigma"])

    # ---- old geometry -> new geometry (same block box, same gap, same tracking per font size) ----
    bx0, by0, bx1, by1 = big_old
    sx0, sy0, sx1, sy1 = small_old
    block_cx = (min(bx0, sx0) + max(bx1, sx1)) / 2.0
    T, B = min(by0, sy0), max(by1, sy1)
    gap_old = sy0 - by1  # old gap between the big line bottom and the small line top

    # small font size: ascender-top to descender-bottom of "the original" must equal the old small line height (b ... g)
    f_ref = font_at(100)
    asc_h = -f_ref.getbbox("h", anchor="ls")[1] / SS      # ascender height per 100 px
    desc_d = f_ref.getbbox("g", anchor="ls")[3] / SS      # descender depth per 100 px
    old_small_h = sy1 - sy0 + 1
    small_px = old_small_h / ((asc_h + desc_d) / 100.0)
    # old tracking of the small line, in px, from the old width vs the natural width of the old words
    old_small_w = sx1 - sx0 + 1
    nat_old_small = natural_width("be original.", small_px)
    track_small = (old_small_w - nat_old_small) / (len("be original.") - 1)
    track_small = max(track_small, 0.0)

    small_asc = asc_h / 100.0 * small_px
    small_desc = desc_d / 100.0 * small_px
    small_base = T + small_asc
    small_bottom = small_base + small_desc
    big_base = B - small_desc                   # ME stands where the old small line stood (its baseline)
    cap_ref = -f_ref.getbbox("E", anchor="ls")[1] / SS  # cap height per 100 px
    cap_h = big_base - (small_bottom + gap_old)  # the gap is kept; ME takes what is left of the old block height
    big_px = cap_h / (cap_ref / 100.0)
    nat_old_big = natural_width("YOU", cap_h_old_px(bx1, bx0, by1, by0, cap_ref))
    track_big_em = (((bx1 - bx0 + 1) - nat_old_big) / 2.0) / cap_h_old_px(bx1, bx0, by1, by0, cap_ref)
    track_big = max(track_big_em * big_px, 0.0)

    out = rgba.copy()
    out[:, job["clear_x"]:, :] = 0

    for txt, px, tr, base, fld, off, old_bb in (
        (SMALL_TXT, small_px, track_small, small_base, field_small, off_small, small_old),
        (BIG_TXT, big_px, track_big, big_base, field_big, off_big, big_old),
    ):
        mask, xo, yo, _ = typeset(txt, px, tr, block_cx, base)
        nx0, ny0, nx1, ny1 = ink_bbox(mask, xo, yo)
        ox0, oy0, ox1, oy1 = old_bb
        fh, fw = fld.shape[:2]
        hh, ww = mask.shape
        yy, xx = np.mgrid[0:hh, 0:ww]
        gx, gy = xx + xo, yy + yo
        u = (gx - nx0) / max(nx1 - nx0, 1)
        v = (gy - ny0) / max(ny1 - ny0, 1)
        fx = np.clip(np.round(ox0 + u * (ox1 - ox0) - off[0]).astype(int), 0, fw - 1)
        fy = np.clip(np.round(oy0 + v * (oy1 - oy0) - off[1]).astype(int), 0, fh - 1)
        col = fld[fy, fx]
        # paste with "over" compositing into the cleared canvas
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
    return out, dict(small_px=small_px, big_px=big_px, track_small=track_small, track_big=track_big, cap_h=cap_h, gap_old=gap_old)


def cap_h_old_px(bx1, bx0, by1, by0, cap_ref):
    """Font size (px) at which the old big line's cap height was set: its height without the round-letter overshoot (~2 %)."""
    old_cap = (by1 - by0 + 1) / 1.03
    return old_cap / (cap_ref / 100.0)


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
        print(name, {k: round(v, 2) for k, v in info.items()})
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
