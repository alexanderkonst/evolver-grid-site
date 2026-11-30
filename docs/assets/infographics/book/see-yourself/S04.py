"""S04 · Life doesn't fail all at once. Photo figure: a dewy web with eight spokes = eight areas of life.
All text comes from S04.card.yaml."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

HUB = (512, 491)   # web hub, photo px


def build(spec):
    t = spec.text
    c = K.card(spec)
    width = 560
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 820, width, fade=(0.78, 1.0), power=2)
    ox, oy = x0 + HUB[0] * sc, y0 + HUB[1] * sc
    r = width * 0.52
    with c.labels():
        for k, label in enumerate(t["areas"]):
            a = math.radians(-90 + 45 * k)
            ux, uy = math.cos(a), math.sin(a)
            ex, ey = ox + ux * r, oy + uy * r
            if abs(ux) < 0.2:
                K.tag(c, ex, ey - (40 if uy < 0 else 4), label, align="center", tsize=32, maxw=220)
            elif ux > 0:
                K.tag(c, ex, ey - 20, label, align="left", tsize=32, maxw=200)
            else:
                K.tag(c, ex, ey - 20, label, align="right", tsize=32, maxw=200)
    return c
