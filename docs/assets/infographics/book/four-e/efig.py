"""Shared photo figure for the Four E series: one photo, labels on the form (G01 pattern)."""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402


def build(spec, points):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 800, 700, fade=(0.80, 1.0), power=4)
    with c.labels():
        for pt in points:
            (px, py), key, side = pt[:3]
            L = pt[3] if len(pt) > 3 else 60
            x, y = x0 + px * sc, y0 + py * sc
            c.orb(x, y, 8, glow=0)
            if side == "right":
                c.ln([(x + 14, y), (x + L, y)], K.SILVER, 190, 1.6)
                K.tag(c, x + L + 8, y - 22, t[key], align="left", tsize=32, maxw=240)
            elif side == "left":
                c.ln([(x - 14, y), (x - L, y)], K.SILVER, 190, 1.6)
                K.tag(c, x - L - 8, y - 22, t[key], align="right", tsize=32, maxw=240)
            elif side == "down":
                c.ln([(x, y + 14), (x, y + L)], K.SILVER, 190, 1.6)
                K.tag(c, x, y + L + 6, t[key], align="center", tsize=32, maxw=300)
            else:
                c.ln([(x, y - 14), (x, y - L)], K.SILVER, 190, 1.6)
                K.tag(c, x, y - L - 48, t[key], align="center", tsize=32, maxw=300)
    return c
