"""clients-antenna · Be the antenna. Text from the card yaml."""
from kit import vocab as K
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "adp"))
from photo_figure import place  # noqa: E402


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, w = 540, 720, 720
    x0, y0, sc = place(c, spec, t["photo"], cx, cy, w, fade=(0.70, 1.0))
    P = lambda x, y: (x0 + x * sc, y0 + y * sc)
    pts = [P(525, 530), P(660, 300), P(220, 860)]
    s = t["steps"]
    for k, (x, y) in enumerate(pts):
        c.orb(x, y, 20, glow=50, seed=k + 1)
        with c.labels():
            c.ctext(x, y - 12, str(k + 1), "sansm", 20, K.DARK, 255, maxw=40, lh=1.05)
    (x1, y1), (x2, y2), (x3, y3) = pts
    K.name(c, x1 - 175, y1 - 20, s[0]["title"], align="right", size=30, maxw=260)
    K.note(c, x1 - 175, y1 + 18, s[0]["sub"], align="right", size=20, maxw=260)
    c.ln([(x1 - 165, y1 + 2), (x1 - 24, y1 + 2)], K.SILVER, 150, 1.4)
    K.name(c, x2 + 36, y2 - 30, s[1]["title"], align="left", size=30, maxw=300)
    K.note(c, x2 + 36, y2 + 8, s[1]["sub"], align="left", size=20, maxw=300)
    K.name(c, x3, y3 + 34, s[2]["title"], size=30, maxw=360)
    K.note(c, x3, y3 + 72, s[2]["sub"], size=20, maxw=360)
    return c
