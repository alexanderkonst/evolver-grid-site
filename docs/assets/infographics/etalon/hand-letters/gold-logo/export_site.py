"""Row 26: cut the gold marks (gold-ya/i/yo.png from build_gold.py) into the site files.
Header marks -> src/assets/brand/gold-mark-<lang>.webp; favicon set, app icons -> public/; share image -> public/opengraph-image-v6.png.
Run from this folder after build_gold.py:  python3 export_site.py"""
from PIL import Image, ImageFilter
import numpy as np
ROOT = "../../../../../.."
M = {k: Image.open(f"gold-{k}.png").convert("RGBA") for k in ("ya", "i", "yo")}
LANG = {"ru": "ya", "en": "i", "es": "yo"}

def thicken(im, frac):
    """Tiny sizes only (<= 48 px): grow the silhouette by frac of its height so the thin stem survives a 16 px grid.
    Colour is bled outward from the edge (never white), the original gold stays on top."""
    import cv2
    a = np.array(im).astype(np.float32); al = a[..., 3] / 255
    k = max(1, round(im.height * frac)); st = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k + 1, 2 * k + 1))
    pm = a[..., :3] * al[..., None]; sig = k * 1.5
    col = cv2.GaussianBlur(pm, (0, 0), sig) / np.maximum(cv2.GaussianBlur(al, (0, 0), sig), 1e-4)[..., None]
    col = np.where(al[..., None] > 0.02, a[..., :3], col)
    da = cv2.GaussianBlur(cv2.dilate((al > 0.3).astype(np.float32), st), (0, 0), 1.0)
    return Image.fromarray(np.dstack([col, np.maximum(da, al) * 255]).clip(0, 255).astype(np.uint8), "RGBA")

def square(im, n, pad):
    if n <= 48: im = thicken(im, 0.022 if n > 16 else 0.03)
    s = n * (1 - 2 * pad); sc = min(s / im.width, s / im.height)
    r = im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS)   # PIL resizes RGBA premultiplied: no halo
    c = Image.new("RGBA", (n, n), (0, 0, 0, 0)); c.alpha_composite(r, ((n - r.width) // 2, (n - r.height) // 2)); return c

# header marks: transparent, 320 px tall, webp lossless
for lang, k in LANG.items():
    im = M[k]; im = im.resize((round(im.width * 320 / im.height), 320), Image.LANCZOS)
    im.save(f"{ROOT}/src/assets/brand/gold-mark-{lang}.webp", lossless=True, quality=100, method=6)

# favicon set: the I (the root site's word)
fav = M["i"]
square(fav, 16, 0.02).save(f"{ROOT}/public/favicon-16x16.png", optimize=True)
square(fav, 32, 0.03).save(f"{ROOT}/public/favicon-32x32.png", optimize=True)
square(fav, 180, 0.08).save(f"{ROOT}/public/apple-touch-icon.png", optimize=True)
square(fav, 192, 0.08).save(f"{ROOT}/public/android-chrome-192x192.png", optimize=True)
square(fav, 512, 0.08).save(f"{ROOT}/public/android-chrome-512x512.png", optimize=True)
square(fav, 48, 0.03).save(f"{ROOT}/public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)],
                           append_images=[square(fav, 32, 0.03), square(fav, 16, 0.02)])

# share image: the three marks in one row, the site name under them, on the theme navy (#041a2f).
# It has a background on purpose: platforms paint transparency black or white at random.
from PIL import ImageDraw, ImageFont
W, H, h, gap = 1200, 630, 250, 60
og = Image.new("RGB", (W, H), (4, 26, 47))
yy, xx = np.mgrid[0:H, 0:W]; d = np.hypot((xx - W / 2) / (W * 0.62), (yy - H / 2) / (H * 0.75))
shade = np.clip(1.0 - 0.45 * d ** 2, 0.55, 1.0)[..., None]
og = Image.fromarray((np.array(og) * shade + np.array([6, 18, 30]) * (1 - shade)).astype(np.uint8)).convert("RGBA")
row = [M[k].resize((round(M[k].width * h / M[k].height), h), Image.LANCZOS) for k in ("ya", "i", "yo")]
x = (W - (sum(r.width for r in row) + gap * 2)) // 2
for r in row:
    og.alpha_composite(r, (x, 62)); x += r.width + gap
dr = ImageDraw.Draw(og); FD = f"{ROOT}/public/fonts"
name = ImageFont.truetype(f"{FD}/CormorantGaramond-Bold.ttf", 84); sub = ImageFont.truetype(f"{FD}/CormorantGaramond-Regular.ttf", 44)
def centred(txt, font, y, fill, track=0):
    w = sum(dr.textlength(c, font=font) + track for c in txt) - track; xx0 = (W - w) / 2
    for c in txt:
        dr.text((xx0, y), c, font=font, fill=fill); xx0 += dr.textlength(c, font=font) + track
centred("FIND YOUR TOP TALENT", name, 388, (244, 226, 168, 255), track=4)
dr.line([(W / 2 - 90, 524), (W / 2 + 90, 524)], fill=(212, 175, 55, 255), width=2)
centred("Productize it. Find your people.", sub, 540, (214, 205, 180, 255))
og.convert("RGB").quantize(colors=96, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).convert("RGB").save(f"{ROOT}/public/opengraph-image-v6.png", optimize=True)   # under the 300 KB share-image budget

# before / after sheet kept in the repo
B = "before"
sheet = Image.new("RGB", (760, 790), (16, 30, 52))
from PIL import ImageDraw
dr = ImageDraw.Draw(sheet)
def put(im, xy, bg=None):
    im = im.convert("RGBA")
    if bg: c = Image.new("RGBA", im.size, bg); c.alpha_composite(im); im = c
    sheet.paste(im.convert("RGB"), xy)
dr.text((20, 10), "BEFORE: orb + typed word, favicon, share image", fill=(220, 220, 220))
x = 20
for l in ("en", "ru", "es"):
    m = Image.open(f"{B}/main-lockup-{l}.webp").convert("RGBA"); bb = m.split()[3].point(lambda v: 255 if v > 40 else 0).getbbox(); m = m.crop(bb); m = m.resize((round(m.width * 80 / m.height), 80)); put(m, (x, 40), (255, 255, 255, 255)); x += m.width + 30
put(Image.open(f"{B}/android-chrome-512x512.png").resize((160, 160)), (20, 150), (16, 30, 52))
put(Image.open(f"{B}/favicon-32x32.png").resize((96, 96), Image.NEAREST), (200, 150), (16, 30, 52))
put(Image.open(f"{B}/opengraph-image-v5.png").resize((420, 220)), (320, 150))
dr.text((20, 410), "AFTER: the hand marks in gold, header (EN / RU / ES), favicon, app icon, share image", fill=(220, 220, 220))
x = 20
for l in ("en", "ru", "es"):
    m = Image.open(f"{ROOT}/src/assets/brand/gold-mark-{l}.webp").convert("RGBA"); m = m.resize((round(m.width * 80 / m.height), 80)); put(m, (x, 440), (16, 30, 52)); x += m.width + 30
put(Image.open(f"{ROOT}/public/android-chrome-512x512.png").resize((160, 160)), (20, 550), (16, 30, 52))
put(Image.open(f"{ROOT}/public/favicon-32x32.png").resize((96, 96), Image.NEAREST), (200, 550), (16, 30, 52))
put(Image.open(f"{ROOT}/public/opengraph-image-v6.png").resize((420, 220)), (320, 550))
sheet.save("after/before-after.png", optimize=True)
