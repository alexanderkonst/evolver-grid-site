"""YO v4 geometry (Sasha 2026-12-19 04:35: «YO - это Y с углами и формой чаши грааля, а O в форме весики пайсис. Перенарисуй»).
Y = grail chalice: straight-line bowl with angles (rim tips -> bowl corners -> node), stem with a knop, foot mirrored like the bowl.
O = vesica piscis: intersection of two equal circles, centres one radius apart; leans right 12 deg (DNA 4).
Layers (DNA yo v0.2): gold core (Y), silver/electrum core (O), ink outline, counter, UV neon shadow (Y to the right, O to the left).
Locked: every vertex and angle below; free: a slight hand wobble on ink and neon edges only.
Out: yo4-clean2.png (flat RGBA, lock2 silhouette) + geom/yo4-geom.json."""
import numpy as np, cv2, json
from PIL import Image
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union
from shapely import affinity

W, H = 1200, 880
CORE = 64; INK = 20
# ---- Y as grail (coordinates in px, locked)
node = (330, 470)
bowlL, bowlR = (205, 350), (455, 350)      # bowl corners: the cup's angles
rimL, rimR = (135, 105), (525, 105)        # rim tips
knop = (330, 610)
stem_end = (330, 735)
footL, footR = (215, 800), (445, 800)      # foot mirrors the bowl
Y_lines = [LineString([rimL, bowlL, node]), LineString([rimR, bowlR, node]),
           LineString([node, stem_end]), LineString([stem_end, footL]), LineString([stem_end, footR])]
Ycore = unary_union([l.buffer(CORE / 2, join_style=2, cap_style=2) for l in Y_lines]
                    + [Polygon([(knop[0], knop[1] - 46), (knop[0] + 58, knop[1]), (knop[0], knop[1] + 46), (knop[0] - 58, knop[1])])])
# ---- O as vesica piscis
R = 370; c = (860, 450)
A = Point(c[0] - R / 2, c[1]).buffer(R, 256); B = Point(c[0] + R / 2, c[1]).buffer(R, 256)
Oout = A.intersection(B)                    # width R, height R*sqrt(3)
Oin = Oout.buffer(-CORE, join_style=2)
Oout = affinity.rotate(Oout, 12, origin=c); Oin = affinity.rotate(Oin, 12, origin=c)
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
Yink = mask(Ycore.buffer(INK, join_style=2), 2.5, 1); Oink = mask(Oout.buffer(INK), 2.5, 2) & ~mask(Oin.buffer(-INK)) if False else mask(Ocore.buffer(INK), 2.5, 2)
counter = mask(Oin.buffer(-INK))
sh = lambda m, dx, dy: np.roll(np.roll(m, dy, 0), dx, 1)
Yneon = sh(mask(Ycore.buffer(INK + 6, join_style=2), 4, 3), 30, 16)   # Y shadow falls to the right
Oneon = sh(mask(Ocore.buffer(INK + 6), 4, 4), -30, 16)                   # O shadow falls to the left
img = np.zeros((H, W, 4), np.uint8)
NEON, INKC, GOLD, SILV, CNT = (176, 255, 160), (14, 14, 16), (200, 158, 62), (214, 214, 220), (24, 26, 32)
for m, col in [(Yneon | Oneon, NEON), (Yink | Oink, INKC), (counter, CNT), (Oneon & counter, NEON), (Oc, SILV), (Yc, GOLD)]:
    img[m, :3] = col; img[m, 3] = 255
img[counter & ~(Oneon), 3] = 0                      # counter open (ground shows through)
img[counter & Oneon, :3] = NEON; img[counter & Oneon, 3] = 255   # the O's shadow seen inside the counter
Image.fromarray(img).save('yo4-clean2.png')
flat = Image.new('RGB', (W, H), (0, 0, 0)); flat.paste(Image.fromarray(img), (0, 0), Image.fromarray(img)); flat.save('geom/yo4-flat.png')
ang = lambda p, q: round(float(np.degrees(np.arctan2(q[1] - p[1], q[0] - p[0]))), 1)
json.dump({'source': 'geom_yo4.py (redrawn 2026-12-19 on Sasha: Y grail with angles, O vesica piscis)',
           'Y': {'rim': [rimL, rimR], 'bowl_corners': [bowlL, bowlR], 'node': node, 'knop': knop, 'stem_end': stem_end, 'foot': [footL, footR],
                 'angles_deg': {'rim_to_bowl_L': ang(rimL, bowlL), 'bowl_to_node_L': ang(bowlL, node), 'foot_L': ang(stem_end, footL)}},
           'O': {'vesica_R': R, 'width': R, 'height': round(R * 3 ** 0.5, 1), 'lean_deg': 12, 'centre': c},
           'shadows': {'Y': 'right', 'O': 'left'}}, open('geom/yo4-geom.json', 'w'), indent=1)
print('ok')
