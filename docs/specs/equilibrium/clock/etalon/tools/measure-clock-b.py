"""Clock B (issue #780) measurements, L-13 and L-14.
Usage: python measure-clock-b.py <our-dial.png> [--json out.json]
 - ours:    the stage screenshot of the dial at the frozen etalon time (2026-12-05T17:27:00-07:00), from render-clock-b.mjs
 - picture: etalon/render-2026-12-05-1727/picture-disc.jpg (the picture's dial, cropped and scaled to a 716 px disc by compare-ssim.py)
 - commit:  etalon/render-2026-12-05-1727/64e31f0-equilibrium-1280-dial.jpg (the etalon commit, same time and size)
All three are scaled to a 716 px disc; the disc fills the image (centre 358, radius 358 = 100 viewBox units).
L-13: mean luminance (Rec. 601 luma of the sRGB values, PIL «L») of the lit Moon inlays, ours against the etalon commit; wanted +20 to +30%.
L-14: mean colour (CIEDE2000) per lit Week inlay, ours against the picture; wanted dE <= 3.
Samples avoid the moon / planet orbs, the ends of the segments and the unlit part of a half-lit inlay.
"""
import json
import sys

import numpy as np
from PIL import Image
from skimage.color import deltaE_ciede2000, rgb2lab

HERE = __file__.rsplit("/", 1)[0]
ETALON = HERE + "/../render-2026-12-05-1727/"
N = 716
C = N / 2.0
U = N / 200.0  # one viewBox unit in px


def load(path):
    return np.asarray(Image.open(path).convert("RGB").resize((N, N), Image.LANCZOS), dtype=float)


yy, xx = np.mgrid[0:N, 0:N]
dx, dy = (xx - C) / U, (yy - C) / U
rad = np.hypot(dx, dy)
turn = (np.degrees(np.arctan2(dx, -dy)) % 360) / 360.0


def band(r0, r1, t0, t1):
    return (rad >= r0) & (rad <= r1) & (turn >= t0) & (turn <= t1)


def inlay_samples(r, n, i, orb_turn, lit_to=1.0):
    """Two arcs of inlay `i` (of `n`) either side of its orb, radial half-width 3 units, only up to `lit_to` of the inlay."""
    a0, a1 = i / n, (i + 1) / n
    mid = (a0 + a1) / 2
    end = a0 + (a1 - a0) * lit_to
    m = np.zeros((N, N), bool)
    for lo, hi in ((a0 + 0.012, mid - orb_turn), (mid + orb_turn, a1 - 0.012)):
        hi = min(hi, end - 0.004)
        if hi > lo:
            m |= band(r - 3.0, r + 3.0, lo, hi)
    return m


def luma(img, m):
    return float((0.299 * img[..., 0] + 0.587 * img[..., 1] + 0.114 * img[..., 2])[m].mean())


def mean_rgb(img, m):
    return img[m].mean(0)


def lab(rgb):
    return rgb2lab((np.asarray(rgb) / 255.0).reshape(1, 1, 3))[0, 0]


def main():
    ours = load(sys.argv[1])
    pic = load(ETALON + "picture-disc.jpg")
    commit = load(ETALON + "64e31f0-equilibrium-1280-dial.jpg")
    out = {"L-13": {}, "L-14": {}}

    # L-13: the lit Moon inlays at the frozen time: Fading Half (position 0) whole, Fading Crescent (position 1) lit about 23.5%.
    orb = 6.0 / 84 / (2 * np.pi)
    m_lit = inlay_samples(84, 8, 0, orb) | band(84 - 3.0, 84 + 3.0, 1 / 8 + 0.006, 1 / 8 + 0.125 * 0.18)
    lo, lc = luma(ours, m_lit), luma(commit, m_lit)
    out["L-13"] = {"ours_luma": round(lo, 2), "etalon_commit_luma": round(lc, 2), "gain_percent": round((lo / lc - 1) * 100, 1), "picture_luma": round(luma(pic, m_lit), 2)}
    # the current moon's highlight (the brightest part of the real moon picture) stays above the lit inlay
    cur = band(84 - 1.5 - 9, 84 - 1.5 + 9, 1 / 8 + 0.02, 1 / 4 - 0.02) & (rad > 0)
    out["L-13"]["lit_inlay_is_below_current_moon_highlight"] = None  # judged by eye in the screenshot (the real moon picture is photographic)

    # L-14: per lit Week inlay (Monday .. Friday whole; Saturday up to the fraction lived)
    names = ["Mon indigo-violet", "Tue red", "Wed blue", "Thu violet", "Fri orange", "Sat yellow"]
    orb7 = 5.5 / 56 / (2 * np.pi)
    sat_lit = 0.72  # Saturday 17:27 = 72.7% of the day lived
    for i, name in enumerate(names):
        m = inlay_samples(56, 7, i, orb7 * 1.25 if i < 5 else orb7 * 2.4, 1.0 if i < 5 else sat_lit)
        if not m.any():
            continue
        a, b = mean_rgb(ours, m), mean_rgb(pic, m)
        de = float(deltaE_ciede2000(lab(a)[None, None, :], lab(b)[None, None, :])[0, 0])
        dec = float(deltaE_ciede2000(lab(mean_rgb(commit, m))[None, None, :], lab(b)[None, None, :])[0, 0])
        out["L-14"][name] = {"ours_rgb": [int(v) for v in a], "picture_rgb": [int(v) for v in b], "dE2000_ours_vs_picture": round(de, 1), "dE2000_etalon_commit_vs_picture": round(dec, 1)}
    print(json.dumps(out, indent=1))
    if "--json" in sys.argv:
        json.dump(out, open(sys.argv[sys.argv.index("--json") + 1], "w"), indent=1)


if __name__ == "__main__":
    main()
