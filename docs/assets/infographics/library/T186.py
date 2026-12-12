"""T186 · A product comes alive from the technologies it carries. Text from T186.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, y = 540, c.body_top + 170
    xs = [300, 460, 620, 780]
    for x in xs:
        c.orb(x, y, 22, glow=50)
    F.lab(c, cx, y - 92, t["tech"])
    m1, m2, m3 = y + 200, y + 380, y + 600
    for x in xs:
        c.ln([(x, y + 24), (cx, m1 - 36)], K.SILVER, 120, 1.4)
    c.orb(cx, m1, 34, glow=60)
    F.lab(c, cx + 70, m1 - 30, t["steps"][0], "left")
    c.ln([(cx, m1 + 36), (cx, m2 - 44)], K.SILVER, 150, 1.6)
    c.prism(cx, m2, 6, r=44, c=K.SILVER, a=220, w=2)
    F.lab(c, cx + 80, m2 - 30, t["steps"][1], "left")
    c.ln([(cx, m2 + 46), (cx, m3 - 88)], K.SILVER, 150, 1.6)
    F.orb_word(c, cx, m3, 80, t["center"], 32, glow=130)
    F.lab(c, cx - 120, m3 - 30, t["end"], "right")
    return c
