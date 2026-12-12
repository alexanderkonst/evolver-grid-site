"""T193 · A relationship is a third whole with its own seasons. Text from T193.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, r = 540, c.body_top + 360, 200
    F.circle(c, cx, cy, r, a=130)
    for a0 in (-135, -45, 45, 135):
        c.arc_arrow(cx, cy, r + 0.1, a0 + 12, a0 + 78, a=170, w=1.6, head=11)
    F.orb_word(c, cx, cy, 70, t["center"], 32, glow=110)
    for x, s in ((cx - 380, t["beings"][0]), (cx + 380, t["beings"][1])):
        c.orb(x, cy, 30, glow=60)
        c.ln([(x + (32 if x < cx else -32), cy), (cx + (-r if x < cx else r), cy)], K.SILVER, 90, 1.2)
        with c.labels():
            K.note(c, x, cy + 44, s, size=22, maxw=160)
    for a, d in zip((-135, -45, 45, 135), t["seasons"]):
        x, y = cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))
        c.orb(x, y, 22, glow=50)
        lx = x + (34 if x > cx else -34)
        ly = y - 92 if y < cy else y + 30
        F.lab(c, lx, ly, d, "left" if x > cx else "right", maxw=260)
    return c
