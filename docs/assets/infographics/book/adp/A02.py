"""A02 · Growth is not building from scratch. A photo figure (issue #607): a moonbeam falls on a cracked seed.
All text comes from A02.card.yaml (labels are in spec.text; lint counts them apart)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

BEAM = (522, 118)            # the moonbeam's axis, near its top, in photo px: the signal label sits here
BEAM_END = (522, 410)        # where the arrow along the beam ends, just above the sprout
SEED = (652, 650)            # the right edge of the seed, in photo px: the other label points here


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 720
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.80, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    bx, by = at(BEAM)
    ex, ey = at(BEAM_END)
    sx, sy = at(SEED)
    with c.labels():
        # «Clear signal» on the moonbeam, an arrow running down the beam to the seed
        K.tag(c, bx, by - 22, t["signal"], align="center", tsize=38, maxw=300)
        c.arrow(bx, by + 36, ex, ey, K.SILVER, 200, 2.4, head=12)
        # «Dormant potential» at the seed
        c.ln([(sx + 14, sy), (sx + 60, sy)], K.SILVER, 190, 1.6)
        c.orb(sx + 6, sy, 8, glow=0)
        K.tag(c, sx + 72, sy - 22, t["center"], align="left", tsize=36, maxw=300)
    return c
