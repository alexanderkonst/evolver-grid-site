"""YO v5 material pass in code (AI pass drifted from the locked curves): real gold / white electrum leaf photos mapped
into the locked cores, UV neon gradient mint->yellow-green bleeding violet, black ink with soft sheen, paper-grain noise.
In: yo5-clean2.png (flat locked layers). Out: render/yo5-v5.png (RGB on black, same frame) for lock2.py."""
import numpy as np, cv2
from PIL import Image
R = '/workspace/projects/abdff68f-de7f-4ff3-a1d5-885e0f760cfe/'
f = np.array(Image.open('yo5-clean2.png').convert('RGBA')); H, W = f.shape[:2]
rgb = f[..., :3].astype(int); al = f[..., 3] > 0
def near(c, t=30): return al & (np.abs(rgb - c).sum(2) < t)
gold, silv, neon, ink = near((200, 158, 62)), near((214, 214, 220)), near((176, 255, 160)), near((14, 14, 16))
def tex(path, rot=0):
    t = np.array(Image.open(path).convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
    return np.rot90(t, rot) if rot else t
G = tex('refs/tex-gold-leaf.png'); E = tex('refs/tex-electrum-leaf.png')
E = np.clip(E * 1.02, 0, 1)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
g = (xx / W * 0.6 + yy / H * 0.4)[..., None]
N = (1 - g) * np.array([0.80, 1.0, 0.86]) + g * np.array([0.84, 1.0, 0.55])
rng = np.random.default_rng(5); grain = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.2)[..., None]
out = np.zeros((H, W, 3), np.float32)
out[neon] = N[neon]
# violet bleed at neon edges
edge = cv2.GaussianBlur(neon.astype(np.float32), (0, 0), 5); bleed = np.clip((1 - edge) * neon, 0, 1)[..., None]
out = out * (1 - bleed * 0.8) + np.array([0.62, 0.45, 0.95]) * bleed * 0.8 * neon[..., None]
sheen = cv2.GaussianBlur(ink.astype(np.float32), (0, 0), 3)
out[ink] = (np.array([0.05, 0.05, 0.06]) + (1 - sheen[ink])[:, None] * 0.12)
for m, T in [(gold, G), (silv, E)]:
    sh = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 6)[..., None]   # leaf darkens toward its edge
    out[m] = (T * (0.75 + 0.25 * sh))[m]
out = np.clip(out + grain * 0.025 * al[..., None], 0, 1)
Image.fromarray((out * 255).astype(np.uint8)).save('render/yo5-v5.png'); print('ok')
