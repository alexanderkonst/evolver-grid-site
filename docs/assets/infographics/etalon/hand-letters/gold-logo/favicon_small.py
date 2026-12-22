"""Row 26, judge FAIL round 3, fix 2: the favicon at 16 and 32 px. The files were already transparent (alpha 0 at every corner),
but at 16 px the soft, textured I read as a blur and on a white tab as a pale smudge. Small sizes get a hinted cut of the same
hand silhouette (gold-i.png, nothing redrawn):
  1. the silhouette grows a little so the stem holds two pixels at 16 px;
  2. alpha is snapped to hard edges (one antialias step at most), so no pale fringe;
  3. the leaf texture, which is noise at this size, becomes a flat bright gold, light at the top and deeper at the foot;
  4. a one-pixel deep-gold rim (#6b4508) on the outer edge keeps the shape on a white tab; the gold inside keeps it on a dark one.
Writes favicon-16x16.png, favicon-32x32.png, favicon.ico (16, 32, 48). 180 / 192 / 512 stay the textured cut from export_site.py.
Proof sheet: icons-v9/favicon-16-32-512-before-after.png.  Run from this folder:  python3 favicon_small.py"""
import numpy as np, cv2
from PIL import Image
ROOT = "../../../../../.."
src = Image.open("gold-i.png").convert("RGBA")
A = np.array(src).astype(np.float32) / 255
TOP, FOOT, RIM = np.array([250, 219, 128]), np.array([206, 150, 52]), np.array([107, 69, 8])

def small(n, grow, pad):
    al = A[..., 3]
    k = max(1, round(src.height * grow)); st = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k + 1, 2 * k + 1))
    sil = cv2.dilate((al > 0.3).astype(np.float32), st)
    ys, xs = np.where(sil > 0); sil = sil[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    s = n * (1 - 2 * pad); sc = min(s / sil.shape[1], s / sil.shape[0])
    w, h = max(1, round(sil.shape[1] * sc)), max(1, round(sil.shape[0] * sc))
    a = cv2.resize(sil, (w, h), interpolation=cv2.INTER_AREA)
    a = np.where(a < 0.33, 0.0, np.where(a > 0.62, 1.0, 0.6))          # hard edge, one AA step
    t = np.linspace(0, 1, h)[:, None, None]
    col = np.broadcast_to(TOP * (1 - t) + FOOT * t, (h, w, 3)).copy()
    solid = (a >= 1.0).astype(np.uint8)
    inner = cv2.erode(solid, np.ones((3, 3), np.uint8))
    edge = (a > 0) & (inner == 0)
    if n <= 32: col[edge] = RIM * 0.55 + col[edge] * 0.45
    canvas = np.zeros((n, n, 4), np.float32)
    x0, y0 = (n - w) // 2, (n - h) // 2
    canvas[y0:y0 + h, x0:x0 + w, :3] = col; canvas[y0:y0 + h, x0:x0 + w, 3] = a * 255
    return Image.fromarray(canvas.clip(0, 255).astype(np.uint8), "RGBA")

f16, f32, f48 = small(16, 0.028, 0.0), small(32, 0.016, 0.03), small(48, 0.012, 0.04)
f16.save(f"{ROOT}/public/favicon-16x16.png", optimize=True)
f32.save(f"{ROOT}/public/favicon-32x32.png", optimize=True)
f48.save(f"{ROOT}/public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=[f32, f16])
print("saved 16, 32, ico")
