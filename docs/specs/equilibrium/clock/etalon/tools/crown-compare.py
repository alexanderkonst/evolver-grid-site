"""Clock C (issue #781): the crown and dots, our render against Sasha's picture, per finish.
Usage: python3 crown-compare.py <picture.jpg> <crops-dir> <tag> <out.jpg>
The picture's dial is 4.425 px per viewBox unit and centred at (453.5, 962) at the crown's row (measured on the rim and the dots, see etalon/clock-c-2026-12-20.md);
a window of 40 x 40 units (x 176 … 216, y 80 … 120) is cut from it and scaled to the size of our crops (clip of the same 40 x 40 units).
Writes one row: picture | wheel | dry | moonlit, and prints a grey SSIM of each finish against the picture (a ranking, not a pass mark)."""
import sys
from PIL import Image, ImageDraw
import numpy as np

pic_path, crops, tag, out = sys.argv[1:5]
PX, CX, CY = 4.425, 453.5, 962.0
pic = Image.open(pic_path).convert("RGB")
box = (CX + (176 - 100) * PX, CY + (80 - 100) * PX, CX + (216 - 100) * PX, CY + (120 - 100) * PX)
crop = pic.crop(tuple(int(round(v)) for v in box))
names = ["wheel", "dry", "moonlit"]
ours = [Image.open(f"{crops}/crown-{tag}-{n}.png").convert("RGB") for n in names]
W, H = ours[0].size
crop = crop.resize((W, H), Image.LANCZOS)

def ssim(a, b):
    a = np.asarray(a.convert("L"), dtype=np.float64); b = np.asarray(b.convert("L"), dtype=np.float64)
    c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
    ma, mb = a.mean(), b.mean(); va, vb = a.var(), b.var(); cov = ((a - ma) * (b - mb)).mean()
    return ((2 * ma * mb + c1) * (2 * cov + c2)) / ((ma ** 2 + mb ** 2 + c1) * (va + vb + c2))

# the same, for the crown head alone (x 201 … 211, y 90 … 110) and the dots alone (x 193.5 … 200, y 90 … 110), in window units (40 x 40 = W x H px)
def sub(im, x0, x1, y0, y1):
    return im.crop((int((x0 - 176) / 40 * W), int((y0 - 80) / 40 * H), int((x1 - 176) / 40 * W), int((y1 - 80) / 40 * H)))
for name, win in (("head", (201, 211, 90, 110)), ("dots", (193.5, 200, 90, 110))):
    print(tag, name, {n: round(float(ssim(sub(crop, *win), sub(o, *win))), 3) for n, o in zip(names, ours)})

row = Image.new("RGB", (W * 4 + 30, H + 24), "white")
d = ImageDraw.Draw(row)
for i, (label, im) in enumerate([("picture", crop)] + list(zip(names, ours))):
    row.paste(im, (i * (W + 10), 24))
    d.text((i * (W + 10) + 4, 6), label, fill="black")
row.save(out, quality=90)
print(tag, {n: round(ssim(crop, o), 3) for n, o in zip(names, ours)})
