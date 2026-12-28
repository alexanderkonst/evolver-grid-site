#!/usr/bin/env python3
"""Row 32 slice 4: paint the Town Hall as a transparent 1024x1024 layer on each village light.

Rail (docs/specs/village/violet-haze/README.md): the existing renders are never regenerated. The building is cut out
of docs/specs/village/town-hall/town-hall-restored-v1.png, placed on the hill behind the main compound, tinted to
the light of each existing render, and saved as its own layer. Nothing outside the layer's alpha changes.

Run from the repo root:  python3 scripts/village/build_town_hall_layer.py
Needs: pillow, numpy, opencv-python-headless.
"""
import json
import pathlib

import cv2
import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "docs/specs/village/town-hall/town-hall-restored-v1.png"
OUT = ROOT / "public/game/village/town-hall-layer"
VILLAGE = ROOT / "public/game/village"
BASES = {
    "morning": VILLAGE / "light/morning.webp",
    "day": VILLAGE / "light/day.webp",
    "golden": VILLAGE / "light/golden.webp",
    "night": VILLAGE / "map.webp",
    "lunar": VILLAGE / "lunar/map.webp",
}

# Silhouette of the building in the restored image (x, y), trees and sky left outside.
SILHOUETTE = [
    (95, 745), (95, 445), (112, 440), (112, 305), (355, 305), (360, 280), (555, 278), (560, 255), (575, 232),
    (597, 224), (620, 232), (638, 255), (640, 280), (695, 282), (700, 300), (700, 378), (790, 378), (790, 345),
    (800, 322), (840, 318), (850, 300), (870, 280), (903, 262), (930, 280), (950, 310), (1010, 322), (1010, 335),
    (950, 345), (950, 745),
]
# Placement on the 1024 frame: sketch-day-map-v2 puts the hall on the hill behind the compound. The Aether crystal
# floats at x 498-557, y 201-261 and the minaret's finial reaches y 214 at x 682, so the hall stands right of the
# crystal with its base (stone plinth) at y 226, above the minaret.
SCALE = 0.235
ORIGIN = (560.0, 226.0)  # where restored (95, 745) lands: left edge, base
# The minaret in front of the hall (frame coords): dome, shaft, balcony. Kept out of the layer so it stays in front.
TOWER = {
    "dome": ((681, 244), (23, 32)),  # centre, radii
    "finial": (677, 205, 687, 226),
    "shaft": (656, 250, 707, 330),
    "balcony": (640, 282, 716, 330),
}


def luminance(a):
    return 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]


def cut_out():
    """Return the building as float RGB + alpha at the restored image's own size (trees/sky/branches removed)."""
    im = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float32)
    h, w = im.shape[:2]
    poly = np.zeros((h, w), np.uint8)
    cv2.fillPoly(poly, [np.array(SILHOUETTE, np.int32)], 255)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    lum = luminance(im)
    sat = im.max(-1) - im.min(-1)
    yy = np.arange(h)[:, None] * np.ones((1, w))
    foliage = (g > r + 6) & (g > b + 6)
    sky = (b > r + 18) & (lum > 120) & (sat > 40) & (yy < 620)
    # branches and trunk: dark, low-saturation or brown, above the stone plinth; stone and doorway kept below
    branch = (((lum < 135) & (sat < 75)) & (yy < 625)) | ((lum < 100) & (r >= g) & (g >= b))
    drop = (foliage | sky | branch).astype(np.uint8) * 255
    drop = cv2.dilate(drop, np.ones((3, 3), np.uint8))
    # wall pixels the trunk and thin branches hid: fill from the wall around them; foliage and sky stay holes
    inpaint = (branch.astype(np.uint8) * 255) & cv2.bitwise_not((foliage | sky).astype(np.uint8) * 255)
    inpaint = cv2.dilate(inpaint, np.ones((5, 5), np.uint8))
    rgb = cv2.inpaint(im.astype(np.uint8), inpaint, 4, cv2.INPAINT_TELEA).astype(np.float32)
    hole = (foliage | sky).astype(np.uint8) * 255
    hole = cv2.dilate(hole, np.ones((3, 3), np.uint8))
    alpha = ((poly > 0) & (hole == 0)).astype(np.float32)
    # open the alpha a little so lone leaf-gap pixels do not speckle the facade
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # the plinth melts into the jungle: fade the last 45 px
    fade = np.clip((745 - yy) / 45.0, 0, 1)
    alpha = alpha * fade
    return rgb, alpha


def place(rgb, alpha):
    """Scale and place onto a 1024x1024 transparent frame. Returns float RGB (1024,1024,3) and alpha (1024,1024)."""
    h, w = alpha.shape
    # affine: restored (x, y) -> frame (ORIGIN + SCALE * (x - 95, y - 745))
    tx = ORIGIN[0] - SCALE * 95
    ty = ORIGIN[1] - SCALE * 745
    m = np.array([[SCALE, 0, tx], [0, SCALE, ty]], np.float64)
    # premultiply so edges do not pick up the colour of removed neighbours
    pm = rgb * alpha[..., None]
    out_pm = cv2.warpAffine(pm, m, (1024, 1024), flags=cv2.INTER_AREA)
    out_a = cv2.warpAffine(alpha, m, (1024, 1024), flags=cv2.INTER_AREA)
    out_a = cv2.GaussianBlur(out_a, (0, 0), 0.6)
    out_rgb = np.where(out_a[..., None] > 1e-4, out_pm / np.maximum(out_a[..., None], 1e-4), 0)
    return np.clip(out_rgb, 0, 255), np.clip(out_a, 0, 1)


def tower_mask():
    m = np.zeros((1024, 1024), np.uint8)
    (cx, cy), (rx, ry) = TOWER["dome"]
    cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 255, -1)
    for k in ("finial", "shaft", "balcony"):
        x0, y0, x1, y1 = TOWER[k]
        cv2.rectangle(m, (x0, y0), (x1, y1), 255, -1)
    m = cv2.GaussianBlur(m, (0, 0), 0.8)
    return m.astype(np.float32) / 255.0


def white_stats(rgb, box, top=0.3):
    """Mean colour of the brightest, least saturated pixels in box = (x0,y0,x1,y1): the sunlit white wall."""
    x0, y0, x1, y1 = box
    p = rgb[y0:y1, x0:x1].reshape(-1, 3).astype(np.float64)
    lum = p @ np.array([0.299, 0.587, 0.114])
    sat = p.max(1) - p.min(1)
    keep = sat < 70
    p, lum = p[keep], lum[keep]
    cut = np.quantile(lum, 1 - top)
    return p[lum >= cut].mean(0)


# Where the existing compound's white walls are in the frame, per light (dome of the main hall, balustrades).
WALL_BOX = (480, 300, 700, 440)
# The restored image's own walls and dome (dusk light): the colour the building is repainted from.
SRC_WALL_BOXES = [(420, 460, 470, 480), (120, 470, 200, 520), (430, 300, 540, 325), (570, 250, 625, 280)]
# The minaret's dome is the nearest white surface in every render: half of the target comes from it.
TOWER_DOME_BOX = (668, 236, 696, 250)

# Per-light look. `window` = how much of the amber window glow stays (dusk render lit; day render not),
# `gray` = desaturate (the Lunar map is greyscale).
LOOK = {
    "morning": {"window": 0.35, "gray": 0.0, "haze": 0.10, "exposure": 0.95, "cool": (1, 1, 1)},
    "day": {"window": 0.25, "gray": 0.0, "haze": 0.06, "exposure": 0.95, "cool": (1, 1, 1)},
    "golden": {"window": 0.5, "gray": 0.0, "haze": 0.05, "exposure": 0.9, "cool": (1, 1, 1)},
    "night": {"window": 1.0, "gray": 0.0, "haze": 0.0, "exposure": 0.72, "cool": (0.93, 1.0, 1.1)},
    "lunar": {"window": 0.8, "gray": 1.0, "haze": 0.0, "exposure": 0.8, "cool": (1, 1, 1)},
}


def tint(rgb, alpha, light, base):
    look = LOOK[light]
    src_im = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float64)
    src_w = np.mean([src_im[y0:y1, x0:x1].reshape(-1, 3).mean(0) for x0, y0, x1, y1 in SRC_WALL_BOXES], axis=0)
    tx0, ty0, tx1, ty1 = TOWER_DOME_BOX
    dst_w = 0.5 * white_stats(base, WALL_BOX) + 0.5 * base[ty0:ty1, tx0:tx1].reshape(-1, 3).mean(0)
    gain = dst_w / src_w
    if light == "lunar":
        gain = np.full(3, gain.mean())
    out = rgb * gain * look["exposure"] * np.array(look["cool"])
    # amber glow of the windows: keep a share of the original brightness so lit arches stay lit
    sat = rgb.max(-1) - rgb.min(-1)
    glow = np.clip((sat - 90) / 90.0, 0, 1) * (luminance(rgb) > 110)
    glow_rgb = rgb * (0.55 + 0.45 * (dst_w.mean() / 255.0))
    out = out * (1 - look["window"] * glow[..., None]) + glow_rgb * look["window"] * glow[..., None]
    # windows in a light where the compound's own windows are not glowing: pull the amber toward warm grey
    dull = (1 - look["window"]) * glow
    grey = luminance(out)[..., None] * np.array([1.02, 0.97, 0.88])
    out = out * (1 - 0.6 * dull[..., None]) + grey * 0.6 * dull[..., None]
    if look["gray"]:
        out = np.repeat(luminance(out)[..., None], 3, axis=-1)
    # a touch of the hill's air (the building is far up the slope): mix toward the base's local mean colour
    if look["haze"]:
        ys, xs = np.nonzero(alpha > 0.5)
        local = base[ys.min():ys.max() + 1, xs.min():xs.max() + 1].reshape(-1, 3).mean(0)
        out = out * (1 - look["haze"]) + local * look["haze"]
    return np.clip(out, 0, 255)


def main():
    rgb0, a0 = cut_out()
    rgb_f, alpha_f = place(rgb0, a0)
    alpha_f = alpha_f * (1 - tower_mask())  # the minaret stays in front of the hall
    boxes = {}
    OUT.mkdir(parents=True, exist_ok=True)
    for light, path in BASES.items():
        base = np.asarray(Image.open(path).convert("RGB"))
        rgb = tint(rgb_f, alpha_f, light, base)
        rgba = np.dstack([rgb, alpha_f * 255]).round().astype(np.uint8)
        rgba[rgba[..., 3] == 0, :3] = 0
        Image.fromarray(rgba, "RGBA").save(OUT / f"{light}.webp", lossless=True, quality=100, method=6)
        ys, xs = np.nonzero(alpha_f > 0)
        boxes[light] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
    (OUT / "box.json").write_text(json.dumps({"frame": [1024, 1024], "box_x0y0x1y1": boxes["day"]}, indent=2) + "\n")
    print("layer box (x0,y0,x1,y1):", boxes["day"], "all lights identical:", len({tuple(v) for v in boxes.values()}) == 1)


if __name__ == "__main__":
    main()
