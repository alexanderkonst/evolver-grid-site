"""T191 · The AI company collapses into one person. Text from T191.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy = 540, c.body_top + 380
    for k in range(24):
        a = math.radians(k * 15)
        c.dot(cx + 130 * math.cos(a), cy + 130 * math.sin(a), 3.5, K.SILVER, 200, glow=20)
    top, right, left = c.tri_split(cx, cy, 290, a=150)
    F.orb_word(c, cx, cy, 70, t["center"], 32, glow=130)
    for p in (top, right, left):
        c.orb(p[0], p[1], 26, glow=55)
    tr, dist, cap = t["circle"]
    F.lab(c, top[0], top[1] - 100, tr)
    F.lab(c, right[0], right[1] + 44, dist, maxw=300)
    F.lab(c, left[0], left[1] + 44, cap, maxw=300)
    with c.labels():
        K.note(c, cx, cy + 215, t["ring"], size=21, color=K.BLUSH, maxw=320)
    return c
