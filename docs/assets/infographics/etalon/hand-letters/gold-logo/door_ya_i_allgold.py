"""Row 26, judge FAIL round 4: the RU door «Я» and the EN door «I» still had a heavy black outline / black body and a pale
green halo; only ES was gold. Same all-gold treatment as door_yo_allgold.py (ES), applied to Я and I:
  black ink  -> a recessed, darker gold of the ES leaf (x0.55)
  green neon -> pale gold light (the brightest 70-100 % of the ES leaf)
  white electrum -> the brightest, near-white gold (90-100 %)
  gold lines -> stay gold, re-drawn from the same leaf so they match
Shape and alpha untouched (his silhouette, tremor and the vine stay); only colour changes. A soft leaf-crinkle noise is added so the
recoloured body is textured like the ES leaf and not flat. The leaf palette is read from public/game/door/yo_es.png (already all gold).
Originals kept in before/ (ya_ru-door-round3.png, i_en-door-round3.png).
Needs numpy + pillow. Run from this folder:  python3 door_ya_i_allgold.py"""
import os, shutil, numpy as np
from PIL import Image, ImageFilter
D = "../../../../../../public/game/door/"; LEAF = D + "yo_es.png"
rng = np.random.default_rng(26)
leaf = np.array(Image.open(LEAF).convert("RGBA")).astype(np.float32)
lm = leaf[..., 3] > 200
lrgb = leaf[..., :3][lm]; gc = lrgb[np.argsort(lrgb @ np.array([0.299, 0.587, 0.114]))]; n = len(gc)

def noise(shape, sigma):
    img = Image.fromarray((rng.random(shape) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sigma))
    v = np.array(img).astype(np.float32); return (v - v.mean()) / (v.std() + 1e-6)

for src, dst in (("ya_ru", "ya_ru"), ("i_en", "i_en")):
    keep = f"before/{src}-door-round3.png"; out_p = D + dst + ".png"
    if not os.path.exists(keep): shutil.copy(out_p, keep)
    a = np.array(Image.open(keep).convert("RGBA")).astype(np.float32)
    rgb, al = a[..., :3], a[..., 3]
    mx, mn = rgb.max(2), rgb.min(2); sat = (mx - mn) / np.maximum(mx, 1); lum = rgb @ np.array([0.299, 0.587, 0.114])
    solid = al > 4
    gold = solid & (sat > 0.35) & (rgb[..., 0] > rgb[..., 2] * 1.4) & (rgb[..., 0] >= rgb[..., 1]) & (lum > 55)
    rest = solid & ~gold
    ink = rest & (lum < 90)
    white = rest & ~ink & (sat < 0.12) & (lum > 170)
    neon = rest & ~ink & ~white
    print(src, "gold", gold.sum(), "ink", ink.sum(), "neon", neon.sum(), "electrum", white.sum())
    tex = noise(lum.shape, 1.6) * 0.07 + noise(lum.shape, 5) * 0.05          # leaf crinkle
    def take(mask, lo, hi):
        l = lum[mask]; r = np.searchsorted(np.sort(l), l) / max(len(l) - 1, 1)
        q = lo + r * (hi - lo) + tex[mask]; return gc[np.clip((q * (n - 1)).astype(int), 0, n - 1)]
    out = rgb.copy()
    out[gold] = take(gold, 0.45, 0.95)
    out[ink] = take(ink, 0.10, 0.50) * 0.55
    out[neon] = take(neon, 0.70, 1.00)
    out[white] = take(white, 0.90, 1.00)
    Image.fromarray(np.dstack([out.clip(0, 255), al]).astype(np.uint8), "RGBA").save(out_p, optimize=True)
    print("saved", out_p)
