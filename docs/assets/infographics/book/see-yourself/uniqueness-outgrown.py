"""uniqueness-outgrown · An old name stops fitting because you've grown. Photo figure: an empty cicada shell beside the cicada that left it.
All text comes from the card yaml; points are photo px (1024 square)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

MARKS = [((380, 600), 'old', 'olds', (-30, 210), 'center'), ((560, 330), 'now', 'nows', (170, -150), 'center')]


def build(spec):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 830, 740, fade=(0.5, 0.95), power=2)
    with c.labels():
        for pt, key, sub, (dx, dy), align in MARKS:
            px, py = x0 + pt[0] * sc, y0 + pt[1] * sc
            lx, ly = px + dx, py + dy
            c.orb(px, py, 7, glow=0)
            ey = ly + (60 if dy < 0 else -10)
            c.ln([(px, py), (lx, ey)], K.SILVER, 170, 1.4)
            K.tag(c, lx, ly, t[key], t.get(sub), align=align, tsize=34, ssize=22, maxw=300)
    return c
