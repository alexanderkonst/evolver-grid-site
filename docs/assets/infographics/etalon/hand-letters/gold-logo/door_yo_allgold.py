"""Row 26, judge FAIL round 3, fix 4: the ES door letter YO still read as gold with a heavy black outline and a green glow.
Make it all gold, the same recipe as the gold logo marks (build_gold.py): the black ink band becomes a recessed, darker
gold of the same leaf; the neon shadows (Sasha 2026-12-19 15:33, lights from opposite sides) stay where they are, as a
pale gold light instead of green. Shape, alpha and leaf texture untouched; nothing redrawn.
Each non-gold pixel takes the Y/O leaf colour at a brightness quantile: ink -> the darkest 2-25 % (x0.58), neon -> the brightest 75-100 %.
Input: the round-2 door letter (O already gold), kept in before/yo_es-door-round2.png. Run from this folder:  python3 door_yo_allgold.py"""
import os, shutil, numpy as np
from PIL import Image
OUT = "../../../../../../public/game/door/yo_es.png"; KEEP = "before/yo_es-door-round2.png"
if not os.path.exists(KEEP): shutil.copy(OUT, KEEP)
a = np.array(Image.open(KEEP).convert("RGBA")).astype(np.float32)
rgb, al = a[..., :3], a[..., 3]
mx, mn = rgb.max(2), rgb.min(2); sat = (mx - mn) / np.maximum(mx, 1); lum = rgb @ np.array([0.299, 0.587, 0.114])
solid = al > 4
gold = solid & (sat > 0.35) & (rgb[..., 0] > rgb[..., 2] * 1.4) & (rgb[..., 0] >= rgb[..., 1]) & (lum > 55)
rest = solid & ~gold
ink = rest & (lum < 90)
neon = rest & ~ink
print("gold", gold.sum(), "ink", ink.sum(), "neon", neon.sum())
order = np.argsort(lum[gold]); gc = rgb[gold][order]; n = len(gc)
def take(mask, lo, hi):
    l = lum[mask]; r = np.searchsorted(np.sort(l), l) / max(len(l) - 1, 1)
    q = lo + r * (hi - lo); return gc[np.clip((q * (n - 1)).astype(int), 0, n - 1)]
out = rgb.copy()
out[ink] = take(ink, 0.02, 0.25) * 0.58          # recessed: a step darker than the leaf's own shadows
out[neon] = take(neon, 0.75, 1.00)
Image.fromarray(np.dstack([out.clip(0, 255), al]).astype(np.uint8), "RGBA").save(OUT, optimize=True)
print("saved", OUT)
