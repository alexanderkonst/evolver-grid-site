"""The three background pictures around the dial (Clock D, L-2, issue #782): A moonlit night, B full-moon light, C pearl.

Sasha (2026-12-19): «три версии темы картинки которые окружают циферблат». They replace the three CSS gradients of `src/lib/clockStage.ts`
(same colours and the same soft moonlight field behind the dial, mockup `bioclock-stage-v1.jpg`), and add what a gradient cannot: soft cloud
banks drifting across the field and, on the night, a few faint stars, like the sky in the etalon picture. Smooth by design (no fine detail to
blur when a 3x screen stretches it); a ±1 level dither keeps the gradient from banding. Seeded, so a rerun gives the same files.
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

# the CSS gradients they replace: ellipse radii as a share of the box, centre y, colour stops (position along the radius, #rrggbb)
THEMES = {
    "a": dict(r=0.85, cy=0.46, stops=[(0, "#46537a"), (0.42, "#252d4a"), (1, "#0c101f")], cloud=0.05, tint=(0.62, 0.70, 1.0), stars=True),
    "b": dict(r=0.85, cy=0.46, stops=[(0, "#f4f0e2"), (0.38, "#cfd2d8"), (0.78, "#7d88a3"), (1, "#4a5470")], cloud=0.07, tint=(1.0, 1.0, 1.0), stars=False),
    "c": dict(r=0.90, cy=0.46, stops=[(0, "#fbf8f3"), (0.45, "#ece7df"), (1, "#cfc9c4")], cloud=0.04, tint=(1.0, 0.98, 0.95), stars=False),
}
# (name, aspect w:h, widths). The largest is rendered, the others are Lanczos-reduced from it.
SHAPES = {"land": (8, 5, (1600, 2880)), "port": (1, 2, (800, 1400))}


def hex_rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], dtype=np.float64)


def clouds(rng, w, h):
    """Soft horizontal cloud banks in [-1, 1]: smoothed noise at three scales, stretched along x, wrapped (FFT), resized to w x h."""
    gw, gh = 640, max(64, int(640 * h / w))
    acc = np.zeros((gh, gw))
    for sx, sy, amp in ((70, 14, 0.6), (30, 7, 0.3), (12, 3, 0.1)):
        white = rng.standard_normal((gh, gw))
        fy = np.fft.fftfreq(gh)[:, None]
        fx = np.fft.fftfreq(gw)[None, :]
        k = np.exp(-2 * np.pi**2 * ((sx * fx) ** 2 + (sy * fy) ** 2))
        n = np.real(np.fft.ifft2(np.fft.fft2(white) * k))
        acc += amp * n / n.std()
    acc /= acc.std() * 2.2
    img = Image.fromarray(((np.clip(acc, -1, 1) + 1) * 127.5).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(img, dtype=np.float64) / 127.5 - 1


def render(theme, cfg, aspect, width, seed):
    rng = np.random.default_rng(seed)
    w = width
    h = round(width * aspect[1] / aspect[0])
    y, x = np.mgrid[0:h, 0:w].astype(np.float64)
    d = np.sqrt(((x / w - 0.5) / cfg["r"]) ** 2 + ((y / h - cfg["cy"]) / cfg["r"]) ** 2)
    pos = [p for p, _ in cfg["stops"]]
    cols = [hex_rgb(c) for _, c in cfg["stops"]]
    img = np.stack([np.interp(d, pos, [c[i] for c in cols]) for i in range(3)], axis=-1)
    # cloud banks: lighter and darker streaks, strongest away from the dial's glow, tinted like the sky
    c = clouds(rng, w, h)[..., None]
    strength = 0.45 + 0.55 * np.clip(d, 0, 1)[..., None]
    img = img * (1 + cfg["cloud"] * c * strength) + 10 * cfg["cloud"] * c * strength * np.array(cfg["tint"])
    if cfg["stars"]:
        layer = np.zeros((h, w))
        n = int(w * h / 14000)
        sx = rng.uniform(0, w, n)
        sy = rng.uniform(0, h, n)
        sb = rng.uniform(0.25, 1.0, n) ** 2.2
        rad = max(1.0, w / 1600)
        for px, py, b in zip(sx, sy, sb):
            x0, x1, y0, y1 = int(px - 4 * rad), int(px + 4 * rad) + 1, int(py - 4 * rad), int(py + 4 * rad) + 1
            if x0 < 0 or y0 < 0 or x1 > w or y1 > h:
                continue
            gy, gx = np.mgrid[y0:y1, x0:x1]
            layer[y0:y1, x0:x1] += b * np.exp(-((gx - px) ** 2 + (gy - py) ** 2) / (2 * (0.6 * rad) ** 2))
        # fade the stars toward the dial's glow so they never sit behind the clock
        layer *= np.clip(d, 0, 1) ** 1.5
        img = img + 260 * layer[..., None] * np.array([0.95, 0.97, 1.0])
    img = img + rng.standard_normal((h, w, 1)) * 0.6  # dither: no banding in the smooth field
    return Image.fromarray(np.clip(img, 0, 255).round().astype(np.uint8))


for seed, (theme, cfg) in enumerate(THEMES.items()):
    for shape, (aw, ah, widths) in SHAPES.items():
        big = render(theme, cfg, (aw, ah), max(widths), 7100 + seed * 10 + (shape == "port"))
        for wd in widths:
            im = big if wd == big.width else big.resize((wd, round(wd * ah / aw)), Image.LANCZOS)
            path = OUT / f"stage-{theme}-{shape}-{wd}.webp"
            im.save(path, quality=72, method=6)
            print(path.name, im.size, path.stat().st_size)
