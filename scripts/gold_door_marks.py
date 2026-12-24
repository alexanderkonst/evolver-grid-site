"""Rebuild the RU and ES door marks with Python 3 and Pillow 12.1+."""
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "docs/assets/infographics/etalon/hand-letters"
DOOR = ROOT / "public/game/door"
MASKS = {"ya_ru": "ya_ru-door-round3.png", "yo_es": "yo_es-door-original.png"}


def check(mark):
    opaque = dark = green = 0
    for r, g, b, a in mark.get_flattened_data():
        if a >= 250:
            opaque += 1
            dark += max(r, g, b) < 50
        # Include the entire visible mark, even the faintest edge pixels.
        green += a > 0 and g > max(r, b)
    print(f"{dark}/{opaque} near-black ({dark / opaque:.3%}), {green} green")
    if dark / opaque >= 0.02 or green:
        raise ValueError("Door mark failed colour check")


def render(alpha):
    # Sample the broad gold stroke, excluding the dark paper around it.
    leaf = Image.open(ART / "materials/mat-gold.jpg").crop((752, 300, 832, 380))
    grain = ImageOps.autocontrast(leaf.convert("L"), cutoff=2).resize(
        alpha.size, Image.Resampling.BICUBIC
    )
    # Light the upper left of each stroke without expanding its silhouette.
    soft = alpha.filter(ImageFilter.GaussianBlur(3))
    slope = ImageChops.subtract(ImageChops.offset(soft, -2, -2),
                                ImageChops.offset(soft, 2, 2), scale=2, offset=128)
    tone = ImageChops.add(grain.point(lambda x: 64 + x * 0.6), slope, offset=-128)
    mark = ImageOps.colorize(tone, "#a4681c", "#fff1b6", mid="#dcaa4b")
    mark.putalpha(alpha)
    return mark


if __name__ == "__main__":
    for name, source in MASKS.items():
        alpha = Image.open(ART / "gold-logo/before" / source).getchannel("A")
        mark = render(alpha)
        print(name, end=" ")
        check(mark)
        mark.save(DOOR / f"{name}.png")
