"""YO v5 geometry (smooth curves; v4 = angular grail).
YO v4 geometry (Sasha 2026-12-19 04:35: «YO - это Y с углами и формой чаши грааля, а O в форме весики пайсис. Перенарисуй»).
Y = grail chalice: straight-line bowl with angles (rim tips -> bowl corners -> node), stem with a knop, foot mirrored like the bowl.
O = vesica piscis: intersection of two equal circles, centres one radius apart; leans right 12 deg (DNA 4).
Layers (DNA yo v0.2): gold core (Y), silver/electrum core (O), ink outline, counter, UV neon shadow (Y to the right, O to the left).
Locked: every vertex and angle below; free: a slight hand wobble on ink and neon edges only.
Out: yo4-clean2.png (flat RGBA, lock2 silhouette) + geom/yo5-geom.json."""
import numpy as np, cv2, json
from PIL import Image
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union
from shapely import affinity

W, H = 1200, 880
CORE = 64; INK = 20
# ---- Y as grail, v5 (Sasha 2026-12-19 12:28: «плавные линии букв, чаша передана через тип кривых, не так буквально»)
# Arms = cubic curves with a round-bottomed bowl and a slight outward flare at the rim (tulip/chalice curvature);
# stem = one gentle line that swells smoothly toward its base. No knop, no foot, no corners.
def bez(p0, p1, p2, p3, n=160):
    t = np.linspace(0, 1, n)[:, None]
    return (1-t)**3*np.array(p0) + 3*(1-t)**2*t*np.array(p1) + 3*(1-t)*t**2*np.array(p2) + t**3*np.array(p3)
def vstroke(pts, w0, w1):
    d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); nrm = np.c_[-d[:, 1], d[:, 0]]
    w = np.linspace(w0, w1, len(pts))[:, None] / 2
    return Polygon(np.r_[pts + nrm * w, (pts - nrm * w)[::-1]]).buffer(0)
node = (330, 455)
armL = bez(node, (235, 440), (150, 330), (128, 105))
armR = bez(node, (425, 440), (510, 330), (532, 105))
stem = bez(node, (330, 560), (330, 680), (330, 790))
Ycore = unary_union([vstroke(armL, 60, 70), vstroke(armR, 60, 70), vstroke(stem, 60, 96),
                     Point(node).buffer(34), Point(armL[-1]).buffer(35), Point(armR[-1]).buffer(35)]).buffer(6).buffer(-6)
rimL, rimR, bowlL, bowlR, knop, stem_end, footL, footR = tuple(armL[-1].round()), tuple(armR[-1].round()), None, None, None, tuple(stem[-1].round()), None, None
# ---- O as vesica piscis
R = 370; c = (860, 450)
A = Point(c[0] - R / 2, c[1]).buffer(R, 256); B = Point(c[0] + R / 2, c[1]).buffer(R, 256)
Oout = A.intersection(B)                    # width R, height R*sqrt(3)
Oin = Oout.buffer(-CORE, join_style=2)
# v5b: upright, no lean (Sasha 2026-12-19 14:23: «Y O должны быть вертикально симметричны, сейчас у них наклоны ненужные»)
Ocore = Oout.difference(Oin)

def mask(geom, wobble=0.0, seed=0):
    m = np.zeros((H, W), np.uint8)
    gs = getattr(geom, 'geoms', [geom])
    rng = np.random.default_rng(seed)
    for g in gs:
        pts = np.array(g.exterior.coords)
        if wobble:
            g2 = Polygon(pts).segmentize(6); pts = np.array(g2.exterior.coords)
            n = len(pts); t = np.linspace(0, 2 * np.pi, n)
            noise = sum(rng.normal() * np.sin(k * t + rng.uniform(0, 6)) for k in (3, 7, 13)) * wobble / 3
            cx, cy = pts.mean(0); v = pts - [cx, cy]; v /= np.linalg.norm(v, axis=1, keepdims=True) + 1e-6
            pts = pts + v * noise[:, None]
        cv2.fillPoly(m, [pts.astype(np.int32)], 255)
        for hole in g.interiors:
            cv2.fillPoly(m, [np.array(hole.coords).astype(np.int32)], 0)
    return m > 127

Yc, Oc = mask(Ycore), mask(Ocore)
Yink = mask(Ycore.buffer(INK), 2.5, 1); Oink = mask(Oout.buffer(INK), 2.5, 2) & ~mask(Oin.buffer(-INK)) if False else mask(Ocore.buffer(INK), 2.5, 2)
counter = mask(Oin.buffer(-INK))
sh = lambda m, dx, dy: np.roll(np.roll(m, dy, 0), dx, 1)
Yneon = sh(mask(Ycore.buffer(INK + 6), 4, 3), 0, 24)   # v5b: shadow straight down, keeps mirror symmetry
Oneon = sh(mask(Ocore.buffer(INK + 6), 4, 4), 0, 24)   # v5b: straight down
img = np.zeros((H, W, 4), np.uint8)
NEON, INKC, GOLD, SILV, CNT = (176, 255, 160), (14, 14, 16), (200, 158, 62), (214, 214, 220), (24, 26, 32)
for m, col in [(Yneon | Oneon, NEON), (Yink | Oink, INKC), (counter, CNT), (Oneon & counter, NEON), (Oc, SILV), (Yc, GOLD)]:
    img[m, :3] = col; img[m, 3] = 255
img[counter & ~(Oneon), 3] = 0                      # counter open (ground shows through)
img[counter & Oneon, :3] = NEON; img[counter & Oneon, 3] = 255   # the O's shadow seen inside the counter
Image.fromarray(img).save('yo5-clean2.png')
flat = Image.new('RGB', (W, H), (0, 0, 0)); flat.paste(Image.fromarray(img), (0, 0), Image.fromarray(img)); flat.save('geom/yo5-flat.png')
ang = lambda p, q: round(float(np.degrees(np.arctan2(q[1] - p[1], q[0] - p[0]))), 1)
json.dump({'source': 'geom_yo4.py (redrawn 2026-12-19 on Sasha: Y grail with angles, O vesica piscis)',
           'Y': {'kind': 'smooth cubic arms (round bowl, flared rim), stem swelling 60->96 px', 'node': node, 'rim': [list(map(float, rimL)), list(map(float, rimR))], 'stem_end': list(map(float, stem_end))},
           'O': {'vesica_R': R, 'width': R, 'height': round(R * 3 ** 0.5, 1), 'lean_deg': 0, 'centre': c},
           'shadows': {'Y': 'right', 'O': 'left'}}, open('geom/yo5-geom.json', 'w'), indent=1)
print('ok')
