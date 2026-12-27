"""Build the one Excalibur stone (roadmap row 28, issue #873) from Sasha's own photos.

    python3 scripts/build-excalibur-stone.py

Needs Pillow, numpy and scipy (pip install pillow numpy scipy). Deterministic (fixed seed).

Inputs (docs/specs/excalibur-stone/inspiration/, Sasha 2026-12-19 and 2026-12-22):
  pyramid-stone-2.jpg  the body: the lichen boulder with the stepped pyramid carved into it
  neon-stone.jpg       the moss (top half) and the wet orange/red mineral (bottom half)
Output:
  public/excalibur/stone.webp  the boulder cut out at its true proportions, with alpha

No new imagery is invented: every pixel comes from the three photos. The moss and the mineral are
relit with the boulder's own shading (their colour, the stone's light), so all three read as one stone
in one light (judge FAIL 2026-12-26: «paint the neon into the same stone, same light as the moss»;
«set the pyramid into the rock, edge, shadow, moss over its base»).
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs/specs/excalibur-stone/inspiration"
OUT = ROOT / "public/excalibur/stone.webp"

rng = np.random.default_rng(873)

# Outline of the boulder in pyramid-stone-2.jpg (1200 x 1600), traced by hand, clockwise from top left.
OUTLINE = [
    (168, 448), (200, 420), (250, 405), (330, 396), (420, 390), (520, 386), (640, 380), (760, 376),
    (840, 380), (876, 392), (888, 430), (900, 480), (925, 550), (965, 625), (1000, 700), (1035, 785),
    (1075, 850), (1110, 915), (1140, 985), (1165, 1040), (1168, 1072), (1120, 1100), (1080, 1135),
    (1060, 1175), (1030, 1215), (975, 1255), (900, 1285), (820, 1305), (720, 1322), (600, 1332),
    (500, 1332), (425, 1318), (360, 1296), (300, 1262), (240, 1228), (190, 1188), (145, 1130),
    (112, 1062), (82, 985), (58, 885), (50, 800), (56, 705), (74, 635), (98, 590), (132, 528), (155, 478),
]
# The carved pyramid (top cap to bottom step), for the mineral in its grooves and the moss over its base.
PYRAMID = [(505, 560), (680, 560), (760, 715), (830, 1010), (830, 1195), (370, 1195), (320, 1010), (400, 715)]
PYRAMID_BASE_Y = 1182


def load(name):
    return np.asarray(Image.open(SRC / name).convert("RGB"), dtype=np.float32) / 255.0


def poly_mask(points, size):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(points, fill=255)
    return np.asarray(m, dtype=np.float32) / 255.0


def noise(shape, scales=(6, 18, 48), weights=(0.25, 0.35, 0.4)):
    """Smooth multi-octave noise in 0..1, the shape of moss patches and mineral stains."""
    out = np.zeros(shape, np.float32)
    for s, w in zip(scales, weights):
        n = ndimage.gaussian_filter(rng.standard_normal(shape).astype(np.float32), s)
        n = (n - n.min()) / (n.max() - n.min() + 1e-6)
        out += w * n
    lo, hi = np.percentile(out, (1, 99))
    return np.clip((out - lo) / (hi - lo), 0, 1)


def lum(img):
    return img @ np.array([0.299, 0.587, 0.114], np.float32)


def relight(texture, stone_light, sigma=28, gain=1.0):
    """Keep the texture's own detail and colour, swap its large-scale light for the stone's.

    `stone_light` is the boulder's luminance; both are blurred at `sigma`, so only the big form (the
    rounded top catching the sky, the shaded foot) moves from the stone onto the moss and the mineral.
    One light for the whole stone.
    """
    t_low = ndimage.gaussian_filter(lum(texture), sigma) + 1e-3
    s_low = ndimage.gaussian_filter(stone_light, sigma)
    return np.clip(texture * (s_low / t_low)[..., None] * gain, 0, 1)


def saturate(img, k):
    l = lum(img)[..., None]
    return np.clip(l + (img - l) * k, 0, 1)


def tile(texture, shape, offset=(0, 0)):
    """Mirror-tile a texture crop to fill the stone canvas."""
    h, w = shape
    th, tw, _ = texture.shape
    reps = (h // th + 2, w // tw + 2)
    def flip(i, j):
        t = texture[::-1] if i % 2 else texture
        return t[:, ::-1] if j % 2 else t

    big = np.concatenate([np.concatenate([flip(i, j) for j in range(reps[1])], 1) for i in range(reps[0])], 0)
    oy, ox = offset
    return big[oy:oy + h, ox:ox + w]


def main():
    stone = load("pyramid-stone-2.jpg")
    neon = load("neon-stone.jpg")
    H, W, _ = stone.shape

    body = poly_mask(OUTLINE, (W, H))
    alpha = ndimage.gaussian_filter(ndimage.binary_erosion(body > 0.5, iterations=3).astype(np.float32), 1.6)

    shade = lum(stone)
    shade_soft = ndimage.gaussian_filter(shade, 3)
    out = stone.copy()

    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)

    # --- the pyramid sits IN the rock: find its carved grooves (long straight dark lines), deepen their shadow
    pyr_hard = poly_mask(PYRAMID, (W, H))
    pyr_zone = ndimage.binary_dilation(pyr_hard > 0.5, iterations=25).astype(np.float32)
    local = ndimage.gaussian_filter(shade, 7)
    dark = np.clip((local - shade - 0.02) / 0.08, 0, 1) * pyr_zone
    lines = np.maximum(ndimage.grey_opening(dark, size=(1, 41)), ndimage.grey_opening(dark, size=(31, 1)))
    groove = ndimage.gaussian_filter(ndimage.grey_dilation(lines, size=(3, 3)), 1.0)
    groove = np.clip(groove * 1.5, 0, 1)
    # the upper lip of each groove catches the sky, the lower lip falls in shadow: depth, not a drawing
    lip_shadow = np.clip(ndimage.shift(groove, (3, 0), order=1) - groove, 0, 1)
    lip_light = np.clip(ndimage.shift(groove, (-3, 0), order=1) - groove, 0, 1)
    out *= (1 - 0.30 * groove - 0.18 * lip_shadow)[..., None]
    out += (0.05 * lip_light)[..., None]

    # --- neon: wet orange/red/blue mineral from the neon stone, relit by the boulder's own light
    edge = ndimage.binary_dilation(body > 0.5, iterations=1) & ~ndimage.binary_erosion(body > 0.5, iterations=1)
    d_edge = ndimage.distance_transform_edt(~edge)
    n_big = noise((H, W), (8, 24, 60), (0.3, 0.35, 0.35))
    n_fine = noise((H, W), (1.5, 4, 10), (0.4, 0.35, 0.25))

    # veins: the orange-red patch, wet, inside the grooves; the groove keeps a little of its own shadow
    vein_mineral = relight(tile(neon[1050:1300, 180:680], (H, W), (37, 61)), shade, sigma=24, gain=1.3)
    vein_mineral = saturate(vein_mineral, 1.8) * (1 - 0.1 * groove)[..., None]
    low = 0.4 + 0.6 * np.clip((ys - 560) / 620, 0, 1)
    veins = groove * low * np.clip(0.35 + 0.5 * n_fine + 0.4 * n_big, 0, 1)
    # drips: from a groove the water runs a short way down the step below it
    drip_kernel = np.zeros((29, 1), np.float32)
    drip_kernel[14:, 0] = np.linspace(1, 0, 15) ** 2
    streak = ndimage.gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), (10, 1.0))
    streak = np.clip((streak - streak.mean()) / (streak.std() + 1e-6) * 0.8 - 0.5, 0, 1)
    drips = np.clip(ndimage.convolve(groove, drip_kernel, mode="constant"), 0, 1) * streak * low * 0.6
    vein_mask = ndimage.gaussian_filter(np.clip(np.maximum(veins, drips), 0, 0.95) * body, 0.5)
    out = out * (1 - vein_mask[..., None]) + vein_mineral * vein_mask[..., None]

    # foot: the boulder stands in the mineral, as the neon stone does; the real photo, placed under the stone
    foot_src = neon[1090:1450, 100:1150]
    fh, fw = 384, 1120
    foot_img = np.asarray(Image.fromarray((foot_src * 255).astype(np.uint8)).resize((fw, fh), Image.LANCZOS), np.float32) / 255
    foot = np.zeros_like(stone)
    fy0, fx0 = 1340 - fh, 50
    foot[fy0:fy0 + fh, fx0:fx0 + fw] = foot_img
    foot = saturate(relight(foot, np.maximum(shade, 0.25), sigma=36, gain=1.0), 1.25)
    # an uneven waterline: the mineral climbs higher under the pyramid, where its grooves drain
    climb = 30 + 110 * n_big + 60 * np.exp(-((xs - 600) / 170) ** 2)
    rise = np.clip((ys - 1050) / 120, 0, 1)
    foot_cover = np.clip((1 - d_edge / climb) * 6.0, 0, 1) * rise
    run_streak = ndimage.gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), (26, 3))
    run_streak = np.clip((run_streak - run_streak.mean()) / (run_streak.std() + 1e-6) * 1.2 - 0.2, 0, 1)
    run = np.clip((ys - PYRAMID_BASE_Y - 6) / 30, 0, 1) * np.exp(-((xs - 600) / 260) ** 4) * run_streak
    foot_mask = np.clip(np.maximum(foot_cover, run) * np.clip(0.5 + 1.2 * n_fine, 0, 1), 0, 0.95) * body
    foot_mask = ndimage.gaussian_filter(foot_mask, 0.9)
    # above the waterline the stone is only stained: its own grain, the mineral's colour, fading upward
    halo = np.clip(ndimage.gaussian_filter(foot_mask, 14) * 1.6 - foot_mask, 0, 0.6) * body
    stained = saturate(np.clip(foot / (lum(foot)[..., None] + 1e-3) * lum(out)[..., None], 0, 1), 1.1)
    out = out * (1 - halo[..., None]) + stained * halo[..., None]
    out = out * (1 - foot_mask[..., None]) + foot * foot_mask[..., None]

    neon_mask = np.maximum(vein_mask, foot_mask)
    wet = ndimage.gaussian_filter(neon_mask, 3)[..., None]
    out = np.clip((out - 0.5) * (1 + 0.12 * wet) + 0.5 - 0.03 * wet, 0, 1)

    # --- moss from the neon stone's top, relit by the boulder: on the crown, over the pyramid's base, in hollows
    moss_src = neon[30:470, 620:1190]  # the solid moss, top right of the photo
    moss = tile(moss_src, (H, W), offset=(11, 23))
    moss = relight(moss, shade, sigma=30, gain=0.8)
    # crown: the flat top holds moss deep, the reach is uneven (it creeps down in tongues)
    reach = 12 + 170 * n_big ** 1.5
    crown = np.clip(1 - d_edge / reach, 0, 1) * np.clip((520 - ys) / 110, 0, 1)
    # flanks: a little moss along the shaded left and right edges, low
    flank = np.clip(1 - d_edge / (20 + 80 * n_big), 0, 1) * np.clip((ys - 1050) / 150, 0, 1) * np.clip((n_big - 0.6) * 4, 0, 1)
    # pyramid base: moss has grown over the bottom step's line, up into the groove, down onto the rock
    up = 20 + 80 * n_big
    down = 20 + 80 * n_big
    dy = ys - PYRAMID_BASE_Y
    base = np.where(dy < 0, np.clip(1 + dy / up, 0, 1), np.clip(1 - dy / down, 0, 1))
    base *= np.clip(1.3 - np.abs(xs - 600) / 280, 0, 1) * np.clip((n_big - 0.12) * 3, 0, 1)
    hollows = np.clip((ndimage.gaussian_filter(shade, 20) - shade_soft - 0.04) / 0.12, 0, 1) * 0.45 * (1 - pyr_zone)
    cover = np.maximum.reduce([crown, flank, hollows])
    moss_mask = np.clip((cover * (0.45 + 0.9 * n_fine) - 0.42) * 4.0, 0, 0.96) * body
    moss_mask *= 1 - 0.6 * np.clip(neon_mask * 1.5, 0, 1)
    # the moss over the pyramid's base grows on top of everything, mineral included
    base_mask = np.clip((base * (0.45 + 0.9 * n_fine) - 0.3) * 4.0, 0, 0.96) * body
    moss_mask = np.maximum(moss_mask, base_mask)
    moss_mask = ndimage.gaussian_filter(moss_mask, 0.6)
    # moss sits on the stone: a faint shadow under its lower edge
    moss_shadow = np.clip(ndimage.shift(moss_mask, (4, 1), order=1) - moss_mask, 0, 1)
    out *= (1 - 0.25 * ndimage.gaussian_filter(moss_shadow, 1.5))[..., None]
    out = out * (1 - moss_mask[..., None]) + moss * moss_mask[..., None]

    # --- crop to the stone, add a soft contact shadow on transparent ground
    pad = 30
    y0, y1 = 376 - pad, 1332 + 50
    x0, x1 = 50 - pad, 1168 + pad
    rgb = out[y0:y1, x0:x1]
    a = alpha[y0:y1, x0:x1]
    h, w = a.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    shadow = np.exp(-(((xx - w * 0.52) / (w * 0.47)) ** 2 + ((yy - (h - 52)) / 22) ** 2)) * 0.55
    shadow = ndimage.gaussian_filter(shadow, 6)
    a_out = a + shadow * (1 - a)
    rgb_out = rgb * (a / np.maximum(a_out, 1e-4))[..., None]  # shadow pixels are black
    rgba = np.dstack([rgb_out, a_out])
    img = Image.fromarray((np.clip(rgba, 0, 1) * 255).astype(np.uint8), "RGBA")
    img = img.resize((960, round(960 * h / w)), Image.LANCZOS)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "WEBP", quality=82, method=6)
    print(OUT.relative_to(ROOT), img.size, OUT.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
