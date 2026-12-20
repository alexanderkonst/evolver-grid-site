"""Row 26 judge fix 3: the ES door letter YO had a gold Y and a white-electrum (silver) O. Make the O gold too.
Only the O's electrum pixels are recoloured: each takes the gold the Y has at the same brightness (quantile map), so the leaf
texture, the black ink and the neon are kept and nothing is redrawn. Original kept in before/yo_es-door-original.png.
Run from this folder:  python3 door_yo_gold.py"""
import shutil, numpy as np
from PIL import Image
SRC = "../site-ready/yo_es.png"; OUT = "../../../../../../public/game/door/yo_es.png"
shutil.copy(SRC, "before/yo_es-door-original.png")
im = Image.open(SRC).convert("RGBA"); a = np.array(im).astype(np.float32)
rgb, al = a[..., :3], a[..., 3]
mx, mn = rgb.max(2), rgb.min(2); sat = (mx - mn) / np.maximum(mx, 1); lum = rgb.mean(2)
solid = al > 8
# split Y | O at the empty column between them
cols = np.where(solid.any(0))[0]; gaps = np.where(np.diff(cols) > 1)[0]
# the two letters touch only through neon halo, so cut at the column of least opaque mass in the middle third
mass = (al > 200).sum(0); lo, hi = int(cols.min() + 0.35 * (cols.max() - cols.min())), int(cols.min() + 0.65 * (cols.max() - cols.min()))
cut = lo + int(np.argmin(mass[lo:hi]))
X = np.arange(a.shape[1])[None, :].repeat(a.shape[0], 0)
gold_y = solid & (X < cut) & (sat > 0.45) & (rgb[..., 0] > rgb[..., 2] * 1.5) & (lum > 90)           # the Y's gold leaf
silver_o = solid & (X >= cut) & (sat < 0.2) & (lum > 70)                                           # the O's electrum leaf
print("cut", cut, "gold px", gold_y.sum(), "silver px", silver_o.sum())
gl = np.sort(lum[gold_y]); gc = rgb[gold_y][np.argsort(lum[gold_y])]
ls = lum[silver_o]; rank = np.searchsorted(np.sort(ls), ls) / max(len(ls) - 1, 1)
idx = np.clip((rank * (len(gl) - 1)).astype(int), 0, len(gl) - 1)
out = rgb.copy(); out[silver_o] = gc[idx]
res = Image.fromarray(np.dstack([out, al]).astype(np.uint8), "RGBA"); res.save(OUT, optimize=True); print("saved", OUT)
