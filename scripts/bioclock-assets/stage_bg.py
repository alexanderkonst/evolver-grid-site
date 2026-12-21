"""The three background pictures around the dial (Clock D, L-2, issue #782; redrawn for the judge's FAIL of 2026-12-20): A moonlit night, B full-moon light, C pearl dunes.

Sasha (2026-12-19): «три версии темы картинки которые окружают циферблат». The first build was three smooth gradients with faint cloud streaks; the judge saw
«a flat pale gradient, not three background pictures». These are pictures: each has a sky, a light source, and a landscape of layered ridges that fade into haze, so
that the strips of the stage on either side of the dial (and above and below it on a phone) show something at once, even at 390 px.

  A  moonlit night     deep navy sky, a milky-way band, 300+ stars (a few bright ones with a soft cross flare), three dark ridges.
  B  full-moon light   the etalon picture's own light: blue-grey dusk, a full moon with a halo low on the left, moonlit cloud banks, slate-blue ridges. (Moonlit clay)
  C  pearl dunes       warm pearl sky, a pale low sun, three soft dune ridges in warm taupe, a mist band. (Wheel clay)

Smooth edges, no fine texture to blur on a 3x screen; a ±1 level dither keeps the gradients from banding. Seeded: a rerun gives the same files.
Not on the Village (its map is the background): only the stage `/equilibrium` and the product `/build/equilibrium` draw them.

    python3 -m venv /tmp/venv && /tmp/venv/bin/pip install pillow numpy
    /tmp/venv/bin/python scripts/bioclock-assets/stage_bg.py

Files: public/assets/equilibrium/stage/stage-<a|b|c>-<land|port>-<width>.webp (landscape 8:5, portrait 1:2; two widths each, a `w` srcset).
"""
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parents[2] / "public/assets/equilibrium/stage"
OUT.mkdir(parents=True, exist_ok=True)

# (name, aspect w:h, widths). The largest is rendered, the others are Lanczos-reduced from it.
SHAPES = {"land": (8, 5, (1600, 2880)), "port": (1, 2, (800, 1400))}


def hex_rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], dtype=np.float64)


def ramp(t, stops):
    """Colour along `t` (array in 0..1): stops = [(position, '#rrggbb'), ...]."""
    pos = [p for p, _ in stops]
    cols = [hex_rgb(c) for _, c in stops]
    return np.stack([np.interp(t, pos, [c[i] for c in cols]) for i in range(3)], axis=-1)


def smooth_noise_2d(rng, w, h, sx, sy):
    """Gaussian-filtered noise (FFT), unit variance, resized to w x h. sx, sy = blur sizes in cells of a 640-wide grid."""
    gw, gh = 640, max(64, int(640 * h / w))
    white = rng.standard_normal((gh, gw))
    fy = np.fft.fftfreq(gh)[:, None]
    fx = np.fft.fftfreq(gw)[None, :]
    k = np.exp(-2 * np.pi**2 * ((sx * fx) ** 2 + (sy * fy) ** 2))
    n = np.real(np.fft.ifft2(np.fft.fft2(white) * k))
    n = n / n.std()
    img = Image.fromarray(((np.clip(n / 3, -1, 1) + 1) * 127.5).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return (np.asarray(img, dtype=np.float64) / 127.5 - 1) * 3


def fbm_1d(rng, n, octaves=6, persistence=0.55, base=3):
    """A ridge profile in 0..1 (fractal noise along x)."""
    x = np.linspace(0, 1, n)
    acc = np.zeros(n)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        cells = base * 2**o
        pts = rng.standard_normal(cells + 3)
        # cubic-ish interpolation between random points
        xi = x * cells
        i0 = np.floor(xi).astype(int)
        f = xi - i0
        f = f * f * (3 - 2 * f)
        acc += amp * (pts[i0] * (1 - f) + pts[i0 + 1] * f)
        tot += amp
        amp *= persistence
    acc /= tot
    acc = (acc - acc.min()) / (acc.max() - acc.min() + 1e-9)
    return acc


def ridge(img, rng, y, x, h, base_y, amp, colour, haze_colour, haze, octaves=6, persistence=0.55, base=3, soft=1.4):
    """Paint one ridge silhouette below the profile; `haze` mixes its colour toward the sky at the horizon (distance)."""
    w = img.shape[1]
    prof = (base_y + amp * (fbm_1d(rng, w, octaves, persistence, base) - 0.5)) * h
    a = np.clip((y - prof[None, :]) / soft + 0.5, 0, 1)[..., None]
    # a little vertical fade: the ridge is lighter near its crest (haze) and darker toward the bottom
    depth = np.clip((y - prof[None, :]) / (0.22 * h), 0, 1)[..., None]
    col = hex_rgb(colour) * (1 - haze * (1 - depth)) + hex_rgb(haze_colour) * haze * (1 - depth)
    return img * (1 - a) + col * a


def stars(img, rng, w, h, density, bright, tint, fade_to=None, d=None):
    """Point stars with a soft gaussian core; `bright` big ones get a faint four-point flare. Fade toward the dial's glow (d) so none sits behind the clock."""
    layer = np.zeros((h, w))
    n = int(w * h / density)
    sx = rng.uniform(0, w, n)
    sy = rng.uniform(0, h * 0.78, n)  # sky only
    sb = rng.uniform(0.2, 1.0, n) ** 2.4
    rad = max(1.0, w / 1600)
    for px, py, b in zip(sx, sy, sb):
        x0, x1, y0, y1 = int(px - 4 * rad), int(px + 4 * rad) + 1, int(py - 4 * rad), int(py + 4 * rad) + 1
        if x0 < 0 or y0 < 0 or x1 > w or y1 > h:
            continue
        gy, gx = np.mgrid[y0:y1, x0:x1]
        layer[y0:y1, x0:x1] += b * np.exp(-((gx - px) ** 2 + (gy - py) ** 2) / (2 * (0.7 * rad) ** 2))
    for _ in range(bright):
        px, py = rng.uniform(0.03 * w, 0.97 * w), rng.uniform(0.03 * h, 0.7 * h)
        r = rad * rng.uniform(1.2, 2.0)
        span = int(18 * r)
        x0, x1, y0, y1 = int(px - span), int(px + span) + 1, int(py - span), int(py + span) + 1
        if x0 < 0 or y0 < 0 or x1 > w or y1 > h:
            continue
        gy, gx = np.mgrid[y0:y1, x0:x1]
        core = np.exp(-((gx - px) ** 2 + (gy - py) ** 2) / (2 * (1.1 * r) ** 2))
        flare = np.exp(-np.abs(gx - px) / (9 * r)) * np.exp(-((gy - py) ** 2) / (2 * (0.5 * r) ** 2)) + np.exp(-np.abs(gy - py) / (9 * r)) * np.exp(-((gx - px) ** 2) / (2 * (0.5 * r) ** 2))
        layer[y0:y1, x0:x1] += 1.5 * core + 0.35 * flare
    if d is not None:
        layer *= np.clip(d, 0, 1) ** 1.2
    return img + 255 * layer[..., None] * np.array(tint)


def disc(img, rng, w, h, cx, cy, r_px, colour, halo_colour, halo_r, halo_a, maria=0.0, x=None, y=None):
    """A bright disc (the moon or the sun) with a soft halo; `maria` darkens it with soft blotches like a full moon."""
    dist = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    halo = np.exp(-((np.maximum(dist - r_px, 0) / (halo_r * r_px)) ** 1.2)) * halo_a
    img = img + halo[..., None] * hex_rgb(halo_colour)[None, None, :] * 0.0 + (hex_rgb(halo_colour) - img) * halo[..., None]
    a = np.clip((r_px - dist) / 1.5 + 0.5, 0, 1)[..., None]
    col = np.ones_like(img) * hex_rgb(colour)
    if maria > 0:
        m = smooth_noise_2d(rng, w, h, 6, 6)[..., None]
        shade = np.clip(1 - maria * np.clip(m + 0.1, 0, 1.2), 0.72, 1)
        edge = np.clip(1 - 0.35 * (dist / r_px)[..., None] ** 3, 0.6, 1)  # limb darkening
        col = col * shade * edge
    return img * (1 - a) + col * a


def render(theme, aspect, width, seed):
    rng = np.random.default_rng(seed)
    w = width
    h = round(width * aspect[1] / aspect[0])
    y, x = np.mgrid[0:h, 0:w].astype(np.float64)
    ty = y / h
    # distance from the dial's centre, as the first version's glow field (ellipse radius 0.85, centre y 0.46)
    d = np.sqrt(((x / w - 0.5) / 0.85) ** 2 + ((ty - 0.46) / 0.85) ** 2)
    horizon = 0.70  # where the ridges start

    if theme == "a":  # moonlit night
        sky = ramp(np.clip(ty / horizon, 0, 1), [(0, "#070a18"), (0.55, "#151d3b"), (1, "#34457a")])
        glow = ramp(np.clip(d, 0, 1), [(0, "#46537a"), (0.42, "#252d4a"), (1, "#0c101f")])
        img = sky * 0.55 + glow * 0.45
        # milky way: a soft diagonal band with dust
        band = np.exp(-(((x / w - 0.5) * 0.55 + (ty - 0.40) * 0.85 + 0.0) ** 2) / (2 * 0.075**2))
        dust = smooth_noise_2d(rng, w, h, 6, 3)
        mw = np.clip(band * (0.75 + 0.18 * dust), 0, 1.4)
        img = img + mw[..., None] * np.array([34, 38, 62]) * 1.15
        img = stars(img, rng, w, h, density=4200, bright=26, tint=(0.95, 0.97, 1.0), d=np.clip(d * 1.25, 0, 1))
        sky_h = hex_rgb("#34457a")
        img = ridge(img, rng, y, x, h, 0.76, 0.16, "#141c36", "#34457a", 0.55, base=3, persistence=0.5)
        img = ridge(img, rng, y, x, h, 0.83, 0.14, "#0d1329", "#2a3868", 0.35, base=4, persistence=0.55)
        img = ridge(img, rng, y, x, h, 0.92, 0.10, "#080c1c", "#1c2748", 0.15, base=5, persistence=0.55)
    elif theme == "b":  # full-moon light (the etalon picture's own)
        sky = ramp(np.clip(ty / horizon, 0, 1), [(0, "#4f5a7e"), (0.5, "#8d99b6"), (1, "#d6dbe6")])
        glow = ramp(np.clip(d, 0, 1), [(0, "#f4f0e2"), (0.38, "#cfd2d8"), (0.78, "#7d88a3"), (1, "#4a5470")])
        img = sky * 0.5 + glow * 0.5
        # moonlit cloud banks: horizontal streaks, brighter on their lower edge toward the moon
        cl = smooth_noise_2d(rng, w, h, 60, 9) * 0.65 + smooth_noise_2d(rng, w, h, 22, 5) * 0.35
        bank = np.clip(cl, -1.6, 1.6)[..., None]
        img = img * (1 + 0.11 * bank) + 16 * np.clip(bank, 0, 2) * np.array([1.0, 1.0, 0.96])
        # a few faint stars high up
        img = stars(img, rng, w, h, density=26000, bright=0, tint=(1, 1, 1), d=np.clip(d * 1.6, 0, 1) * np.clip(1 - ty / 0.5, 0, 1))
        # the full moon, low on the left, with a wide halo (it lights the clouds)
        img = disc(img, rng, w, h, 0.17 * w, 0.24 * h, 0.062 * h, "#f8f4e6", "#e4eafa", 3.5, 0.7, maria=0.14, x=x, y=y)
        img = ridge(img, rng, y, x, h, 0.76, 0.15, "#5b6788", "#cdd4e3", 0.6, base=3, persistence=0.5)
        img = ridge(img, rng, y, x, h, 0.84, 0.13, "#3f4a69", "#aab4cb", 0.4, base=4, persistence=0.55)
        img = ridge(img, rng, y, x, h, 0.93, 0.09, "#2b3452", "#7f8aa7", 0.2, base=5, persistence=0.55)
    else:  # c: pearl dunes
        sky = ramp(np.clip(ty / horizon, 0, 1), [(0, "#f6f1ea"), (0.6, "#efe8de"), (1, "#e6dccd")])
        glow = ramp(np.clip(d / 0.9, 0, 1), [(0, "#fbf8f3"), (0.45, "#ece7df"), (1, "#cfc9c4")])
        img = sky * 0.55 + glow * 0.45
        mist = smooth_noise_2d(rng, w, h, 70, 8)[..., None]
        img = img * (1 + 0.035 * mist)
        # a pale low sun, right of centre, with a warm halo
        img = disc(img, rng, w, h, 0.83 * w, 0.28 * h, 0.05 * h, "#fffaf0", "#fdeccf", 6.0, 0.5, maria=0.0, x=x, y=y)
        img = ridge(img, rng, y, x, h, 0.76, 0.07, "#d6cdc0", "#efe8de", 0.5, octaves=4, persistence=0.45, base=2)
        img = ridge(img, rng, y, x, h, 0.84, 0.08, "#c7bcae", "#e2d8c9", 0.35, octaves=4, persistence=0.45, base=3)
        img = ridge(img, rng, y, x, h, 0.93, 0.07, "#b5a999", "#cdc2b3", 0.18, octaves=4, persistence=0.45, base=3)
    img = img + rng.standard_normal((h, w, 1)) * 0.6  # dither: no banding in the smooth fields
    return Image.fromarray(np.clip(img, 0, 255).round().astype(np.uint8))


for seed, theme in enumerate(("a", "b", "c")):
    for shape, (aw, ah, widths) in SHAPES.items():
        big = render(theme, (aw, ah), max(widths), 7100 + seed * 10 + (shape == "port"))
        for wd in widths:
            im = big if wd == big.width else big.resize((wd, round(wd * ah / aw)), Image.LANCZOS)
            path = OUT / f"stage-{theme}-{shape}-{wd}.webp"
            im.save(path, quality=80, method=6)
            print(path.name, im.size, path.stat().st_size)
