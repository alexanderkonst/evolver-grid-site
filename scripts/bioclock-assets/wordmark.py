"""Builds the Biologic clock's word ring: the approved hand-carved ЭКВИЛИБРИУМ v5, one transparent WebP per finish (wheel, dry, moonlit).

The letters are NOT a font. The stroke geometry (`G2`, `Wd`, `strokes2`) and the carving (`carve`, with its seeded noise) come from
src/carve7.py + src/carve4.py, run unchanged, so the flat strip is the v5 of src/wordmark-v5-reference.jpg. Only what follows the strip is
new: the carved shading is turned into a transparent overlay (shadow wall, light lip, cut floor, all in the finish's colours; the clay is
the plate underneath) and the strip is bent onto the word ring, as in the v22 mockup and the spec ("Word ring: ЭКВИЛИБРИУМ"):
letters stand on the ring, tops outwards, centre radius 68.8/200, letter height 8.2/200, tracking 0.30 of the letter height, the first
letter starting 3.2 units clockwise of 12 o'clock.

Usage: python3 scripts/bioclock-assets/wordmark.py [out-dir] [--png]   (needs numpy and Pillow with WebP; default out-dir = public/assets/equilibrium/clay)
--png also writes the flat v5 strip and a PNG per finish next to the WebP files, for looking at.
"""
import math
import os
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
SRC = HERE / "src"
import argparse
parser = argparse.ArgumentParser()
parser.add_argument("out_dir", nargs="?")
parser.add_argument("--png", action="store_true")
parser.add_argument("--word", default="ЭКВИЛИБРИУМ")
parser.add_argument("--lang", choices=["ru", "en", "es"], default="ru")
options = parser.parse_args()
args = [options.out_dir] if options.out_dir else []
OUT = Path(args[0]) if args else HERE.parent.parent / "public/assets/equilibrium/clay"
OUT.mkdir(parents=True, exist_ok=True)
DEBUG = "--png" in sys.argv

# ── Ring placement (units of the 200-unit dial; identical to BiologicClock.tsx WORD_RING_R / WORD_RING_LETTER) ──
R = 68.8  # letter centre radius
CAP = 8.2  # letter (cap) height
TRACK = 0.30  # tracking, of the letter height
START = 3.2  # units along the baseline arc from 12 o'clock to the first letter's origin
BASE = R - CAP / 2  # baseline radius: the letters stand on it, outwards
PX = 10  # working pixels per unit (2000 px for the 200-unit dial), downsampled to 1000 px at the end

# ── Run the approved carve unchanged (carve7.py's definitions, up to its own render section) ──
os.chdir(SRC)  # carve7.py opens 'carve4.py' relative to its own folder
ns = {}
exec(open("carve7.py").read().split("# more micro roughness")[0], ns)
gblur, fbm, rng, carve, strokes2 = ns["gblur"], ns["fbm"], ns["rng"], ns["carve"], ns["strokes2"]

H = 320
sw = H * 0.115
pad = 150
# Latin companions use the same hand-cut paths, widths, and seeded carving as the Russian master.
line, C, wavy, foot = ns["line"], ns["C"], ns["wavy"], ns["foot"]
ns["G2"].update({
    "E": [line((.02,0),(.02,1)), wavy((.02,.02),(.48,.02)), wavy((.02,.5),(.4,.5)), wavy((.02,.98),(.48,.98))],
    "Q": [C([(.27,0),(.06,.12),(0,.5),(.06,.88),(.27,1),(.5,.88),(.55,.5),(.5,.12),(.27,0)]), line((.32,.76),(.6,1.08))],
    "U": [C([(0,0),(0,.72),(.08,.94),(.26,1),(.45,.94),(.52,.72),(.52,0)])],
    "I": [foot(line((.08,0),(.08,1),60),.04,.86,1)],
    "L": [line((.02,0),(.02,1)), wavy((.02,.98),(.46,.98))],
    "B": ns["G2"]["В"], "R": ns["G2"]["Р"] + [foot(line((.22,.5),(.5,1),60),.04,.86,1)],
    "M": ns["G2"]["М"],
    "O": [C([(.27,0),(.06,.12),(0,.5),(.06,.88),(.27,1),(.5,.88),(.55,.5),(.5,.12),(.27,0)])],
})
ns["Wd"].update({"E":.5,"Q":.62,"U":.54,"I":.18,"L":.48,"B":.49,"R":.52,"M":.64,"O":.57})
paths, wl = strokes2(options.word, H, H * TRACK)
W, Hh = int(wl + 2 * pad), int(H + 2 * pad)
paths = [[(x + pad, y + pad) for x, y in p] for p in paths]

# base 128 so that "flat clay" is v = 1.0 and both the shadow (v < 1) and the light (v > 1) have room below 255
img, M = carve(paths, W, Hh, sw, base_rgb=(128, 128, 128))
f = img[..., 1].astype(float)
# v5's micro chips and pits, same order and same seeded rng as carve7.py
n1 = gblur(rng.normal(0, 1, (Hh, W)), 0.7)
n2 = gblur(fbm(Hh, W, 3, 6), 0.6)
edge = np.clip(gblur(M, 3) - gblur(M, 0.5), -1, 1)
edgeband = np.abs(edge) * 4
f = f * (1 + 0.035 * n2 + 0.02 * n1 + 0.05 * n2 * np.clip(edgeband, 0, 1))
pits = gblur(rng.random((Hh, W)) < 0.0025, 1.0) > 0.12
f[pits] *= 0.9
v = f / 128.0  # shading ratio against flat clay
if DEBUG:
    Image.fromarray(np.clip(f * 2, 0, 255).astype("uint8")).save(OUT / "wordmark-strip-v5.png")

# ── Per finish: carved look as a transparent overlay. rgb (0-255) and the strongest alpha of each of the three layers ──
FINISHES = {
    "moonlit": {"floor": ((8, 10, 16), 0.62), "light": ((228, 236, 255), 0.42), "shadow": ((0, 0, 0), 0.75)},
    "wheel": {"floor": ((62, 45, 31), 0.50), "light": ((255, 247, 232), 0.70), "shadow": ((36, 24, 14), 0.60)},
    "dry": {"floor": ((70, 52, 38), 0.50), "light": ((255, 248, 236), 0.72), "shadow": ((40, 28, 18), 0.60)},
}


def over(dst_rgb, dst_a, rgb, a):
    """Composite one flat colour with alpha map `a` over (dst_rgb premultiplied, dst_a)."""
    src = np.array(rgb, float)[None, None, :] / 255.0
    return dst_rgb * (1 - a[..., None]) + src * a[..., None], dst_a * (1 - a) + a


def overlay(look):
    rgb = np.zeros((Hh, W, 3))
    a = np.zeros((Hh, W))
    (fc, fa), (lc, la), (sc, sa) = look["floor"], look["light"], look["shadow"]
    rgb, a = over(rgb, a, fc, np.clip(M, 0, 1) * fa)  # the cut's floor
    rgb, a = over(rgb, a, sc, np.clip((1 - v) * 1.15, 0, 1) * sa)  # shadow wall, upper left
    rgb, a = over(rgb, a, lc, np.clip((v - 1) * 2.4, 0, 1) * la)  # light lip, lower right
    return rgb, a  # rgb premultiplied by alpha


# ── Bend the strip onto the ring (inverse mapping, bilinear, premultiplied) ──
D = 200 * PX
s_units = CAP / H  # strip pixel -> dial units
k = s_units * PX  # strip pixel -> working pixel
yy, xx = np.mgrid[0:D, 0:D].astype(float)
dx, dy = (xx + 0.5) / PX - 100, (yy + 0.5) / PX - 100
rad = np.hypot(dx, dy)
theta = np.arctan2(dx, -dy) % (2 * math.pi)  # clockwise from 12 o'clock
th0 = START / BASE
u = ((theta - th0) % (2 * math.pi)) * R  # arc length from the first letter's origin, at the letter centre radius
sx = (u / s_units + pad) * 1.0  # strip x, original pixels
sy = pad + H - (rad - BASE) / s_units  # strip y: cap top at pad, baseline at pad + H
valid = (sx >= 0) & (sx < W - 1) & (sy >= 0) & (sy < Hh - 1) & (rad > R - CAP) & (rad < R + CAP)
valid &= ((theta - th0) % (2 * math.pi)) < math.radians(200)  # the word only; never wraps round to its own start


def bend(strip_rgb, strip_a):
    # shrink once to the working scale (1 strip px = 1 working px), then sample 1:1
    w2, h2 = max(2, round(W * k)), max(2, round(Hh * k))
    chans = [Image.fromarray(strip_rgb[..., c].astype("float32"), "F").resize((w2, h2), Image.LANCZOS) for c in range(3)]
    chans.append(Image.fromarray(strip_a.astype("float32"), "F").resize((w2, h2), Image.LANCZOS))
    st = np.dstack([np.asarray(c, float) for c in chans])
    gx = np.clip(sx * (w2 / W), 0, w2 - 1.001)
    gy = np.clip(sy * (h2 / Hh), 0, h2 - 1.001)
    x0, y0 = gx.astype(int), gy.astype(int)
    fx, fy = (gx - x0)[..., None], (gy - y0)[..., None]
    out = (st[y0, x0] * (1 - fx) * (1 - fy) + st[y0, x0 + 1] * fx * (1 - fy) + st[y0 + 1, x0] * (1 - fx) * fy + st[y0 + 1, x0 + 1] * fx * fy)
    out[~valid] = 0
    return out


for name, look in FINISHES.items():
    prgb, pa = overlay(look)
    ring = bend(prgb, pa)  # premultiplied rgb + alpha at 2000 px
    ring_img = [Image.fromarray(np.clip(ring[..., c], 0, 1).astype("float32"), "F").resize((D // 2, D // 2), Image.LANCZOS) for c in range(4)]
    r4 = np.dstack([np.asarray(c, float) for c in ring_img])
    a = np.clip(r4[..., 3], 0, 1)
    rgb = np.where(a[..., None] > 1e-4, r4[..., :3] / np.maximum(a[..., None], 1e-4), 0)  # un-premultiply
    rgba = np.dstack([np.clip(rgb, 0, 1) * 255, a * 255]).round().astype("uint8")
    im = Image.fromarray(rgba, "RGBA")
    suffix = "" if options.lang == "ru" else f"-{options.lang}"
    target = OUT / f"wordmark-{name}{suffix}.webp"
    im.save(target, "WEBP", quality=80, alpha_quality=85, method=6)
    print(target, im.size, target.stat().st_size, "bytes")
    if DEBUG:
        im.save(OUT / f"wordmark-{name}{suffix}.png")
        ys, xs = np.nonzero(rgba[..., 3] > 20)
        ang = np.degrees(np.arctan2(xs - 500, -(ys - 500))) % 360
        print(f"  {name}: word spans {ang.min():.1f} to {ang.max():.1f} degrees clockwise from 12 o'clock")
