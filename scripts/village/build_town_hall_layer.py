#!/usr/bin/env python3
"""Row 32 slice 4 (repaint v1): paint the Town Hall as a transparent 1024x1024 layer on each village light.

Rail (docs/specs/village/violet-haze/README.md): the existing renders are never regenerated. The building is cut out
of docs/specs/village/town-hall/town-hall-restored-v1.png, placed on the hill behind the main compound, repainted
to the light of each existing render, and saved as its own layer. Nothing outside the layer's alpha changes.

Judge FAIL 2026-12-28 02:50 MST (pasted, not painted). What this version does about each point:
  * hard rectangular edges    -> the walls dissolve into the jungle: the building's alpha is cut by a canopy mask
                                 that follows the crowns of the render's own jungle (its high-pass texture), with a
                                 contact shadow on the building next to it. No straight vertical or horizontal edge.
  * daylight-flat, moonlit    -> per-light exposure, tint and a light ramp (roof catches the light, lower floors fall
                                 into the jungle's shade); night/lunar are much darker and cooler than the compound.
  * front-on elevation        -> a mild perspective warp (seen from above, receding to the right) instead of a flat
                                 front view, plus aerial perspective: haze of the local air, lowered contrast, softness.
  * smeared foliage at base   -> the source's palms and trunks below the facade are not used at all; the base is hidden
                                 behind the jungle's own crowns.
  * no lit windows            -> windows are rebuilt from a clean mask, emissive with a bloom, each lit a little
                                 differently; strongest at night and on the Lunar map.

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

# Working window on the 1024 frame (the layer box is computed from the alpha, inside this).
ROI = (520, 60, 820, 260)  # x0, y0, x1, y1
SS = 3  # supersampling for the warp

# Source rectangle of the facade in the restored image, and where its corners land on the frame (perspective:
# the camera looks down from the compound, the hall recedes to the right and its lower floors sit in the jungle).
SRC_RECT = ((95, 225), (1010, 225), (1010, 745), (95, 745))  # TL, TR, BR, BL
DST_QUAD = ((560, 118), (764, 128), (764, 224), (560, 227))
# Silhouette of the building in the restored image (x, y), trees and sky left outside.
SILHOUETTE = [
    (95, 745), (95, 445), (112, 440), (112, 305), (355, 305), (360, 280), (555, 278), (560, 255), (575, 232),
    (597, 224), (620, 232), (638, 255), (640, 280), (695, 282), (700, 300), (700, 378), (790, 378), (790, 345),
    (800, 322), (840, 318), (850, 300), (870, 280), (903, 262), (930, 280), (950, 310), (1010, 322), (1010, 335),
    (950, 345), (950, 745),
]
# The minaret in front of the hall (frame coords): dome, shaft, balcony. Kept out of the layer so it stays in front.
TOWER = {
    "dome": ((681, 244), (23, 32)),  # centre, radii
    "finial": (677, 205, 687, 226),
    "shaft": (656, 250, 707, 330),
    "balcony": (640, 282, 716, 330),
}
# Where the existing compound's white walls are in the frame (dome of the main hall, balustrades), and the minaret's dome.
WALL_BOX = (480, 300, 700, 440)
TOWER_DOME_BOX = (668, 236, 696, 250)
# The restored image's own walls (dusk light): the colour the building is repainted from.
SRC_WALL_BOXES = [(420, 460, 470, 480), (120, 470, 200, 520), (430, 300, 540, 325), (570, 250, 625, 280)]

# Per-light look.
#   exposure  : overall brightness of the wall against the compound's wall (night is moonlit: far darker)
#   ramp      : how much darker the lower floors are than the roofline (the light falls on the top of the slope)
#   cool      : colour cast multiplier
#   haze      : share of the local air colour mixed in (aerial perspective: the hall is far up the slope)
#   flat      : contrast pulled toward the wall's mean (distance)
#   win       : emissive window colour (RGB 0-255), win_gain: how lit, bloom: halo strength
#   gray      : 1 = greyscale (Lunar map)
LOOK = {
    "morning": dict(exposure=0.92, ramp=0.22, cool=(1.0, 0.98, 0.97), haze=0.10, flat=0.04, win=(255, 214, 150), win_gain=0.55, bloom=0.10, gray=0),
    "day": dict(exposure=0.86, ramp=0.22, cool=(1.0, 1.0, 1.0), haze=0.10, flat=0.04, win=(255, 224, 170), win_gain=0.45, bloom=0.06, gray=0),
    "golden": dict(exposure=0.86, ramp=0.28, cool=(1.0, 0.92, 0.78), haze=0.10, flat=0.04, win=(255, 196, 112), win_gain=0.75, bloom=0.16, gray=0),
    "night": dict(exposure=0.24, ramp=0.50, cool=(0.78, 0.92, 1.18), haze=0.05, flat=0.04, win=(255, 196, 106), win_gain=1.0, bloom=0.30, gray=0),
    "lunar": dict(exposure=0.26, ramp=0.50, cool=(1, 1, 1), haze=0.05, flat=0.04, win=(255, 236, 196), win_gain=1.0, bloom=0.30, gray=1),
}


def luminance(a):
    return 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]


def smoothstep(x):
    x = np.clip(x, 0, 1)
    return x * x * (3 - 2 * x)


def fbm(shape, seed, octaves=((6, 1.0), (14, 0.55), (30, 0.3))):
    """Value noise in [0,1], blobs of ~`scale` px, for leafy irregularity."""
    rng = np.random.default_rng(seed)
    h, w = shape
    acc = np.zeros(shape, np.float32)
    tot = 0.0
    for scale, amp in octaves:
        g = rng.random((h // scale + 3, w // scale + 3)).astype(np.float32)
        acc += amp * cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)[:h, :w]
        tot += amp
    acc /= tot
    return (acc - acc.min()) / (acc.max() - acc.min())


# ---------------------------------------------------------------- source: cut the building, rebuild the windows
def cut_out():
    """Facade of the restored image as RGB + alpha + clean window mask (source size). Trees/sky/branches removed."""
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
    branch = (((lum < 135) & (sat < 75)) & (yy < 625)) | ((lum < 100) & (r >= g) & (g >= b))
    drop = (foliage | sky | branch).astype(np.uint8) * 255
    drop = cv2.dilate(drop, np.ones((3, 3), np.uint8))
    inpaint = (branch.astype(np.uint8) * 255) & cv2.bitwise_not((foliage | sky).astype(np.uint8) * 255)
    inpaint = cv2.dilate(inpaint, np.ones((5, 5), np.uint8))
    rgb = cv2.inpaint(im.astype(np.uint8), inpaint, 4, cv2.INPAINT_TELEA).astype(np.float32)
    hole = cv2.dilate((foliage | sky).astype(np.uint8) * 255, np.ones((3, 3), np.uint8))
    alpha = ((poly > 0) & (hole == 0)).astype(np.float32)
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # Windows: a clean mask of the amber arches (closed over the branches that crossed them), per-window intensity.
    amber = ((rgb[..., 0] > 170) & (rgb[..., 1] > 105) & (rgb[..., 2] < 160) & (rgb[..., 0] - rgb[..., 2] > 60)).astype(np.uint8)
    amber &= (poly > 0).astype(np.uint8)
    amber = cv2.morphologyEx(amber, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(amber, 8)
    rng = np.random.default_rng(32)
    win = np.zeros((h, w), np.float32)
    inten = np.zeros((h, w), np.float32)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] < 90:
            continue
        m = lab == i
        win[m] = 1.0
        inten[m] = rng.uniform(0.62, 1.0)  # not every window is lit the same
    # a window is part of the wall even if a branch ate its alpha
    alpha = np.maximum(alpha, cv2.erode(win, np.ones((3, 3), np.uint8)))
    # Edges: the left wall and the lower right wall end in the jungle, not in a straight line.
    xx = np.ones((h, 1)) * np.arange(w)[None, :]
    left = smoothstep((xx - 95) / 22.0)
    right = np.where(yy >= 345, smoothstep((950 - xx) / 60.0), 1.0)
    alpha = alpha * left * right
    # rows below the porch are never used (palms, plinth, steps)
    alpha = alpha * smoothstep((700 - yy) / 40.0)
    win = win * (alpha > 0.3)
    return rgb, alpha.astype(np.float32), win, inten


def warp_to_frame(rgb, alpha, win, inten):
    """Perspective-warp source layers to the frame ROI. Returns arrays at ROI size (1x), premultiplied then un-premultiplied."""
    x0, y0, x1, y1 = ROI
    src = np.array(SRC_RECT, np.float32)
    dst = (np.array(DST_QUAD, np.float32) - np.array([x0, y0], np.float32)) * SS
    m = cv2.getPerspectiveTransform(src, dst)
    size = ((x1 - x0) * SS, (y1 - y0) * SS)
    # pre-reduce the source to about the target scale to avoid aliasing, then warp
    stack = np.dstack([rgb * alpha[..., None], alpha, win, inten * win]).astype(np.float32)
    out = cv2.warpPerspective(stack, m, size, flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR)
    out = cv2.resize(out, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA)
    a = out[..., 3]
    rgb_f = np.where(a[..., None] > 1e-4, out[..., :3] / np.maximum(a[..., None], 1e-4), 0)
    return np.clip(rgb_f, 0, 255), np.clip(a, 0, 1), np.clip(out[..., 4], 0, 1), np.clip(out[..., 5], 0, 1)


def tower_mask():
    m = np.zeros((1024, 1024), np.uint8)
    (cx, cy), (rx, ry) = TOWER["dome"]
    cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 255, -1)
    for k in ("finial", "shaft", "balcony"):
        x0, y0, x1, y1 = TOWER[k]
        cv2.rectangle(m, (x0, y0), (x1, y1), 255, -1)
    m = cv2.GaussianBlur(m, (0, 0), 0.8)
    return m.astype(np.float32) / 255.0


# ---------------------------------------------------------------- canopy: the jungle in front of the hall's foot and flanks
def canopy_mask(alpha_b):
    """1 where the jungle's crowns hide the building. Shape follows the render's own crown texture (day render):
    leaf-sized clumps (hard-ish edges, not a blur) on the foot and flanks, a leafy fringe all round (roofline too),
    and a few creeper/leaf clumps across the wall."""
    x0, y0, x1, y1 = ROI
    day = np.asarray(Image.open(BASES["day"]).convert("RGB")).astype(np.float32)[y0:y1, x0:x1]
    lum = luminance(day)
    hp = lum - cv2.GaussianBlur(lum, (0, 0), 7)  # crowns: bright tops, dark gaps
    hp = np.clip(hp / (np.abs(hp).max() * 0.5 + 1e-6), -1, 1)
    hf = lum - cv2.GaussianBlur(lum, (0, 0), 2.2)  # leaf clumps
    hf = np.clip(hf / (np.abs(hf).max() * 0.45 + 1e-6), -1, 1)
    noise = fbm(lum.shape, 7) - 0.5
    noise2 = fbm(lum.shape, 21, octaves=((4, 1.0), (9, 0.7), (18, 0.4))) - 0.5
    ys, xs = np.nonzero(alpha_b > 0.4)
    top, bot = ys.min(), ys.max()
    left_e, right_e = xs.min(), xs.max()
    yy = np.arange(lum.shape[0], dtype=np.float32)[:, None] * np.ones((1, lum.shape[1]), np.float32)
    xx = np.ones((lum.shape[0], 1), np.float32) * np.arange(lum.shape[1], dtype=np.float32)[None, :]
    height = bot - top
    # bottom: from 52% of the height down, the jungle rises; the foot is fully hidden near the cut
    v_bottom = (yy - (top + 0.60 * height)) / (0.30 * height)
    # flanks: the leftmost/rightmost 14% of the width is in leaves, more so lower down
    wdt = right_e - left_e
    side = np.maximum((left_e + 0.22 * wdt - xx) / (0.22 * wdt), (xx - (right_e - 0.18 * wdt)) / (0.18 * wdt))
    v_side = side * (0.75 + 0.6 * np.clip((yy - top) / height, 0, 1))
    v = np.maximum(v_bottom, v_side)
    occ = smoothstep((v + 0.5 * hp + 0.85 * hf + 0.5 * noise) * 3.0 - 0.55)
    # leafy fringe on every edge of the building (roofline, towers, flanks): tufts poke over it
    inside = cv2.distanceTransform((alpha_b > 0.3).astype(np.uint8), cv2.DIST_L2, 3)
    edge = np.clip(1 - inside / 4.5, 0, 1)
    fringe = smoothstep((edge * 1.5 + 0.9 * hf + 0.9 * noise2 - 1.0) * 4.0)
    # creeper / leaf clumps across the wall, mostly in the lower two thirds (the photos show vines on the white walls)
    vert = np.clip((yy - top) / height, 0, 1)
    clump = smoothstep((noise2 * 1.7 + 0.18 * hf + 0.45 * vert - 0.78) * 5.0) * smoothstep((vert - 0.45) * 4)
    m = np.clip(np.maximum.reduce([occ, fringe, clump]), 0, 1)
    # leaves are opaque: sharpen to a nearly binary mask (about one pixel of anti-alias), no grey half-transparent fog
    return smoothstep((m - 0.5) * 2.6 + 0.5).astype(np.float32)


def contact_shadow(occ, reach=3.2):
    """0..1 near the canopy edge on the building side (leaves cast shade, and bounce green)."""
    d = cv2.distanceTransform((occ < 0.5).astype(np.uint8), cv2.DIST_L2, 3)
    return np.exp(-d / (reach / 2.2)).astype(np.float32)


# ---------------------------------------------------------------- per-light repaint
def white_stats(rgb, box, top=0.3):
    x0, y0, x1, y1 = box
    p = rgb[y0:y1, x0:x1].reshape(-1, 3).astype(np.float64)
    lum = p @ np.array([0.299, 0.587, 0.114])
    sat = p.max(1) - p.min(1)
    keep = sat < 70
    p, lum = p[keep], lum[keep]
    cut = np.quantile(lum, 1 - top)
    return p[lum >= cut].mean(0)


def paint(light, base, rgb, alpha, win, inten, occ, shade):
    look = LOOK[light]
    x0, y0, x1, y1 = ROI
    base_roi = base[y0:y1, x0:x1].astype(np.float64)
    h, w = alpha.shape
    # 1) wall colour: gain from the source's dusk wall to the compound's white wall in this light, then exposure/cast
    src_im = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float64)
    src_w = np.mean([src_im[b:d, a:c].reshape(-1, 3).mean(0) for a, b, c, d in SRC_WALL_BOXES], axis=0)
    tx0, ty0, tx1, ty1 = TOWER_DOME_BOX
    dst_w = 0.5 * white_stats(base, WALL_BOX) + 0.5 * base[ty0:ty1, tx0:tx1].reshape(-1, 3).mean(0)
    gain = dst_w / src_w
    if look["gray"]:
        gain = np.full(3, gain.mean())
    out = rgb.astype(np.float64) * gain * look["exposure"] * np.array(look["cool"])
    # 2) light ramp: the roofline catches the light, the lower floors fall into the jungle's shade
    ys, xs = np.nonzero(alpha > 0.4)
    top, bot = ys.min(), ys.max()
    t = np.clip((np.arange(h)[:, None] - top) / max(bot - top, 1), 0, 1) * np.ones((1, w))
    out *= (1 - look["ramp"] * t)[..., None]
    # 2b) dappled shade from the crowns above the hall (the render's own crown texture) + green bounce off the jungle
    ref = np.asarray(Image.open(BASES["day"]).convert("RGB")).astype(np.float32)[y0:y1, x0:x1]
    rl = luminance(ref)
    crown = np.clip((rl - cv2.GaussianBlur(rl, (0, 0), 6)) / (np.abs(rl - cv2.GaussianBlur(rl, (0, 0), 6)).max() * 0.5 + 1e-6), -1, 1)
    dapple = 1 - 0.16 * np.clip(-crown, 0, 1) * (0.4 + 0.6 * t)
    out *= dapple[..., None]
    lit_jungle = np.quantile(base_roi.reshape(-1, 3), 0.6, axis=0)
    out = out * (1 - 0.07 * (0.3 + t[..., None])) + lit_jungle * 0.07 * (0.3 + t[..., None])
    # 3) contact shade from the canopy: darker, toward the jungle's own dark green/blue
    jungle = np.quantile(base_roi.reshape(-1, 3), 0.25, axis=0)
    out = out * (1 - 0.38 * shade[..., None]) + jungle * 0.38 * shade[..., None]
    # half-transparent pixels (leaf gaps, feathered flanks) take the jungle's colour: no pale fog over the hill
    part = np.clip(1 - alpha, 0, 1) ** 0.7 * (alpha > 0)
    out = out * (1 - 0.6 * part[..., None]) + jungle * 0.6 * part[..., None]
    # 4) windows: emissive, each a little different, with a bloom that lands on the wall
    wcol = np.array(look["win"], np.float64)
    wl = np.clip(luminance(rgb) / 255.0, 0, 1)[..., None]
    vgrad = 0.8 + 0.4 * np.clip((np.arange(h)[:, None] - top) / max(bot - top, 1), 0, 1) * np.ones((1, w))
    detail = np.clip((wl - 0.35) / 0.5, 0, 1.0)  # source mullions/frames stay darker than the glass
    lit = (0.45 + 0.55 * detail) * vgrad[..., None] * inten[..., None] * look["win_gain"]
    lit = np.clip(lit, 0, 1)
    glass_dark = out * 0.55  # unlit glass reflects the dim wall (day/morning)
    win_rgb = glass_dark * (1 - lit) + wcol * lit
    w3 = win[..., None]
    out = out * (1 - w3) + win_rgb * w3
    bloom = cv2.GaussianBlur((win * inten).astype(np.float32), (0, 0), 2.0)[..., None] * look["bloom"] * look["win_gain"]
    out = out + wcol * bloom * 0.7 * (1 - w3)
    # 5) aerial perspective: the hall is far up the slope. Mix in the air of the local base and lower the contrast.
    sea = base_roi[0:35, 40:260].reshape(-1, 3).mean(0)  # sea / sky just above the hill
    hill = np.quantile(base_roi.reshape(-1, 3), 0.55, axis=0)
    air = 0.6 * sea + 0.4 * hill
    flat_to = np.array(out[alpha > 0.4].mean(0)) if (alpha > 0.4).any() else out.mean((0, 1))
    out = out * (1 - look["flat"]) + flat_to * look["flat"]
    hz = look["haze"] * (1 - 0.6 * win[..., None])  # glowing windows stay through the haze
    out = out * (1 - hz) + air * hz
    if look["gray"]:
        out = np.repeat(luminance(out)[..., None], 3, axis=-1)
    # 6) softness of the renders (the maps are soft, the source is sharp)
    soft = cv2.GaussianBlur(out.astype(np.float32), (0, 0), 0.45).astype(np.float64)
    return np.clip(soft, 0, 255)


def main():
    rgb0, a0, w0, i0 = cut_out()
    rgb, alpha_b, win, inten = warp_to_frame(rgb0, a0, w0, i0)
    occ = canopy_mask(alpha_b)
    shade = contact_shadow(occ) * (alpha_b > 0.02)
    alpha = alpha_b * (1 - occ)
    x0, y0, x1, y1 = ROI
    tmask = tower_mask()[y0:y1, x0:x1]
    alpha = alpha * (1 - tmask)  # the minaret stays in front of the hall
    alpha = cv2.GaussianBlur(alpha, (0, 0), 0.5)
    alpha[alpha < 0.02] = 0
    OUT.mkdir(parents=True, exist_ok=True)
    boxes = {}
    for light, path in BASES.items():
        base = np.asarray(Image.open(path).convert("RGB"))
        col = paint(light, base, rgb, alpha, win, inten, occ, shade)
        full = np.zeros((1024, 1024, 4), np.uint8)
        full[y0:y1, x0:x1, :3] = col.round().astype(np.uint8)
        full[y0:y1, x0:x1, 3] = (alpha * 255).round().astype(np.uint8)
        full[full[..., 3] == 0, :3] = 0
        Image.fromarray(full, "RGBA").save(OUT / f"{light}.webp", lossless=True, quality=100, method=6)
        ys, xs = np.nonzero(full[..., 3] > 0)
        boxes[light] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
    # one box for every light (the alpha is shared): the union, so no light can paint outside it
    ux0 = min(b[0] for b in boxes.values())
    uy0 = min(b[1] for b in boxes.values())
    ux1 = max(b[2] for b in boxes.values())
    uy1 = max(b[3] for b in boxes.values())
    (OUT / "box.json").write_text(json.dumps({"frame": [1024, 1024], "box_x0y0x1y1": [ux0, uy0, ux1, uy1]}, indent=2) + "\n")
    print("layer box (x0,y0,x1,y1):", [ux0, uy0, ux1, uy1])


if __name__ == "__main__":
    main()
