"""T190 · Your site is your AI's console. Text from T190.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, r = 540, c.body_top + 330, 250
    pts = F.ring_pts(cx, cy, r, len(t["pages"]))
    c.poly(pts + [pts[0]], K.SILVER, 110, 1.4)
    for (x, y), s in zip(pts, t["pages"]):
        c.ln([(cx, cy), (x, y)], K.SILVER, 80, 1.2)
    F.orb_word(c, cx, cy, 82, t["center"], 32, glow=130)
    for (x, y), s in zip(pts, t["pages"]):
        c.orb(x, y, 30, glow=55)
        with c.labels():
            if abs(x - cx) < 5:
                K.name(c, x, y - 82 if y < cy else y + 42, s, size=30, maxw=240)
            elif x > cx:
                K.name(c, x + 46, y - 20, s, align="left", size=30, maxw=240)
            else:
                K.name(c, x - 46, y - 20, s, align="right", size=30, maxw=240)
    with c.labels():
        K.note(c, cx, cy + r + 110, t["loop"], size=22, color=K.BLUSH, maxw=420)
    return c
