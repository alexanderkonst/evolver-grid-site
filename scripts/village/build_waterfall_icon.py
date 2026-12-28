#!/usr/bin/env python3
"""Row 32 judge fix: the rail's «Treasure at the waterfall» row had no icon file (icons/<skin>/waterfall.webp missing in every set).
Cuts the chest out of the existing waterfall render (public/game/village/waterfall-chest.webp) into a round, soft-edged icon,
48 and 96 px, for the root, aurum, lunar (greyscale) and dao sets. Run from the repo root. Needs pillow, numpy."""
import pathlib

import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
VILLAGE = ROOT / "public/game/village"
CENTER, RADIUS = (525, 745), 200  # the open chest in the 1024 frame


def base(size):
    im = Image.open(VILLAGE / "waterfall-chest.webp").convert("RGB")
    cx, cy = CENTER
    im = im.crop((cx - RADIUS, cy - RADIUS, cx + RADIUS, cy + RADIUS)).resize((size, size), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    yy, xx = np.mgrid[0:size, 0:size]
    d = np.hypot(xx - (size - 1) / 2, yy - (size - 1) / 2) / (size / 2)
    alpha = np.clip((0.97 - d) / 0.2, 0, 1)  # soft round edge, no frame
    a = np.clip((a - 18) * 1.25, 0, 255)  # lift the dark water so the chest reads at 48 px
    return a, alpha


def save(a, alpha, path):
    rgba = np.dstack([a, alpha * 255]).round().astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(path, lossless=True, quality=100, method=6)


def main():
    for skin in ("", "aurum", "lunar", "dao"):
        out = VILLAGE / "icons" / skin
        for size, name in ((48, "waterfall.webp"), (96, "waterfall@2x.webp")):
            a, alpha = base(size)
            if skin == "lunar":
                g = (a @ np.array([0.299, 0.587, 0.114], np.float32))[..., None]
                a = np.repeat(g, 3, axis=-1) * np.array([0.93, 0.96, 1.05], np.float32)
            elif skin == "aurum":
                a = a * np.array([1.05, 0.98, 0.85], np.float32)
            save(np.clip(a, 0, 255), alpha, out / name)
    print("ok")


if __name__ == "__main__":
    main()
