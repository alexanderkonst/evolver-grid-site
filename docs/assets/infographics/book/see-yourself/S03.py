"""S03 · Map everything you can build with. Photo figure: honeycomb; capped wax, pollen and honey are the three stores.
All text comes from S03.card.yaml."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

ZONES = ((560, 130), (900, 520), (600, 780))   # capped cells (top), pollen band (right end), honey (lower), photo px
SIDES = ("left", "left", "left")


def build(spec):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 470, 800, 640, fade=(0.84, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    right = x0 + 1000 * sc
    with c.labels():
        for p, label in zip(ZONES, t["stores"]):
            zx, zy = at(p)
            c.orb(zx, zy, 8, glow=0)
            c.ln([(zx + 14, zy), (right + 12, zy)], K.SILVER, 190, 1.6)
            K.tag(c, right + 20, zy - 22, label, align="left", tsize=34, maxw=220)
    return c
