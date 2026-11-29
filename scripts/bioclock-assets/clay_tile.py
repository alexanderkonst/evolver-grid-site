"""Seamless plain-clay tiles for the Biologic Clock (Crisp v1: geometry is vector, material is texture).

The old tiles were 384 px renders of the whole dial with the Moon and Week grooves baked in (straight-edged dark blocks, upscaled).
These are groove-free, 1024 px, seamless (the noise is built in the Fourier domain, so it wraps), and are drawn 1:1 by CSS
(`background-size: 512px` for 2x screens). The grooves, their inner shadow and lip are SVG arcs in BiologicClock.tsx.

    python3 -m venv /tmp/venv && /tmp/venv/bin/pip install pillow numpy
    /tmp/venv/bin/python scripts/bioclock-assets/clay_tile.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parents[2] / "public/assets/equilibrium/clay"
SIZE = 1024
# (mean colour measured on the old tiles' open clay, low-frequency std, fine-grain std)
FINISHES = {
    "moonlit": ((81, 88, 104), 2.6, 1.1),
    "wheel": ((149, 139, 130), 4.2, 1.6),
    "dry": ((154, 145, 134), 3.6, 1.5),
}


def band_noise(rng, sigma_px):
    """Zero-mean, unit-std noise that wraps at the edges, smoothed at about `sigma_px`."""
    white = rng.standard_normal((SIZE, SIZE))
    fy = np.fft.fftfreq(SIZE)[:, None]
    fx = np.fft.fftfreq(SIZE)[None, :]
    gauss = np.exp(-2 * (np.pi * sigma_px) ** 2 * (fx**2 + fy**2))
    out = np.real(np.fft.ifft2(np.fft.fft2(white) * gauss))
    return out / out.std()


for seed, (name, (mean, low, grain)) in enumerate(FINISHES.items()):
    rng = np.random.default_rng(2611 + seed)
    field = 0.55 * band_noise(rng, 60) + 0.3 * band_noise(rng, 18) + 0.15 * band_noise(rng, 5)
    field = field / field.std() * low + band_noise(rng, 0.8) * grain
    img = np.stack([np.clip(mean[c] + field * (1 + (c == 0) * 0.05), 0, 255) for c in range(3)], axis=-1)
    Image.fromarray(img.round().astype(np.uint8)).save(OUT / f"clay-{name}.webp", quality=80, method=6)
    print(name, (OUT / f"clay-{name}.webp").stat().st_size)
