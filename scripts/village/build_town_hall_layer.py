#!/usr/bin/env python3
"""Row 32 slice 4: paint the Town Hall as a transparent 1024x1024 layer on each village light.

Rail (docs/specs/village/violet-haze/README.md): the existing renders are never regenerated. The building is cut out
of docs/specs/village/town-hall/town-hall-restored-v1.png, placed on the hill behind the main compound, tinted to
the light of each existing render, and saved as its own layer. Nothing outside the layer's alpha changes.

Judge fix (row 32, 2026-12-28): the first cut looked pasted. v2 softens the hard rectangular edges (leafy, noise-eroded
left/right/bottom so the jungle grows over the hall), pulls the front-on elevation into the compound's aerial perspective
(a mild keystone and vertical squash), dims it per light (moonlit lights are much darker than the daylit photo), mixes in the
air and the jungle's own colour, and lights the windows with a soft glow. Same box rule: nothing outside the layer changes.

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


# v2 (judge fix): perspective, leafy edges. Reach of the leafy erosion in frame px.
SQUASH = 0.93     # vertical foreshortening of the facade (seen from above, like the compound)
KEYSTONE = 0.04   # share of the width the base is pulled in on each side
EDGE_L, EDGE_R, EDGE_B = 28.0, 30.0, 46.0
HAZE = {"morning": "haze/morning.webp", "golden": "haze/golden.webp", "night": "haze/night.webp"}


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
    """Scale and place onto a 1024x1024 transparent frame, in the compound's aerial perspective.
    Returns float RGB (1024,1024,3) and alpha (1024,1024)."""
    h, w = alpha.shape
    # Source bbox of the silhouette -> a keystone quad on the frame: seen from above, verticals converge downward, so the
    # base is a little narrower than the roofline, and the facade is squashed vertically (foreshortened).
    sx0, sx1, sy0, sy1 = 95.0, 1010.0, 224.0, 745.0
    fx0 = ORIGIN[0]
    fy1 = ORIGIN[1]
    fw = SCALE * (sx1 - sx0)
    fh = SCALE * (sy1 - sy0) * SQUASH
    pinch = KEYSTONE * fw
    src = np.float32([[sx0, sy0], [sx1, sy0], [sx1, sy1], [sx0, sy1]])
    dst = np.float32([[fx0, fy1 - fh], [fx0 + fw, fy1 - fh], [fx0 + fw - pinch, fy1], [fx0 + pinch, fy1]])
    m = cv2.getPerspectiveTransform(src, dst)
    # premultiply so edges do not pick up the colour of removed neighbours
    out = cv2.warpPerspective(np.dstack([rgb * alpha[..., None], alpha]), m, (1024, 1024), flags=cv2.INTER_AREA)
    out_a = out[..., 3]
    out_rgb = np.where(out_a[..., None] > 1e-4, out[..., :3] / np.maximum(out_a[..., None], 1e-4), 0)
    out_a = cv2.GaussianBlur(out_a, (0, 0), 0.5)
    out_rgb = cv2.GaussianBlur(out_rgb.astype(np.float32), (0, 0), 0.4)  # the hall is far up the slope: softer than the photo
    return np.clip(out_rgb, 0, 255), np.clip(out_a, 0, 1)


def leafy(shape, seed):
    """Noise in 0..1 at leaf scale (2 and 5 px blobs): what the jungle's edge looks like."""
    rng = np.random.default_rng(seed)
    n = np.zeros(shape, np.float32)
    for sigma, wgt in ((2.0, 0.5), (5.0, 0.5)):
        f = cv2.GaussianBlur(rng.standard_normal(shape).astype(np.float32), (0, 0), sigma)
        n += wgt * f / (f.std() + 1e-6)
    n = n / n.std()
    return np.clip(0.5 + 0.28 * n, 0, 1)


def jungle_edges(alpha):
    """Erode the left, right and bottom edges with a leafy mask, so the jungle grows over the hall instead of a cut line.
    Returns the new alpha and `edge` (0 deep inside the hall .. 1 at its eroded rim) for blending in the jungle's colour."""
    a = alpha > 0.04
    ys, xs = np.nonzero(a)
    y1 = ys.max()
    h, w = alpha.shape
    X = np.arange(w)[None, :] * np.ones((h, 1))
    Y = np.arange(h)[:, None] * np.ones((1, w))
    left = np.where(a.any(1), a.argmax(1), 0)[:, None]  # leftmost opaque column per row
    right = np.where(a.any(1), w - 1 - a[:, ::-1].argmax(1), 0)[:, None]
    dl, dr, db = X - left, right - X, y1 - Y
    # round the roofline corners at the cut sides: the first rows beside the cut are eroded harder
    top = np.where(a.any(0), a.argmax(0), 0)[None, :]
    corner = 14.0 * (1 - np.clip((Y - top) / 12.0, 0, 1))
    dl, dr = dl - corner, dr - corner
    n = leafy(alpha.shape, 7)
    n2 = leafy(alpha.shape, 11)
    # reach in frame px: the left wing and right tower were cut at the photo's tree line; the base sinks into the hill
    def ramp(d, reach, noise):
        # 1 deep inside; inside the reach a leafy threshold decides, so the rim is ragged and the interior never has holes
        t = np.clip(d / reach, 0, 1)
        return np.clip((t + (noise - 0.5) * 2.2 * (1 - t) - 0.3) * 3.0, 0, 1)

    keep = np.minimum.reduce([ramp(dl, EDGE_L, n), ramp(dr, EDGE_R, n2), ramp(db, EDGE_B, n)])
    keep = cv2.GaussianBlur(keep, (0, 0), 0.5)
    out = alpha * keep
    edge = np.clip(1 - keep, 0, 1)
    edge = cv2.GaussianBlur(edge, (0, 0), 2.0)
    return out, np.clip(edge * 1.2, 0, 1)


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

# Per-light look. `window` = how much of the amber window glow stays (dusk render lit; day render not), `gray` = desaturate
# (the Lunar map is greyscale), `haze` = share of the local jungle colour mixed in (air between us and the hill),
# `shade` = how much darker the foot of the hall is than its roof (canopy shade), `bloom` = glow around lit windows.
LOOK = {
    "morning": {"window": 0.35, "gray": 0.0, "haze": 0.10, "shade": 0.15, "exposure": 0.93, "cool": (1, 1, 1), "bloom": 0.10, "contrast": 0.95},
    "day": {"window": 0.25, "gray": 0.0, "haze": 0.07, "shade": 0.15, "exposure": 0.93, "cool": (1, 1, 1), "bloom": 0.0, "contrast": 0.95},
    "golden": {"window": 0.6, "gray": 0.0, "haze": 0.05, "shade": 0.25, "exposure": 0.8, "cool": (1, 1, 1), "bloom": 0.30, "contrast": 0.93},
    "night": {"window": 1.0, "gray": 0.0, "haze": 0.12, "shade": 0.4, "exposure": 0.42, "cool": (0.88, 1.0, 1.18), "bloom": 0.45, "contrast": 1.0},
    "lunar": {"window": 1.0, "gray": 1.0, "haze": 0.10, "shade": 0.45, "exposure": 0.42, "cool": (1, 1, 1), "bloom": 0.40, "contrast": 1.0},
}


def tint(rgb, alpha, edge, light, base):
    look = LOOK[light]
    src_im = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float64)
    src_w = np.mean([src_im[y0:y1, x0:x1].reshape(-1, 3).mean(0) for x0, y0, x1, y1 in SRC_WALL_BOXES], axis=0)
    tx0, ty0, tx1, ty1 = TOWER_DOME_BOX
    dst_w = 0.5 * white_stats(base, WALL_BOX) + 0.5 * base[ty0:ty1, tx0:tx1].reshape(-1, 3).mean(0)
    gain = dst_w / src_w
    if light == "lunar":
        gain = np.full(3, gain.mean())
    ys, xs = np.nonzero(alpha > 0.05)
    y_top, y_bot = ys.min(), ys.max()
    depth = np.clip((np.arange(1024)[:, None] - y_top) / max(1, y_bot - y_top), 0, 1) * np.ones((1, 1024))
    sat = rgb.max(-1) - rgb.min(-1)
    glow = np.clip((sat - 90) / 90.0, 0, 1) * (luminance(rgb) > 110)  # the lit arches, from the photo
    glow = cv2.GaussianBlur(glow.astype(np.float32), (0, 0), 0.5)
    # wall light: matched to the compound's own walls, then exposure, then canopy shade toward the foot of the hall
    out = rgb * gain * look["exposure"] * np.array(look["cool"])
    out = out * (1 - look["shade"] * depth[..., None] ** 1.3)
    # less contrast: the hall is far and seen through air
    mean = luminance(out)[..., None]
    out = mean + (out - mean) * look["contrast"] + (1 - look["contrast"]) * 0.0
    # windows: lit where the compound's own windows are lit; dull grey-warm where they are not
    amber = np.array([255.0, 184.0, 84.0]) * (0.55 + 0.45 * (dst_w.mean() / 255.0))
    lit = np.clip(glow * look["window"], 0, 1)[..., None]
    out = out * (1 - lit) + (rgb * 0.75 + amber * 0.25) * lit
    dull = ((1 - look["window"]) * glow)[..., None]
    grey = luminance(out)[..., None] * np.array([1.02, 0.97, 0.88])
    out = out * (1 - 0.6 * dull) + grey * 0.6 * dull
    if look["gray"]:
        out = np.repeat(luminance(out)[..., None], 3, axis=-1)
        # lit windows in a greyscale world: the brightest thing on the hill
        out = out * (1 - lit) + np.array([214.0, 214.0, 208.0]) * lit
    # the air and the jungle: mix toward the colour of the hill right under each pixel, more at the rim (leaves in front)
    local = cv2.GaussianBlur(base.astype(np.float32), (0, 0), 4.0)
    mix = np.clip(look["haze"] + 0.6 * edge, 0, 0.9)[..., None] * (1 - 0.7 * glow[..., None])
    out = out * (1 - mix) + local * mix
    return np.clip(out, 0, 255), glow


def over(top_rgb, top_a, bot_rgb, bot_a):
    """Alpha-over of two straight-alpha layers (float)."""
    a = top_a + bot_a * (1 - top_a)
    rgb = (top_rgb * top_a[..., None] + bot_rgb * (bot_a * (1 - top_a))[..., None]) / np.maximum(a[..., None], 1e-6)
    return rgb, a


def bloom(glow, alpha, light, dst_w):
    """A soft warm glow round the lit windows, held inside the layer's own reach (never past the box's left edge)."""
    k = LOOK[light]["bloom"]
    if not k:
        return None
    halo = cv2.GaussianBlur(glow, (0, 0), 2.6) * 0.7 + cv2.GaussianBlur(glow, (0, 0), 1.0) * 0.4
    reach = cv2.GaussianBlur((cv2.dilate((alpha > 0.1).astype(np.uint8), np.ones((9, 9), np.uint8))).astype(np.float32), (0, 0), 2.0)
    a = np.clip(halo * k * reach, 0, 0.55)
    colour = np.array([255.0, 190.0, 100.0]) if light != "lunar" else np.array([236.0, 236.0, 232.0])
    return np.ones(a.shape + (3,)) * colour, a


def main():
    rgb0, a0 = cut_out()
    # bring the carving back: the wall is near-white and flat, so after dimming it reads as a slab; sharpen the cornices,
    # balusters and arch frames a little (source px are ~4 per frame px)
    soft = cv2.GaussianBlur(rgb0, (0, 0), 4.0)
    rgb0 = np.clip(rgb0 + 0.9 * (rgb0 - soft), 0, 255)
    rgb_f, alpha_f = place(rgb0, a0)
    alpha_f = alpha_f * (1 - tower_mask())  # the minaret stays in front of the hall
    alpha_f, edge = jungle_edges(alpha_f)
    # no floating islands: keep only the big connected piece(s) of the hall
    n, lab, stats, _ = cv2.connectedComponentsWithStats((alpha_f > 0.15).astype(np.uint8), connectivity=8)
    big = np.isin(lab, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] >= 1500])
    alpha_f = alpha_f * cv2.GaussianBlur(big.astype(np.float32), (0, 0), 1.0)
    boxes = {}
    OUT.mkdir(parents=True, exist_ok=True)
    for light, path in BASES.items():
        base = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
        haze = HAZE.get(light)
        if haze:  # the layer sits over the haze in the browser, so its air is matched to render + haze
            hz = np.asarray(Image.open(VILLAGE / haze).convert("RGBA")).astype(np.float32)
            base = base * (1 - hz[..., 3:4] / 255.0) + hz[..., :3] * hz[..., 3:4] / 255.0
        rgb, glow = tint(rgb_f, alpha_f, edge, light, base)
        b = bloom(glow * alpha_f, alpha_f, light, None)
        if b is not None:
            # bloom sits under the building in the stack, and never over the minaret or the Aether crystal
            keep_clear = 1 - tower_mask()
            keep_clear[:, :557] = 0
            b_rgb, b_a = b[0], b[1] * keep_clear
            rgb, a = over(rgb, alpha_f, b_rgb, b_a)
        else:
            a = alpha_f
        a = np.where(np.arange(1024)[None, :] < 557, 0, a)  # the Aether crystal (x 498-557) stays untouched
        rgba = np.dstack([rgb, a * 255]).round().astype(np.uint8)
        rgba[rgba[..., 3] == 0, :3] = 0
        Image.fromarray(rgba, "RGBA").save(OUT / f"{light}.webp", lossless=True, quality=100, method=6)
        ys, xs = np.nonzero(rgba[..., 3] > 0)
        boxes[light] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
    box = [min(b[0] for b in boxes.values()), min(b[1] for b in boxes.values()), max(b[2] for b in boxes.values()), max(b[3] for b in boxes.values())]
    (OUT / "box.json").write_text(json.dumps({"frame": [1024, 1024], "box_x0y0x1y1": box}, indent=2) + "\n")
    print("layer box (x0,y0,x1,y1):", box)


if __name__ == "__main__":
    main()
