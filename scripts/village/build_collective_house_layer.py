#!/usr/bin/env python3
"""Row 33 slice 4: paint the founders' Collective house (triangular bamboo palapa on a stone base) as a transparent
1024x1024 layer on each village light.

Rail (docs/specs/village/violet-haze/README.md): the existing renders are never regenerated. The palapa is cut out of
docs/specs/village/collective-house/inspiration/a-frame-1.jpg, scaled, placed on the left edge of the coast (the
free jungle slope left of the pavilions, with a small beach clearing of its own), tinted to the light of each existing
render and saved as its own layer. Nothing outside the layer's alpha changes (scripts/village/check_collective_house_layer.py).

Run from the repo root:  python3 scripts/village/build_collective_house_layer.py
Needs: pillow, numpy.
"""
import json
import pathlib

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "docs/specs/village/collective-house/inspiration/a-frame-1.jpg"
OUT = ROOT / "public/game/village/collective-house-layer"
VILLAGE = ROOT / "public/game/village"
BASES = {
    "morning": VILLAGE / "light/morning.webp",
    "day": VILLAGE / "light/day.webp",
    "golden": VILLAGE / "light/golden.webp",
    "night": VILLAGE / "map.webp",
    "lunar": VILLAGE / "lunar/map.webp",
}

# Silhouette of the palapa in the photo (x, y): thatched roof, open arch, stone base. Palms beyond it stay outside.
SILHOUETTE = [(250, 855), (560, 520), (820, 228), (1010, 330), (1250, 570), (1490, 880), (1495, 1062), (150, 1062), (150, 870)]
# The roof's own pixels in the photo keep palm trunks and fronds that cross it: they read as the palms around the house.
# Placement on the 1024 frame: the free jungle slope at the left edge, left of the upper pavilion (x 110-235, y 395-545)
# and above the lower one (y 522-665). Photo (150, 1062) lands at PLACE_LEFT_BASE; SCALE is frame px per photo px.
SCALE = 0.078
PLACE_LEFT_BASE = (2.0, 508.0)
BEACH = (0.0, 496.0, 98.0, 522.0)  # sand clearing in front of the house: x0, y0, x1, y1 (frame)
LOCAL_BOX = (0, 380, 108, 540)  # what the house sits among, per render


def lum(a):
    return a @ np.array([0.299, 0.587, 0.114])


def cut_out():
    im = Image.open(SRC).convert("RGB")
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).polygon(SILHOUETTE, fill=255)
    return np.asarray(im).astype(np.float64), np.asarray(mask).astype(np.float64) / 255.0


def place(rgb, alpha):
    """Premultiplied resize of the cut-out onto the 1024 frame (area filter), returns float RGB and alpha."""
    x0, y0 = SILHOUETTE[-1]  # (150, 870) is not the corner we anchor on; anchor on the photo's (150, 1062)
    ax, ay = 150, 1062
    w, h = int(round(rgb.shape[1] * SCALE)), int(round(rgb.shape[0] * SCALE))
    pm = Image.fromarray(np.clip(rgb * alpha[..., None], 0, 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)
    am = Image.fromarray((alpha * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)
    ox, oy = PLACE_LEFT_BASE[0] - ax * SCALE, PLACE_LEFT_BASE[1] - ay * SCALE
    fx, fy = int(round(ox)), int(round(oy))
    frame_pm = np.zeros((1024, 1024, 3), np.float64)
    frame_a = np.zeros((1024, 1024), np.float64)
    sx0, sy0 = max(0, -fx), max(0, -fy)
    dx0, dy0 = max(0, fx), max(0, fy)
    cw, ch = min(w - sx0, 1024 - dx0), min(h - sy0, 1024 - dy0)
    frame_pm[dy0:dy0 + ch, dx0:dx0 + cw] = np.asarray(pm).astype(np.float64)[sy0:sy0 + ch, sx0:sx0 + cw]
    frame_a[dy0:dy0 + ch, dx0:dx0 + cw] = np.asarray(am).astype(np.float64)[sy0:sy0 + ch, sx0:sx0 + cw] / 255.0
    out = np.where(frame_a[..., None] > 1e-3, frame_pm / np.maximum(frame_a[..., None], 1e-3), 0)
    return np.clip(out, 0, 255), frame_a


def beach_mask():
    """A soft sand clearing under the house, so it stands on a beach and not on jungle."""
    x0, y0, x1, y1 = BEACH
    m = Image.new("L", (1024, 1024), 0)
    ImageDraw.Draw(m).ellipse((x0 - 30, y0, x1, y1), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(2.0))
    return np.asarray(m).astype(np.float64) / 255.0


# Per-light look. `roof` = target mean luminance of the thatch relative to the local mean of the render around the
# house; `tone` = colour cast of the light; `sand` = beach colour; `gray` = desaturate (the Lunar map is greyscale);
# `uplight` = warm up-light on the palms and base, `sphere` = glow of the blue spheres (night only).
LOOK = {
    "morning": {"roof": 1.25, "tone": (1.00, 0.97, 0.93), "sand": (196, 184, 160), "gray": 0, "uplight": 0, "sphere": 0},
    "day": {"roof": 1.35, "tone": (1.02, 0.98, 0.90), "sand": (214, 198, 160), "gray": 0, "uplight": 0, "sphere": 0},
    "golden": {"roof": 1.35, "tone": (1.12, 0.96, 0.78), "sand": (222, 180, 120), "gray": 0, "uplight": 0, "sphere": 0},
    "night": {"roof": 1.6, "tone": (0.80, 0.90, 1.12), "sand": (72, 78, 92), "gray": 0, "uplight": 1, "sphere": 1},
    "lunar": {"roof": 1.6, "tone": (1.0, 1.0, 1.0), "sand": (96, 96, 96), "gray": 1, "uplight": 0.6, "sphere": 0.6},
}


def tint(rgb, alpha, sand_a, light, base):
    look = LOOK[light]
    x0, y0, x1, y1 = LOCAL_BOX
    local = lum(base[y0:y1, x0:x1].reshape(-1, 3).astype(np.float64)).mean()
    src_roof = lum(rgb[alpha > 0.5].astype(np.float64))
    # the photo is a dusk silhouette: lift its shadows with a gamma, then set the mean to the target for this render
    l = lum(rgb) / 255.0
    lifted = np.power(np.clip(l, 0, 1), 0.8)
    target = min(0.92, look["roof"] * local / 255.0)
    k = target / max(np.average(lifted[alpha > 0.5]), 1e-3)
    grey = (lifted * k)[..., None] * 255.0
    # keep a share of the photo's own colour (thatch brown, moss on the stone) and cast it with the light
    chroma = rgb - lum(rgb)[..., None]
    out = (grey + 1.5 * chroma * k) * np.array(look["tone"])
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    ys = np.arange(1024)[:, None] * np.ones((1, 1024))
    # blue spheres: saturated blue pixels in the arch
    sphere = ((b > r + 55) & (b > g + 5) & (lum(rgb) > 70)).astype(np.float64)
    sphere = np.asarray(Image.fromarray((sphere * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5))).astype(np.float64) / 255.0
    sphere *= alpha
    if look["sphere"]:
        glow = np.array([70, 170, 255]) * (0.9 if light == "night" else 0.7)
        out = out * (1 - sphere[..., None]) + glow * sphere[..., None]
    if look["uplight"]:
        # warm uplighting from the base: strongest low on the building, fading upward; on the dark palm and thatch pixels
        top = np.where(alpha > 0.05, ys, 1e9).min()
        bot = np.where(alpha > 0.05, ys, -1e9).max()
        up = np.clip((ys - top) / max(bot - top, 1), 0, 1) ** 1.3 * look["uplight"]
        warm = np.array([255, 160, 70]) / 255.0
        out = out + (up[..., None] * 70.0 * warm) * (1 - sphere[..., None]) * (0.4 + 0.6 * (l[..., None] < 0.5))
    if look["gray"]:
        out = np.repeat(lum(out)[..., None], 3, axis=-1)
    out = np.clip(out, 0, 255)
    # beach: sand colour with a little grain from the render's own local texture
    sand = np.array(look["sand"], np.float64)
    if look["uplight"] and light == "night":
        sand = sand + np.array([40, 22, 0]) * 0.6
    rng = np.random.default_rng(33)
    sand = sand * (1 + 0.03 * rng.standard_normal((1024, 1024, 1)))
    rgb_all = out * alpha[..., None] + sand * (1 - alpha[..., None])
    a_all = np.clip(alpha + sand_a * (1 - alpha) * 0.92, 0, 1)
    return np.clip(rgb_all, 0, 255), a_all


def main():
    photo, a0 = cut_out()
    rgb_f, alpha_f = place(photo, a0)
    sand_a = beach_mask()
    boxes = {}
    OUT.mkdir(parents=True, exist_ok=True)
    for light, path in BASES.items():
        base = np.asarray(Image.open(path).convert("RGB"))
        rgb, a = tint(rgb_f, alpha_f, sand_a, light, base)
        rgba = np.dstack([rgb, a * 255]).round().astype(np.uint8)
        rgba[rgba[..., 3] == 0, :3] = 0
        Image.fromarray(rgba, "RGBA").save(OUT / f"{light}.webp", lossless=True, quality=100, method=6)
        ys, xs = np.nonzero(rgba[..., 3] > 0)
        boxes[light] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
    x0 = min(b[0] for b in boxes.values()); y0 = min(b[1] for b in boxes.values())
    x1 = max(b[2] for b in boxes.values()); y1 = max(b[3] for b in boxes.values())
    (OUT / "box.json").write_text(json.dumps({"frame": [1024, 1024], "box_x0y0x1y1": [x0, y0, x1, y1]}, indent=2) + "\n")
    print("layer box (x0,y0,x1,y1):", [x0, y0, x1, y1])


if __name__ == "__main__":
    main()
