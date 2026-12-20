"""Row 26: cut the gold marks (gold-ya/i/yo.png from build_gold.py) into the site files.
Header marks -> src/assets/brand/gold-mark-<lang>.webp; favicon set, app icons -> public/; share image -> public/opengraph-image-v6.png.
Run from this folder after build_gold.py:  python3 export_site.py"""
from PIL import Image, ImageFilter
import numpy as np
ROOT = "../../../../../.."
M = {k: Image.open(f"gold-{k}.png").convert("RGBA") for k in ("ya", "i", "yo")}
LANG = {"ru": "ya", "en": "i", "es": "yo"}

def square(im, n, pad):
    s = n * (1 - 2 * pad); sc = min(s / im.width, s / im.height)
    r = im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS)
    if n <= 48: r = r.filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=0))   # keep the thin parts crisp at 16 px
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

# share image: three marks, one row, one height, on the theme navy (#041a2f); no text
W, H, h, gap = 1200, 630, 330, 70
og = Image.new("RGB", (W, H), (4, 26, 47))
yy, xx = np.mgrid[0:H, 0:W]; d = np.hypot((xx - W / 2) / (W * 0.62), (yy - H / 2) / (H * 0.75))
shade = np.clip(1.0 - 0.45 * d ** 2, 0.55, 1.0)[..., None]
og = Image.fromarray((np.array(og) * shade + np.array([6, 18, 30]) * (1 - shade)).astype(np.uint8)).convert("RGBA")
row = [M[k].resize((round(M[k].width * h / M[k].height), h), Image.LANCZOS) for k in ("ya", "i", "yo")]
x = (W - (sum(r.width for r in row) + gap * 2)) // 2
for r in row:
    og.alpha_composite(r, (x, (H - h) // 2)); x += r.width + gap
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
