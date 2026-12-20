"""uniqueness-visibility · You say who you are one step more exactly. Photo figure: a fern frond, curled tight at the stem and opening at the tip.
Was = the tight curl, Became = the opening leaves. All text comes from the card yaml; points are photo px (1024 square)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

# (photo point, key, sub key, label x/y offset from the point, align); the line meets the label's near edge
MARKS = [((690, 370), 'was', 'wases', (70, -90), 'left'), ((380, 699), 'became', 'becomes', (-125, -20), 'right')]


def build(spec):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 830, 740, fade=(0.80, 1.0), power=4)
    with c.labels():
        for pt, key, sub, (dx, dy), align in MARKS:
            px, py = x0 + pt[0] * sc, y0 + pt[1] * sc
            lx, ly = px + dx, py + dy
            c.orb(px, py, 7, glow=0)
            ex = lx - 12 if align == "left" else lx + 12
            c.ln([(px, py), (ex, ly + 20)], K.SILVER, 170, 1.4)
            K.tag(c, lx, ly, t[key], t.get(sub), align=align, tsize=34, ssize=22, maxw=300)
    return c
