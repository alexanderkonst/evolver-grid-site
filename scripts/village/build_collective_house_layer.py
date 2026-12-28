#!/usr/bin/env python3
"""Row 33 slice 4 (repaint after the 2026-12-28 05:10 judge FAIL): the founders' Collective house, a triangular bamboo
palapa with a stone base on its own beach, as an OPAQUE transparent-background 1024x1024 layer on each village light.

Why a repaint: the first version cut the palapa out of the dusk photo (a-frame-1.jpg). The photo is a front-on silhouette
and the map is an aerial view, so the cut-out read as a dark, glassy, half-transparent overlay, clipped by the frame edge.
Now the house is painted in the map's own aerial perspective (front gable facing the camera, two thatched roof planes
going back to the ridge, stone base, arch with the blue spheres, sand apron and a beach strip along the shore), using the
photo for the design (triangle, bamboo truss, arch, blue spheres, stone base) and its palette.

Rail (docs/specs/village/violet-haze/README.md): the existing renders are never regenerated. Everything is a layer:
every pixel the house paints is opaque (alpha 255; only a 1 px antialiased edge and a soft contact shadow are partial),
and nothing outside the layer box changes (scripts/village/check_collective_house_layer.py).

Placement: the upper-left coast, left of the village and further along the shore. The house stands on land (its roof stays
clear of the sea), a strip of sand runs along the water's edge, and three small palms stand around it.

Per light: the day colours are multiplied by the light of that render, read from the render itself (its brightest pale
pixels, the white pavilions, against the day render). Night: warm uplit palms, warm glow in the arch, blue spheres lit.

Run from the repo root:  python3 scripts/village/build_collective_house_layer.py
Needs: pillow, numpy.
"""
import json
import math
import pathlib

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public/game/village/collective-house-layer"
VILLAGE = ROOT / "public/game/village"
BASES = {
    "morning": VILLAGE / "light/morning.webp",
    "day": VILLAGE / "light/day.webp",
    "golden": VILLAGE / "light/golden.webp",
    "night": VILLAGE / "map.webp",
    "lunar": VILLAGE / "lunar/map.webp",
}

SS = 4  # supersampling for the antialiased edges
FRAME = 1024
# Work window on the frame (x0, y0, x1, y1). Everything the house paints lies inside it; box.json is the tight box.
WIN = (8, 214, 262, 366)  # stops above the thatched building (y 367+); soft shadows never reach it

# House geometry (frame px). Front gable faces the camera: base L-R on the ground, apex A; the ridge goes back by D.
L, R, A = (56.0, 322.0), (140.0, 322.0), (98.0, 275.0)
D = (6.0, -17.0)
WALL_H = 9.5  # stone base band along the bottom of the gable
EAVE = 4.0  # thatch border thickness along the sloped sides of the gable
PALMS = [(44, 311, 15), (158, 316, 16), (124, 342, 12)]  # x, y, crown radius
PIN_SPOT = (round((L[0] + R[0]) / 2 / FRAME * 100, 1), round((A[1] + 22) / FRAME * 100, 1))  # for Village.tsx

# Day palette (sunlit, from the photo's thatch, bamboo, stone and the dusk spheres, lifted to daylight).
C = {
    "thatch_lit": (178, 140, 86), "thatch_shade": (118, 90, 56), "thatch_dark": (74, 55, 36),
    "ridge": (205, 172, 118), "bamboo": (214, 184, 128), "stone": (152, 128, 104), "stone_dark": (104, 86, 70),
    "interior": (52, 38, 28), "arch": (222, 214, 190), "sphere": (64, 150, 214),
    "sand": (224, 206, 162), "sand_wet": (186, 164, 124), "foam": (240, 240, 232),
    "frond": (46, 104, 52), "frond_hi": (104, 150, 70), "trunk": (96, 76, 52),
}
GLOW = {"warm": (255, 170, 80), "sphere": (96, 190, 255)}
# Night / lunar extras. `up`: warm uplight on palms, thatch and stone. `arch`: warm glow in the arch. `sphere`: spheres lit.
EXTRA = {
    "night": {"up": 1.0, "arch": 1.0, "sphere": 1.0},
    "lunar": {"up": 0.55, "arch": 0.7, "sphere": 0.6},
}


def lum(a):
    return a @ np.array([0.299, 0.587, 0.114])


def light_of(path, ref_path):
    """Per-channel light of a render against the day render: the geometric mean of (a) its brightest pale pixels in the
    white pavilions (the light on whitewash) and (b) the mean of the jungle around the house (the light on the ground
    and the thatch; at night the pavilions glow but the hillside is dark)."""
    def pale(p):
        a = np.asarray(Image.open(p).convert("RGB")).astype(np.float64)[400:670, 110:240].reshape(-1, 3)
        l = lum(a)
        return a[l >= np.quantile(l, 0.7)].mean(0)

    day = np.asarray(Image.open(ref_path).convert("RGB")).astype(np.float64)
    land = (day[..., 1] > day[..., 2] + 6)[260:420, 0:200]

    def ground(p):
        a = np.asarray(Image.open(p).convert("RGB")).astype(np.float64)[260:420, 0:200]
        return a[land].mean(0)

    return np.sqrt((pale(path) / pale(ref_path)) * (ground(path) / ground(ref_path)))


class Canvas:
    """A supersampled RGBA working window; paint() takes RGB and returns shapes' alpha via masks."""

    def __init__(self):
        self.w, self.h = (WIN[2] - WIN[0]) * SS, (WIN[3] - WIN[1]) * SS
        self.rgb = np.zeros((self.h, self.w, 3), np.float64)
        self.a = np.zeros((self.h, self.w), np.float64)

    def pt(self, p):
        return ((p[0] - WIN[0]) * SS, (p[1] - WIN[1]) * SS)

    def mask(self, draw_fn):
        m = Image.new("L", (self.w, self.h), 0)
        draw_fn(ImageDraw.Draw(m), self.pt)
        return np.asarray(m).astype(np.float64) / 255.0

    def paint(self, m, color, cover=1.0):
        c = np.asarray(color, np.float64) if np.ndim(color) == 1 else color
        k = (m * cover)[..., None]
        self.rgb = self.rgb * (1 - k) + c * k
        self.a = np.clip(self.a + m * cover * (1 - self.a), 0, 1)


def smooth_shore():
    """Water's edge y per frame x over the window (smoothed), from the day render."""
    b = np.asarray(Image.open(BASES["day"]).convert("RGB")).astype(int)
    land = (b[..., 1] > b[..., 2] + 6)  # jungle: green clearly over blue; sea sparkle and foam are not
    ys = []
    for x in range(WIN[0], WIN[2] + 1):
        run, edge = 0, None
        for yy in range(150, 380):  # first row from the top that starts 8 rows of jungle in a row
            run = run + 1 if land[yy, x] else 0
            if run >= 8:
                edge = yy - 7
                break
        ys.append(edge if edge is not None else 300)
    ys = np.array(ys, np.float64)
    ys = np.convolve(np.pad(ys, 20, mode="edge"), np.ones(41) / 41, mode="valid")
    return ys


def draw_layer(light, tint, extra, shore):
    cv = Canvas()
    rng = np.random.default_rng(33)
    yy, xx = np.mgrid[0:cv.h, 0:cv.w]
    fx, fy = xx / SS + WIN[0], yy / SS + WIN[1]  # frame coords of every working pixel

    def col(name):
        return np.clip(np.array(C[name], np.float64) * tint, 0, 255)

    up = extra["up"] if extra else 0.0
    # ---- contact shadow (sun from the upper left: it falls to the lower right), semi-transparent by nature ----
    shadow = cv.mask(lambda d, p: d.polygon([p((L[0] + 4, L[1] + 2)), p((R[0] + 20, R[1] + 4)), p((R[0] + 34, R[1] - 14)), p((L[0] + 22, L[1] - 6))], fill=255))
    shadow = np.asarray(Image.fromarray((shadow * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3 * SS))).astype(np.float64) / 255.0

    # ---- sand: an apron under the house and a strip along the water's edge ----
    sand_m = np.zeros((cv.h, cv.w))
    apron = cv.mask(lambda d, p: d.ellipse([p((36, 286)), p((162, 344))], fill=255))
    n = np.asarray(Image.fromarray((rng.random((cv.h // 14 + 2, cv.w // 14 + 2)) * 255).astype(np.uint8)).resize((cv.w, cv.h), Image.BICUBIC)).astype(np.float64) / 255.0
    apron = np.clip((apron * 2 - 1) + (n - 0.5) * 2.2, -1, 1) > 0
    sand_m = np.maximum(sand_m, apron.astype(np.float64))
    xs = np.arange(WIN[0], WIN[2] + 1)
    # a short path of sand joining the beach strip to the apron in front of the house
    conn = cv.mask(lambda d, p: d.rectangle([p((60, 250)), p((136, 300))], fill=255))
    sand_m = np.maximum(sand_m, conn)
    s0, s1 = 46, 178  # the strip runs from x 46 to x 178, tapering at both ends
    for x, y in zip(xs, shore):
        if not (s0 <= x <= s1):
            continue
        t = min((x - s0) / 26.0, (s1 - x) / 26.0, 1.0)
        width = 6 + 16 * max(t, 0.0)  # landward width of the strip at this x
        band = ((fy >= y - 1) & (fy <= y + width) & (fx >= x) & (fx < x + 1))
        sand_m[band] = 1.0
    # irregular landward edge, then antialias by blurring the supersampled mask a touch
    sand_m = np.asarray(Image.fromarray((sand_m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2 * SS))).astype(np.float64) / 255.0
    sand_m = np.clip((sand_m - 0.5) * 3 + 0.5, 0, 1)
    sand_m = sand_m * np.clip(fy - (np.interp(fx, xs, shore) - 1.0), 0, 1)  # land only: the sea is never covered
    sand_rgb = np.broadcast_to(col("sand"), (cv.h, cv.w, 3)).copy()
    grain = 1 + 0.10 * (np.asarray(Image.fromarray((rng.random((cv.h // 3 + 1, cv.w // 3 + 1)) * 255).astype(np.uint8)).resize((cv.w, cv.h), Image.BILINEAR)).astype(np.float64) / 255.0 - 0.5)[..., None]
    sand_rgb *= grain
    # wet sand and foam right at the water
    edge_y = np.interp(fx, xs, shore)
    wet = np.clip(1 - np.abs(fy - (edge_y + 2.5)) / 4.0, 0, 1)[..., None] * 0.65
    sand_rgb = sand_rgb * (1 - wet) + col("sand_wet") * wet
    foam = np.clip(1 - np.abs(fy - (edge_y - 0.5)) / 1.4, 0, 1)[..., None] * 0.7 * (fx > 24)[..., None]
    sand_rgb = sand_rgb * (1 - foam) + col("foam") * foam
    if up:
        warm = np.array(GLOW["warm"], np.float64) * 0.28 * up
        near = np.clip(1 - np.hypot((fx - 80) / 85.0, (fy - 346) / 42.0), 0, 1)[..., None]
        sand_rgb = sand_rgb + warm * near
    # jungle edge: the canopy shades the sand where it meets it (a soft dark-green fringe just outside the sand)
    fringe = np.asarray(Image.fromarray((sand_m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2 * SS))).astype(np.float64) / 255.0
    shade_in = np.clip(1 - np.asarray(Image.fromarray((sand_m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.6 * SS))).astype(np.float64) / 255.0 * 1.0, 0, 1)
    sand_rgb = sand_rgb * (1 - 0.30 * shade_in[..., None])
    cv.paint(sand_m, sand_rgb)
    edge_shadow = np.clip(fringe - sand_m, 0, 1)  # outside the sand only

    # ---- house ----
    Ld, Rd, Ad = (L[0] + D[0], L[1] + D[1]), (R[0] + D[0], R[1] + D[1]), (A[0] + D[0], A[1] + D[1])
    left_plane = cv.mask(lambda d, p: d.polygon([p(L), p(A), p(Ad), p(Ld)], fill=255))
    right_plane = cv.mask(lambda d, p: d.polygon([p(R), p(A), p(Ad), p(Rd)], fill=255))

    # Thatch texture: draw streaks along each plane's slope, clipped to the plane. The slope direction of a plane is the
    # vector from its eave corner (L or R) to the apex A, so streaks run from the ground up to the ridge.
    def streaks(mask, base_name, corner):
        img = Image.new("RGB", (cv.w, cv.h), (0, 0, 0))
        dr = ImageDraw.Draw(img)
        vx, vy = A[0] - corner[0], A[1] - corner[1]  # eave to apex (front edge of the plane)
        for _ in range(620):
            s = rng.random()  # position along the front edge
            bx, by = corner[0] + vx * s, corner[1] + vy * s
            ln = rng.uniform(0.25, 1.0)
            ex, ey = bx + D[0] * ln, by + D[1] * ln
            shade = rng.uniform(-1, 1)
            c = tuple(int(v) for v in np.clip(np.array(C[base_name], np.float64) * tint * (1 + 0.15 * shade), 0, 255))
            dr.line([cv.pt((bx, by)), cv.pt((ex, ey))], fill=c, width=int(rng.choice([2, 3, 4])))
        arr = np.asarray(img).astype(np.float64)
        inside = (mask > 0.5) & (arr.sum(-1) > 0)
        cv.rgb[inside] = arr[inside]

    cv.paint(left_plane, col("thatch_lit"))
    cv.paint(right_plane, col("thatch_shade"))
    streaks(left_plane, "thatch_lit", L)
    streaks(right_plane, "thatch_shade", R)
    # eave shadow where each plane meets the ground, and the ridge cap
    for plane, a_, b_, dark in ((left_plane, L, Ld, 0.35), (right_plane, R, Rd, 0.5)):
        line = cv.mask(lambda d, p: d.line([p(a_), p(b_)], fill=255, width=int(2.2 * SS)))
        cv.paint(line * (plane > 0.01), col("thatch_dark"), dark)
    ridge = cv.mask(lambda d, p: d.line([p(A), p(Ad)], fill=255, width=int(2.0 * SS)))
    cv.paint(ridge, col("ridge"))

    # front gable: triangle L-A-R with a thatch rim, the dark interior with the bamboo truss, the arch, the spheres
    gable = cv.mask(lambda d, p: d.polygon([p(L), p(A), p(R)], fill=255))
    cv.paint(gable, col("thatch_lit") * 0.82)
    inner = cv.mask(lambda d, p: d.polygon([p((L[0] + EAVE * 2.1, L[1] - WALL_H)), p((A[0], A[1] + EAVE * 1.8)), p((R[0] - EAVE * 2.1, R[1] - WALL_H))], fill=255))
    cv.paint(inner, col("interior"))
    # bamboo truss: crossbar, centre post, two braces, ribs fanning from the base
    bx0, bx1 = L[0] + 20, R[0] - 20
    cy = L[1] - WALL_H - 14
    truss = cv.mask(lambda d, p: (
        d.line([p((bx0, cy)), p((bx1, cy))], fill=255, width=int(1.7 * SS)),
        d.line([p((A[0], A[1] + 7)), p((A[0], cy))], fill=255, width=int(1.7 * SS)),
        d.line([p((A[0] - 18, cy - 12)), p((A[0], cy - 3)), p((A[0] + 18, cy - 12))], fill=255, width=int(1.4 * SS)),
        [d.line([p((A[0] + k * 5.0, L[1] - WALL_H)), p((A[0] + k * 9.5, cy + 1))], fill=255, width=int(1.1 * SS)) for k in (-3, -2, 2, 3)],
    ))
    cv.paint(truss, col("bamboo"), 0.9)
    # arch (pointed, open to the sea) with the light beyond it
    arch = cv.mask(lambda d, p: (
        d.rectangle([p((A[0] - 10, L[1] - WALL_H - 17)), p((A[0] + 10, L[1] - WALL_H))], fill=255),
        d.ellipse([p((A[0] - 10, L[1] - WALL_H - 27)), p((A[0] + 10, L[1] - WALL_H - 7))], fill=255),
    ))
    arch_c = col("arch")
    if extra:
        arch_c = np.clip(arch_c * (1 - 0.8 * extra["arch"]) + np.array(GLOW["warm"]) * 0.75 * extra["arch"], 0, 255)
    cv.paint(arch, arch_c)
    # blue spheres hanging in the arch
    spheres = [(A[0] - 3.5, L[1] - WALL_H - 22, 3.0), (A[0] + 3.0, L[1] - WALL_H - 17.5, 2.4), (A[0] - 1.5, L[1] - WALL_H - 13, 2.0), (A[0] + 5.5, L[1] - WALL_H - 11, 1.7)]
    sph_c = col("sphere")
    if extra:
        sph_c = np.clip(sph_c * (1 - extra["sphere"]) + np.array(GLOW["sphere"]) * extra["sphere"], 0, 255)
    for sx, sy, sr in spheres:
        m = cv.mask(lambda d, p: d.ellipse([p((sx - sr, sy - sr)), p((sx + sr, sy + sr))], fill=255))
        cv.paint(m, sph_c)
        hi = cv.mask(lambda d, p: d.ellipse([p((sx - sr * 0.55, sy - sr * 0.7)), p((sx - sr * 0.05, sy - sr * 0.2))], fill=255))
        cv.paint(hi, np.clip(sph_c * 1.35 + 25, 0, 255), 0.55)
    # stone base: the band across the bottom, with joints and a darker foot
    wall = cv.mask(lambda d, p: d.rectangle([p((L[0] + 0.5, L[1] - WALL_H)), p((R[0] - 0.5, L[1]))], fill=255))
    cv.paint(wall, col("stone"))
    stones = Image.new("RGB", (cv.w, cv.h), (0, 0, 0))
    sd = ImageDraw.Draw(stones)
    y = L[1] - WALL_H
    while y < L[1]:
        x = L[0] + rng.uniform(0, 5)
        h = rng.uniform(3.0, 4.4)
        while x < R[0]:
            w = rng.uniform(5, 10)
            shade = rng.uniform(-0.22, 0.22)
            c = tuple(int(v) for v in np.clip(np.array(C["stone"], np.float64) * tint * (1 + shade), 0, 255))
            sd.rectangle([cv.pt((x + 0.35, y + 0.3)), cv.pt((x + w - 0.35, y + h - 0.3))], fill=c)
            x += w
        y += h
    sarr = np.asarray(stones).astype(np.float64)
    cv.rgb = np.where((wall > 0.5)[..., None] & (sarr.sum(-1) > 0)[..., None], sarr, cv.rgb)
    joint = cv.mask(lambda d, p: d.line([p((L[0], L[1] - 0.4)), p((R[0], L[1] - 0.4))], fill=255, width=int(0.9 * SS)))
    cv.paint(joint * (wall > 0.5), col("stone_dark"), 0.8)
    door = cv.mask(lambda d, p: d.rectangle([p((A[0] - 9, L[1] - WALL_H + 2)), p((A[0] + 9, L[1]))], fill=255))
    cv.paint(door, col("interior"), 0.92)
    if extra and up:
        # warm light from the doorway onto the sand in front
        spill = cv.mask(lambda d, p: d.polygon([p((A[0] - 9, L[1])), p((A[0] + 9, L[1])), p((A[0] + 22, L[1] + 14)), p((A[0] - 22, L[1] + 14))], fill=255))
        spill = np.asarray(Image.fromarray((spill * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3.0 * SS))).astype(np.float64) / 255.0
        cv.paint(spill * (cv.a > 0.5), np.array(GLOW["warm"], np.float64) * 0.9, 0.3 * up)

    # ---- palms: aerial crowns of feathered fronds (a rib with leaflets on both sides), a soft shadow, a short trunk ----
    for px, py, pr in PALMS:
        sm = cv.mask(lambda d, p: d.ellipse([p((px - pr * 0.9 + 5, py - pr * 0.5 + 7)), p((px + pr * 0.9 + 5, py + pr * 0.7 + 7))], fill=255))
        sm = np.asarray(Image.fromarray((sm * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.4 * SS))).astype(np.float64) / 255.0
        shadow = np.maximum(shadow, sm * 0.9)
        tr = cv.mask(lambda d, p: d.line([p((px, py + pr * 0.15)), p((px + pr * 0.45, py + pr * 0.95))], fill=255, width=int(1.8 * SS)))
        cv.paint(tr, col("trunk"), 0.95)
        k = 8
        crown = Image.new("RGB", (cv.w, cv.h), (0, 0, 0))
        cd = ImageDraw.Draw(crown)
        for i in range(k):
            ang = 2 * math.pi * i / k + rng.uniform(-0.15, 0.15) + 0.3
            ln = pr * rng.uniform(0.85, 1.12)
            ca, sa = math.cos(ang), math.sin(ang)
            lit = 0.5 + 0.5 * math.cos(ang + 2.4)  # sun from the upper left lights the fronds that point that way
            steps = 9
            for j in range(1, steps + 1):
                t = j / steps
                droop = 0.22 * t * t * ln
                bx, by = px + ca * ln * t, py + sa * ln * t * 0.8 + droop
                lw = pr * 0.27 * math.sin(math.pi * min(t * 0.92 + 0.05, 1.0)) ** 0.7
                for sgn in (-1, 1):
                    la = ang + sgn * 0.95
                    ex, ey = bx + math.cos(la) * lw, by + math.sin(la) * lw * 0.8 + 0.25 * lw
                    f = np.clip(lit + rng.uniform(-0.2, 0.2), 0, 1)
                    fcol = col("frond") * (1 - f) + col("frond_hi") * f
                    if up:
                        near = np.clip(1 - math.hypot(bx - 98, by - 336) / 70.0, 0, 1)
                        fcol = np.clip(fcol + np.array(GLOW["warm"]) * 0.6 * up * (0.3 + 0.7 * near), 0, 255)
                    cd.line([cv.pt((bx, by)), cv.pt((ex, ey))], fill=tuple(int(v) for v in fcol), width=max(int(0.9 * SS), 2))
            tipx, tipy = px + ca * ln, py + sa * ln * 0.8 + 0.22 * ln
            cd.line([cv.pt((px, py)), cv.pt((tipx, tipy))], fill=tuple(int(v) for v in np.clip(col("frond") * 0.65, 0, 255)), width=int(0.8 * SS))
        carr = np.asarray(crown).astype(np.float64)
        has = carr.sum(-1) > 0
        cv.rgb[has] = carr[has]
        cv.a = np.where(has, 1.0, cv.a)
        hub = cv.mask(lambda d, p: d.ellipse([p((px - 1.8, py - 1.8)), p((px + 1.8, py + 1.8))], fill=255))
        cv.paint(hub, col("trunk"))

    # ---- shadow goes under everything painted so far (composite: shadow first, painted on top) ----
    sh_a = np.clip(shadow * 0.34 + edge_shadow * 0.5, 0, 0.36) * (1 - cv.a)
    # Downsample to the frame: premultiplied area average.
    pm = cv.rgb * cv.a[..., None]
    pm = pm.reshape(cv.h // SS, SS, cv.w // SS, SS, 3).mean((1, 3))
    a = cv.a.reshape(cv.h // SS, SS, cv.w // SS, SS).mean((1, 3))
    sh = sh_a.reshape(cv.h // SS, SS, cv.w // SS, SS).mean((1, 3))
    rgb = np.where(a[..., None] > 1e-4, pm / np.maximum(a[..., None], 1e-4), 0)
    # merge the shadow (black, alpha sh) below the painted pixels
    total_a = a + sh * (1 - a)
    out_rgb = np.where(total_a[..., None] > 1e-4, (rgb * a[..., None]) / np.maximum(total_a[..., None], 1e-4), 0)
    return np.clip(out_rgb, 0, 255), np.clip(total_a, 0, 1)


def to_frame(rgb, a):
    full = np.zeros((FRAME, FRAME, 4), np.uint8)
    x0, y0, x1, y1 = WIN
    block = np.dstack([rgb, a * 255]).round().astype(np.uint8)
    block[block[..., 3] < 3] = 0  # no near-invisible haze pixels
    full[y0:y1, x0:x1] = block
    return full


def main():
    shore = smooth_shore()
    boxes = {}
    OUT.mkdir(parents=True, exist_ok=True)
    day_ref = BASES["day"]
    for light, path in BASES.items():
        tint = light_of(path, day_ref)
        # keep chroma sane: the light of a render scales the day colours; never push a channel above 1.35 or under 0.12
        tint = np.clip(tint, 0.12, 1.3)
        m = tint.mean()
        cap = 0.14 if light == "morning" else 0.3  # morning's cool cast would turn the sand lilac: keep its colour near neutral
        tint = m + np.clip(tint - m, -cap, cap)
        extra = EXTRA.get(light)
        rgb, a = draw_layer(light, tint, extra, shore)
        full = to_frame(rgb, a)
        if light == "lunar":
            g = np.round(lum(full[..., :3].astype(np.float64))).astype(np.uint8)
            full[..., 0] = full[..., 1] = full[..., 2] = g
            full[full[..., 3] == 0, :3] = 0
        Image.fromarray(full, "RGBA").save(OUT / f"{light}.webp", lossless=True, quality=100, method=6)
        ys, xs = np.nonzero(full[..., 3] > 0)
        boxes[light] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
        print(f"{light:8s} tint {np.round(tint, 2)}  box {boxes[light]}")
    x0 = min(b[0] for b in boxes.values()); y0 = min(b[1] for b in boxes.values())
    x1 = max(b[2] for b in boxes.values()); y1 = max(b[3] for b in boxes.values())
    (OUT / "box.json").write_text(json.dumps({"frame": [FRAME, FRAME], "box_x0y0x1y1": [x0, y0, x1, y1]}, indent=2) + "\n")
    print("layer box (x0,y0,x1,y1):", [x0, y0, x1, y1], " pin spot (% of frame):", PIN_SPOT)


if __name__ == "__main__":
    main()
