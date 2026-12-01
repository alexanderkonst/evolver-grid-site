"""S02 · Your genius points toward a mission. Photo figure: a lighthouse sends one beam over the sea.
All text comes from S02.card.yaml."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

LAMP = (281, 440)       # the lit lamp, photo px
BEAM_END = (900, 330)   # far end of the beam, photo px


def build(spec):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 800, 820, fade=(0.82, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    lx, ly = at(LAMP)
    bx, by = at(BEAM_END)
    with c.labels():
        c.orb(lx, ly, 8, glow=0)
        c.ln([(lx - 14, ly), (lx - 60, ly)], K.SILVER, 190, 1.6)
        K.tag(c, lx - 68, ly - 22, t["genius"], align="right", tsize=34, maxw=200)
        c.arrow(lx + 120, ly - 34, bx - 40, by + 6, K.SILVER, 200, 2.4, head=12)
        K.tag(c, bx - 40, by - 64, t["mission"], align="center", tsize=36, maxw=300)
    return c
