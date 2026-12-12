"""T197 · Your project is a being, not a set of products. Text from T197.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy = 540, c.body_top + 420
    arc = [(cx + 300 * math.cos(math.radians(a)), cy + 300 * math.sin(math.radians(a))) for a in range(200, 341, 3)]
    c.ln(arc, K.SILVER, 140, 1.6)
    with c.labels():
        K.note(c, cx, cy - 345, t["bridge"], size=22, color=K.BLUSH, maxw=300)
    F.orb_word(c, cx, cy, 100, t["center"], 34, glow=140)
    lx, rx = cx + 300 * math.cos(math.radians(200)), cx + 300 * math.cos(math.radians(340))
    ly = cy + 300 * math.sin(math.radians(200))
    c.orb(lx, ly, 24, glow=50); c.orb(rx, ly, 24, glow=50)
    F.lab(c, lx, ly + 40, t["outside"], maxw=260)
    F.lab(c, rx, ly + 40, t["inside"], maxw=260)
    hy = cy + 330
    for x, s in ((cx - 190, t["human"]), (cx + 190, t["ai"])):
        c.orb(x, hy, 34, glow=60)
        c.ln([(x + (-1 if x < cx else 1) * 0, hy - 36), (cx + (-1 if x < cx else 1) * 64, cy + 78)], K.SILVER, 130, 1.4)
        with c.labels():
            K.name(c, x, hy + 46, s, size=30, maxw=200)
    return c
