"""Clock D (L-3): grain numbers from the crops of measure-grain-d.mjs and from the tile files.
Usage: /tmp/venv/bin/python grain-d.py <crop-dir> <clay-dir>
 - tile grey stddev (whole file): the etalon commit's 1024 px tile and the new 1536 px tile
 - on-screen crop at DPR 3: grey stddev, and high-pass energy (stddev of the crop minus its 2 px Gaussian blur): the fine grain a viewer can see.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

crops, clay = Path(sys.argv[1]), Path(sys.argv[2])
grey = lambda im: np.asarray(im.convert("L"), dtype=np.float64)
hp = lambda im: float((grey(im) - grey(im.convert("L").filter(ImageFilter.GaussianBlur(2)))).std())
print("clay      tile1024 std  tile1536 std | on screen at DPR 3 (crop 600 px): std before/after | high-pass before/after | gain")
for name in ("moonlit", "wheel", "dry"):
    t1, t2 = Image.open(clay / f"clay-{name}.webp"), Image.open(clay / f"clay-{name}-1536.webp")
    b, a = Image.open(crops / f"{name}-before-1024.png"), Image.open(crops / f"{name}-after-1536.png")
    hb, ha = hp(b), hp(a)
    print(f"{name:8}  {grey(t1).std():6.2f}        {grey(t2).std():6.2f}      | {grey(b).std():5.2f} / {grey(a).std():5.2f}                       | {hb:5.3f} / {ha:5.3f}       | x{ha / hb:.2f}")
