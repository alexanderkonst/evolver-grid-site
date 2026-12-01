"""S01 · You're not lost. You're unnamed. Photo figure: an open geode among plain dark stones.
All text comes from S01.card.yaml."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

GEM = (480, 500)      # the crystal cavity, photo px
STONE = (760, 860)    # a plain dark stone, photo px


def build(spec):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 560, 800, 800, fade=(0.80, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    gx, gy = at(GEM)
    sx, sy = at(STONE)
    with c.labels():
        c.orb(gx, gy, 8, glow=0)
        c.ln([(gx + 10, gy - 10), (gx + 160, gy - 220), (gx + 190, gy - 220)], K.SILVER, 190, 1.6)
        K.tag(c, gx + 198, gy - 242, t["gift"], align="left", tsize=36, maxw=300)
        c.orb(sx, sy, 8, glow=0)
        c.ln([(sx, sy + 14), (sx, sy + 70)], K.SILVER, 190, 1.6)
        K.tag(c, sx, sy + 78, t["blend"], align="center", tsize=34, maxw=200)
    return c
