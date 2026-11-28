"""Turns the PNGs from render.mjs into the WebP files the Biologic clock loads.
Usage: python3 scripts/bioclock-assets/to-webp.py <render-dir> <out-dir>   (needs Pillow with WebP)"""
import sys
from pathlib import Path
from PIL import Image

src, out = Path(sys.argv[1]), Path(sys.argv[2])
for png in sorted(src.glob("*.png")):
    im = Image.open(png).convert("RGBA")
    target = out / f"{png.stem}.webp"
    im.save(target, "WEBP", quality=78, alpha_quality=78, method=6)
    print(target, im.size, target.stat().st_size, "bytes")
