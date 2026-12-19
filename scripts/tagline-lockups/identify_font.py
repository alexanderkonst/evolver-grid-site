"""Identifies the typeface of the old «YOU» (issue #678, Sasha 2026-12-09: «ME in exactly the font of the old YOU»).

The old lettering exists only as rasters (src/ here). Method: take the alpha mask of the old Y, O, U, and for every candidate font and every weight render the same
three letters at the SAME cap height (flat Y: top to bottom), align each letter to the old one (best shift within +-3 px), and score by IoU of the binary masks.
Shape only (no tracking, no colour). Also prints each letter's width / height, which is the fingerprint of a face: the old O is an oval, not a circle.

Usage: python3 identify_font.py FONT_DIR [--src holo-transparent|main|lockup|holo] [--opsz 32] [--out DIR]
  --out DIR writes font-ranking.txt and font-candidates.png (per-letter overlay of the best candidates, red = old, blue = new, dark = both).
FONT_DIR holds *.ttf candidates (e.g. from github.com/google/fonts/ofl, all SIL OFL / Apache).
"""
import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

HERE = Path(__file__).resolve().parent
SRC = HERE / "src"
OLD = {  # file, bbox of the big word (inclusive), measured on the old rasters
    "holo-transparent": ("you-be-original-holo-transparent.png", (359, 14, 852, 189)),
    "main": ("you-be-original-main-lockup.webp", (405, 234, 692, 337)),
    "lockup": ("you-be-original-lockup.webp", (224, 12, 638, 137)),
    "holo": ("you-be-original-holo.webp", (267, 10, 635, 140)),
}
SS = 4


def old_letters(name):
    fn, (x0, y0, x1, y1) = OLD[name]
    a = np.asarray(Image.open(SRC / fn).convert("RGBA"))[..., 3].astype(float) / 255
    sub = a[y0:y1 + 1, x0:x1 + 1]
    lab, _ = ndi.label(sub > 0.5)
    comps = []
    for o in ndi.find_objects(lab):
        if (o[0].stop - o[0].start) * (o[1].stop - o[1].start) > 50:
            comps.append((o[1].start, o[1].stop, o[0].start, o[0].stop))
    comps.sort()
    assert len(comps) == 3, comps
    return sub, comps


def axes(path):
    f = ImageFont.truetype(str(path), 100)
    try:
        return f.get_variation_axes()
    except Exception:
        return None


OPSZ = 32.0   # optical-size axis, where a font has one (Inter: 14..32)


def make_font(path, px, wght):
    f = ImageFont.truetype(str(path), px)
    ax = axes(path)
    if ax:
        vals = []
        for a in ax:
            n = a["name"].decode() if isinstance(a["name"], bytes) else str(a["name"])
            nl = n.lower()
            if "weight" in nl or nl == "wght":
                v = wght
            elif "optical" in nl or nl == "opsz":
                v = OPSZ
            else:
                v = a["default"]
            vals.append(float(np.clip(v, a["minimum"], a["maximum"])))
        f.set_variation_by_axes(vals)
    return f


def glyph_mask(path, ch, wght, cap_h):
    """float mask of ch, scaled so that the flat Y is cap_h tall; returns (mask, scale font px)."""
    f400 = make_font(path, 400, wght)
    b = f400.getbbox("Y", anchor="ls")
    ycap = -b[1]
    px = 400.0 * cap_h / ycap
    f = make_font(path, int(round(px * SS)), wght)
    b = f.getbbox(ch, anchor="ls")
    W, H = b[2] - b[0] + 8 * SS, b[3] - b[1] + 8 * SS
    im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(im).text((4 * SS - b[0], 4 * SS - b[1]), ch, font=f, fill=255, anchor="ls")
    m = np.asarray(im.reduce(SS)).astype(float) / 255
    return m


def best_iou(old_mask, new_mask):
    """old_mask / new_mask: float masks; align centres of the ink bboxes then search +-3 px. Returns (iou, dx, dy)."""
    def ink_box(m):
        ys, xs = np.nonzero(m > 0.5)
        return xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    ox0, ox1, oy0, oy1 = ink_box(old_mask)
    nx0, nx1, ny0, ny1 = ink_box(new_mask)
    H, W = old_mask.shape
    best = (0, 0, 0)
    ob = old_mask > 0.5
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            canvas = np.zeros((H, W), bool)
            ox = int(round((ox0 + ox1) / 2 - (nx0 + nx1) / 2)) + dx
            oy = int(round((oy0 + oy1) / 2 - (ny0 + ny1) / 2)) + dy
            nb = new_mask > 0.5
            ys0, xs0 = max(0, oy), max(0, ox)
            ys1, xs1 = min(H, oy + nb.shape[0]), min(W, ox + nb.shape[1])
            if ys1 <= ys0 or xs1 <= xs0:
                continue
            canvas[ys0:ys1, xs0:xs1] = nb[ys0 - oy:ys1 - oy, xs0 - ox:xs1 - ox]
            inter = (canvas & ob).sum()
            union = (canvas | ob).sum()
            iou = inter / union
            if iou > best[0]:
                best = (iou, ox, oy)
    return best


def score(path, wght, sub, comps):
    cap_h = comps[0][3] - comps[0][2]
    out = []
    for ch, (x0, x1, y0, y1) in zip("YOU", comps):
        om = np.zeros_like(sub)
        om[y0:y1, x0:x1] = sub[y0:y1, x0:x1]
        nm = glyph_mask(path, ch, wght, cap_h)
        iou, _, _ = best_iou(om, nm)
        ys, xs = np.nonzero(nm > 0.5)
        out.append((iou, (xs.max() - xs.min() + 1) / (ys.max() - ys.min() + 1)))
    return out


def overlay_sheet(rows, sub, comps, out):
    """rows: [(label, path, wght)]. One row per font: the old Y, O, U (red) under the new letters (blue), each letter aligned on its own."""
    cap_h = comps[0][3] - comps[0][2]
    tiles = []
    for label, path, wg in rows:
        parts = []
        for ch, (x0, x1, y0, y1) in zip("YOU", comps):
            om = np.zeros_like(sub)
            om[y0:y1, x0:x1] = sub[y0:y1, x0:x1]
            nm = glyph_mask(path, ch, wg, cap_h)
            iou, ox, oy = best_iou(om, nm)
            P = 12
            omp = np.pad(om, P)
            nmp = np.zeros_like(omp)
            h, w = nm.shape
            ya, xa = oy + P, ox + P
            ys0, xs0 = max(ya, 0), max(xa, 0)
            ys1, xs1 = min(ya + h, omp.shape[0]), min(xa + w, omp.shape[1])
            nmp[ys0:ys1, xs0:xs1] = nm[ys0 - ya:ys1 - ya, xs0 - xa:xs1 - xa]
            pad = 6
            sl = (slice(y0 - pad + P, y1 + pad + P), slice(x0 - pad + P, x1 + pad + P))
            A, Bm = omp[sl], nmp[sl]
            white = np.full(A.shape + (3,), 255.0)
            img = white - (A * (1 - Bm))[..., None] * (white - np.array([225, 40, 40])) - (Bm * (1 - A))[..., None] * (white - np.array([40, 100, 235])) \
                - (A * Bm)[..., None] * (white - np.array([25, 25, 25]))
            parts.append((Image.fromarray(img.round().astype(np.uint8), "RGB"), iou))
        h = max(p[0].height for p in parts)
        row = Image.new("RGB", (sum(p[0].width + 6 for p in parts), h + 24), (200, 200, 200))
        x = 0
        for im, _ in parts:
            row.paste(im, (x, 24))
            x += im.width + 6
        ImageDraw.Draw(row).text((4, 5), "%s · IoU Y/O/U %s" % (label, " / ".join("%.3f" % p[1] for p in parts)), fill=(0, 0, 0), font=ImageFont.load_default(size=14))
        tiles.append(row)
    W = max(t.width for t in tiles)
    sheet = Image.new("RGB", (W, sum(t.height + 6 for t in tiles)), (200, 200, 200))
    y = 0
    for t in tiles:
        sheet.paste(t, (0, y))
        y += t.height + 6
    sheet.save(out, optimize=True)


def main():
    global OPSZ
    ap = argparse.ArgumentParser()
    ap.add_argument("fonts")
    ap.add_argument("--src", default="holo-transparent")
    ap.add_argument("--opsz", type=float, default=OPSZ)
    ap.add_argument("--out", type=Path)
    a = ap.parse_args()
    OPSZ = a.opsz
    sub, comps = old_letters(a.src)
    print("old w/h (Y, O, U):", ["%.3f" % ((c[1] - c[0]) / (c[3] - c[2])) for c in comps], "cap_h", comps[0][3] - comps[0][2])
    res = []
    for p in sorted(Path(a.fonts).glob("*.ttf")):
        ax = axes(p)
        wr = [None]
        if ax:
            w = [x for x in ax if "eight" in (x["name"].decode() if isinstance(x["name"], bytes) else str(x["name"]))]
            wr = list(range(int(w[0]["minimum"]), int(w[0]["maximum"]) + 1, 25)) if w else [None]
        best = None
        for wg in wr:
            try:
                s = score(p, wg if wg is not None else 400, sub, comps)
            except Exception as e:
                print("skip", p.name, wg, e, file=sys.stderr)
                continue
            m = float(np.mean([x[0] for x in s]))
            if best is None or m > best[0]:
                best = (m, wg, s)
        if best:
            res.append((best[0], p.name, best[1], best[2]))
    res.sort(reverse=True)
    lines = []
    for m, n, w, s in res:
        lines.append("%.4f  %-22s wght=%-5s  IoU Y/O/U %s  w/h %s" % (m, n, w, "/".join("%.3f" % x[0] for x in s), "/".join("%.3f" % x[1] for x in s)))
    print("\n".join(lines))
    if a.out:
        a.out.mkdir(parents=True, exist_ok=True)
        head = "Font identification of the old YOU on %s (cap height %d px, optical size %g where the face has the axis). Old w/h Y,O,U: %s\nscore = mean IoU of Y, O, U (shape only)\n" % (
            OLD[a.src][0], comps[0][3] - comps[0][2], OPSZ, ["%.3f" % ((c[1] - c[0]) / (c[3] - c[2])) for c in comps])
        (a.out / "font-ranking.txt").write_text(head + "\n".join(lines) + "\n")
        pick = res[:4] + [r for r in res if r[1].startswith("montserrat")]
        overlay_sheet([(n.replace(".ttf", "") + (" wght %s" % w if w else ""), Path(a.fonts) / n, w if w else 400) for _, n, w, _ in pick], sub, comps, a.out / "font-candidates.png")


if __name__ == "__main__":
    main()
