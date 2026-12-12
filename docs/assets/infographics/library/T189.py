"""T189 · Every product that changes you is an initiation. Text from T189.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, r = 540, c.body_top + 560, 290
    n = len(t["steps"])
    ang = [180 + k * 180 / (n - 1) for k in range(n)]
    arc = [(cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))) for a in range(180, 361, 3)]
    c.ln(arc, K.SILVER, 120, 1.6)
    for k, (a, s) in enumerate(zip(ang, t["steps"])):
        x, y = cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))
        c.orb(x, y, 26, glow=55)
        c.ctext(x, y - 15, str(k + 1), "serif", 24, K.DARK, 255, maxw=40)
        lx, ly = x + 62 * math.cos(math.radians(a)), y + 62 * math.sin(math.radians(a))
        with c.labels():
            if k in (0, n - 1):
                K.name(c, x, y + 40, s, size=28, maxw=220)
            elif abs(lx - cx) < 5:
                K.name(c, lx, ly - 36, s, size=28, maxw=220)
            elif lx < cx:
                K.name(c, lx, ly - 20, s, align="right", size=28, maxw=220)
            else:
                K.name(c, lx, ly - 20, s, align="left", size=28, maxw=220)
    F.orb_word(c, cx, cy - 60, 64, t["center"], 30, glow=110)
    with c.labels():
        K.note(c, cx, cy + 30, t["after"], size=24, color=K.BLUSH, maxw=300)
    return c
