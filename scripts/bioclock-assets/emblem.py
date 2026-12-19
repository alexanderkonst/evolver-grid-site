"""Builds the Biologic clock's centre emblem (256, 512 and 1024 px WebP) from Sasha's original, scripts/bioclock-assets/src/emblem-original.png
(1254x1254, on white). The white is keyed to transparency, the gold and blue are un-matted from it, and the result is cropped to a square
about the ring's centre and only ever scaled DOWN (256, 512 and 1024 px, from a 1192 px crop). The emblem is drawn 26/200 of the dial (about 26 to 182 CSS px, 1x to 3x), so it ships as a
`w`-descriptor srcset with `sizes` equal to the drawn width (clock manual K-RND-1, F-2); the browser picks the smallest file that is not upscaled..
Usage: python3 scripts/bioclock-assets/emblem.py <out-dir>   (needs Pillow with WebP, and numpy)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
out = Path(sys.argv[1] if len(sys.argv) > 1 else HERE.parent.parent / "public/assets/equilibrium/clay")
src = np.asarray(Image.open(HERE / "src/emblem-original.png").convert("RGB")).astype(np.float64)

# Soft key against white: alpha grows with the distance from white (largest channel drop), fully opaque from 60 down.
drop = 255.0 - src.min(axis=2)
alpha = np.clip((drop - 6.0) / (60.0 - 6.0), 0.0, 1.0)
# Un-matte: a pixel c = a*fg + (1-a)*white  =>  fg = 255 - (255-c)/a, so the edges carry no white halo.
a3 = np.maximum(alpha, 1e-3)[..., None]
fg = np.clip(255.0 - (255.0 - src) / a3, 0, 255)
fg[alpha == 0] = 0
rgba = np.dstack([fg, alpha * 255.0]).round().astype(np.uint8)

# Crop to a square about the ring's centre, from the opaque pixels (the ring is the only closed loop; use the overall bounding box centre
# of the ring found from the inner disc).
mask = alpha > 0.5
ys, xs = np.nonzero(mask)
cy, cx = 627, 627  # ring centre in the original (measured; the rays are not perfectly symmetric about it)
half = 596  # covers the top ray (y 45) and the bottom ray (y 1190) with a small margin
assert ys.min() >= cy - half and ys.max() <= cy + half and xs.min() >= cx - half and xs.max() <= cx + half, "crop clips the emblem"
crop = Image.fromarray(rgba, "RGBA").crop((cx - half, cy - half, cx + half, cy + half))
assert crop.width >= 1024 and crop.height >= 1024, "never upscale"

out.mkdir(parents=True, exist_ok=True)
for px in (256, 512, 1024):
    name = f"emblem-{px}"
    im = crop.resize((px, px), Image.LANCZOS)
    target = out / f"{name}.webp"
    im.save(target, "WEBP", quality=90, alpha_quality=95, method=6)
    print(target, im.size, target.stat().st_size, "bytes")
