"""A07 · Disagreement is often about lenses, not facts. A photo figure (issue #607): five dew drops on a thread, one moon in each.
All text comes from A07.card.yaml (labels are in spec.text; lint counts them apart)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

DROPS = ((150, 500), (295, 513), (462, 513), (640, 518), (847, 522))   # the drops' centres, smallest to largest, in photo px
TOPS = (452, 452, 449, 444, 430)                                       # the top edge of each drop, in photo px
BOTTOMS = (546, 566, 580, 596, 616)                                    # the bottom edge of each drop, in photo px


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 790
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.80, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    with c.labels():
        # «Same moon» over all five drops: a thin bar with a tick down to each drop
        by = at((0, 385))[1]
        lx, rx = at((DROPS[0][0], 0))[0], at((DROPS[-1][0], 0))[0]
        c.ln([(lx, by), (rx, by)], K.SILVER, 170, 1.6)
        for (dx, _), top in zip(DROPS, TOPS):
            x, ty = at((dx, top))
            c.ln([(x, by), (x, ty - 22)], K.SILVER, 170, 1.6)
        mx = at((DROPS[2][0], 0))[0]
        K.tag(c, mx, by - 62, t["moon"], align="center", tsize=44, maxw=300)
        # «one lens» under the smallest drop, «upgraded sense-making» under the largest
        sx, sy = at((DROPS[0][0], BOTTOMS[0]))
        K.note(c, sx, sy + 20, t["first"], size=30, maxw=200)
        ex, ey = at((DROPS[-1][0], BOTTOMS[-1]))
        K.note(c, ex - 40, ey + 20, t["last"], size=30, maxw=320)
    return c
