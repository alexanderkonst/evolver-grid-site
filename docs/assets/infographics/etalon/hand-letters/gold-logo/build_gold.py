"""Row 26: the hand marks Я / I / YO re-rendered in the gold material (mat-gold.jpg).
Shape = each mark's own hand silhouette (v2 for Я and I; site-ready layer for YO, the version live on the door).
Nothing is redrawn. Ink band = recessed darker gold, metal strokes (gold/electrum) = raised bright gold,
neon is dropped (the logo is one material). Output: RGBA, transparent background.
Run from this folder:  python3 build_gold.py"""
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
HL = ".."
mat = np.array(Image.open(f"{HL}/materials/mat-gold.jpg").convert("RGB")).astype(np.float32) / 255

# gold tile: two foil patches of the sample that are pure gold (paper pixels replaced by the patch's median gold),
# upscaled, mirror-tiled, and mixed by low-frequency noise so no repeat or seam reads.
_hsv = cv2.cvtColor((mat * 255).astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
_gold = (_hsv[..., 1] > 90) & (_hsv[..., 2] > 110)
def _patch(cx, cy, w, h):
    p = mat[cy - h // 2:cy + h // 2, cx - w // 2:cx + w // 2].copy(); g = _gold[cy - h // 2:cy + h // 2, cx - w // 2:cx + w // 2]
    p[~g] = np.median(p[g], axis=0)
    p = cv2.resize(p, None, fx=2.5, fy=2.5, interpolation=cv2.INTER_CUBIC)
    row = np.concatenate([p, p[:, ::-1]], 1); return np.concatenate([row, row[::-1]], 0)
_A, _B = _patch(274, 146, 150, 80), _patch(520, 475, 200, 110)
def _fit(t, h, w):
    return np.tile(t, (-(-h // t.shape[0]), -(-w // t.shape[1]), 1))[:h, :w]
def texture(h, w):
    rng = np.random.default_rng(7)
    m = ndi.gaussian_filter(rng.random((h, w)).astype(np.float32), max(h, w) / 40)
    m = np.clip((m - m.min()) / (m.max() - m.min() + 1e-6) * 1.6 - 0.3, 0, 1)[..., None]
    return _fit(_A, h, w) * m + _fit(_B, h, w) * (1 - m)

def masks(rgba):
    a = rgba[..., 3].astype(np.float32) / 255
    r, g, b = [rgba[..., i].astype(np.float32) for i in range(3)]
    lum = (r + g + b) / 3
    neon = (g > r + 14) & (g > b + 4) & (lum > 120)           # UV mint / yellow-green
    solid = a > 0.5
    body = solid & ~neon
    # neon enclosed by the hand's own body (Я leg, I stem) is part of the stroke, not a halo;
    # small holes (marker gaps, the ring round the I's neon disc) are closed, real counters (Я, O) stay
    kk = 2 * max(3, rgba.shape[1] // 45) + 1
    close = cv2.morphologyEx(body.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kk, kk))) > 0
    body = body | (neon & close & solid)
    body = cv2.morphologyEx(body.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kk // 2 | 1, kk // 2 | 1))) > 0
    holes = ndi.binary_fill_holes(body) & ~body
    lab, n = ndi.label(holes); sizes = ndi.sum(holes, lab, range(1, n + 1))
    for i, sz in enumerate(sizes, 1):
        if sz < 0.012 * body.size: body[lab == i] = True
    lab, n = ndi.label(body); sizes = ndi.sum(body, lab, range(1, n + 1))
    for i, sz in enumerate(sizes, 1):
        if sz < 0.002 * body.size: body[lab == i] = False
    metal = body & (lum > 95) & ~neon                          # gold / electrum strokes
    metal = metal | (body & (r > g * 1.1) & (lum > 70))
    return body, metal

def render(rgba, out_h):
    body, metal = masks(rgba)
    body = ndi.binary_fill_holes(body) & body if False else body
    h, w = body.shape
    s = 4                                                       # soft edge via supersampling later
    dist = ndi.distance_transform_edt(body)
    rad = max(6, w // 55)
    hgt = np.clip(dist / rad, 0, 1) ** 0.6                      # rounded bevel from the silhouette
    hgt = hgt * 0.55 + ndi.gaussian_filter(metal.astype(np.float32), rad / 2.2) * 0.45   # metal sits proud
    hgt = ndi.gaussian_filter(hgt, 1.2)
    gy, gx = np.gradient(hgt * rad * 1.4)
    n = np.dstack([-gx, -gy, np.ones_like(gx)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    L = np.array([-0.55, -0.65, 0.52]); L /= np.linalg.norm(L)
    lam = np.clip(n @ L, 0, 1)
    spec = np.clip(n @ (L + [0, 0, 1]) / np.linalg.norm(L + [0, 0, 1]), 0, 1) ** 24
    tex = texture(h, w); tl = tex.mean(2, keepdims=True)
    k = (0.55 + 0.7 * lam)[..., None]
    col = tex * k * (0.78 + 0.5 * (tl - tl.mean()) / (tl.std() + 1e-3) * 0.25 + 0.22)
    col = col + spec[..., None] * np.array([1.0, 0.86, 0.5]) * (0.35 + 0.6 * tl)
    ink = (body & ~metal).astype(np.float32); ink = ndi.gaussian_filter(ink, 1.5)[..., None]
    col = col * (1 - 0.22 * ink)                                # ink band: recessed, deeper gold, same material
    # thin dark-gold edge so the shape holds on any background
    edge = np.clip(1 - dist / (rad * 0.35), 0, 1)[..., None] * (dist > 0)[..., None]
    col = col * (1 - 0.45 * edge) + edge * 0.45 * np.array([0.42, 0.28, 0.07])
    alpha = ndi.gaussian_filter(body.astype(np.float32), 0.8)
    out = np.dstack([np.clip(col, 0, 1), alpha])
    img = Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA")
    ys, xs = np.where(body); img = img.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    return img.resize((round(img.width * out_h / img.height), out_h), Image.LANCZOS)

if __name__ == "__main__":
    src = {"ya": f"{HL}/v2/ya-final2.png", "i": f"{HL}/v2/i-final2.png"}
    for k, p in src.items():
        render(np.array(Image.open(p).convert("RGBA")), 1024).save(f"gold-{k}.png")
    yo = Image.open(f"{HL}/site-ready/yo_es.png").convert("RGBA")
    yo = yo.resize((yo.width * 4, yo.height * 4), Image.LANCZOS)
    render(np.array(yo), 1024).save("gold-yo.png")
