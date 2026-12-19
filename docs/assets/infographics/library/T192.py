"""T192 · Two wholes that meet become one whole, a level up. Text from T192.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, R = 540, c.body_top + 500, 330
    top, right, left = [(cx + R * math.cos(math.radians(-90 + 120 * k)), cy + R * math.sin(math.radians(-90 + 120 * k))) for k in range(3)]
    c.poly([top, right, left, top], K.SILVER, 150, 2)
    for x0, w in ((cx - 110, t["wholes"][0]), (cx + 110, t["wholes"][1])):
        y0 = cy + 40
        tri = [(x0 + 80 * math.cos(math.radians(-90 + 120 * k)), y0 + 80 * math.sin(math.radians(-90 + 120 * k))) for k in range(3)]
        c.poly(tri + [tri[0]], K.SILVER, 190, 1.6)
        for p in tri:
            c.orb(p[0], p[1], 11, glow=0)
        with c.labels():
            K.note(c, x0, y0 + 64, w, size=20, maxw=160)
    for p in (top, right, left):
        c.orb(p[0], p[1], 26, glow=60)
    rec, tra, net = t["meet"]
    F.lab(c, top[0], top[1] - 100, rec)
    F.lab(c, right[0] - 60, right[1] + 44, tra, maxw=300)
    F.lab(c, left[0] + 60, left[1] + 44, net, maxw=300)
    return c
