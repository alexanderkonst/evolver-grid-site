"""Before / after pictures for the four tagline lockups (issue #678), for Sasha's review.

Usage: python3 scripts/tagline-lockups/compare.py
Writes docs/specs/tagline-the-original-me/compare/:
  <name>-before-after.png      one lockup, old left and new right, on white (holo on dark); the old text block's box (magenta) and its
                               centre axis (cyan) are drawn on both so the composition can be checked by eye
  all-four-before-after.png    the four of them on one sheet
  alt-old-tracking-all-four.png  the other reading of rule 3: «the original» keeps the old «be original.» tracking (SMALL_FILL = 0)
"""
import importlib
import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / "docs" / "specs" / "tagline-the-original-me" / "compare"
BG = {"main": (255, 255, 255), "lockup": (255, 255, 255), "holo": (20, 20, 28), "holo-transparent": (255, 255, 255)}
LABEL = {"main": "main-lockup", "lockup": "lockup", "holo": "holo (dark ground)", "holo-transparent": "holo-transparent"}


def load_build(fill):
    os.environ["SMALL_FILL"] = str(fill)
    import sys
    sys.path.insert(0, str(HERE))
    sys.modules.pop("build", None)
    return importlib.import_module("build")


def flat(arr, bg):
    im = Image.new("RGBA", (arr.shape[1], arr.shape[0]), bg + (255,))
    im.alpha_composite(Image.fromarray(arr, "RGBA"))
    return im.convert("RGB")


def boxed(im, block):
    d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = block
    d.rectangle((x0 - 1, y0 - 1, x1 + 1, y1 + 1), outline=(220, 0, 160), width=1)
    d.line(((x0 + x1) / 2, y0 - 6, (x0 + x1) / 2, y1 + 6), fill=(0, 190, 220), width=1)
    return im


def pair(name, job, new_arr, mod, label_prefix=""):
    old = np.asarray(Image.open(mod.SRC / job["src"]).convert("RGBA"))
    bx0, by0, bx1, by1 = job["big"]
    sx0, sy0, sx1, sy1 = job["small"]
    block = (min(bx0, sx0), min(by0, sy0), max(bx1, sx1), max(by1, sy1))
    a = boxed(flat(old, BG[name]), block)
    b = boxed(flat(new_arr, BG[name]), block)
    m = 70 if name == "main" else 0
    box = (0, 0, a.width, a.height) if name != "main" else (m, 150, a.width - m, a.height - 150)
    a, b = a.crop(box), b.crop(box)
    head = 22
    sheet = Image.new("RGB", (a.width * 2 + 30, a.height + head), (205, 205, 205))
    sheet.paste(a, (0, head))
    sheet.paste(b, (a.width + 30, head))
    d = ImageDraw.Draw(sheet)
    d.text((6, 5), f"{label_prefix}{LABEL[name]}: BEFORE  (box = old text block, cyan = its axis)", fill=(0, 0, 0))
    d.text((a.width + 36, 5), "AFTER  (same box, same axis)", fill=(0, 0, 0))
    return sheet


def stack(sheets):
    W = max(s.width for s in sheets)
    H = sum(s.height + 12 for s in sheets)
    out = Image.new("RGB", (W, H), (205, 205, 205))
    y = 0
    for s in sheets:
        out.paste(s, (0, y))
        y += s.height + 12
    return out


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for fill, prefix, whole in ((1.0, "", "all-four-before-after.png"), (0.0, "ALT, old tracking · ", "alt-old-tracking-all-four.png")):
        mod = load_build(fill)
        sheets = []
        for name, job in mod.JOBS.items():
            arr, _ = mod.build(job)
            s = pair(name, job, arr, mod, prefix)
            if fill == 1.0:
                s.save(OUT / f"{name}-before-after.png", optimize=True)
            sheets.append(s)
        stack(sheets).save(OUT / whole, optimize=True)
        print("wrote", whole)
