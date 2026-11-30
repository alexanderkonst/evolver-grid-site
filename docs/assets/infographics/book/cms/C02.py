"""C02 · Recognize your boundless moments, and know you're not strange. Photo figure: a sunflower head: the seed spirals are the hidden order, the glowing centre is where one dissolves. All text comes from C02.card.yaml."""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

POINTS = [((512, 250), 'order', 'upfar'), ((512, 512), 'dissolve', 'downfar')]   # (photo px, text key, label side)


def build(spec):
    t = spec.text
    c = K.card(spec)
    W = 700
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 800, W, fade=(0.80, 1.0), power=4)
    top, bot = y0 + 40 * sc, y0 + 984 * sc
    with c.labels():
        for (px, py), key, side in POINTS:
            x, y = x0 + px * sc, y0 + py * sc
            c.orb(x, y, 8, glow=0)
            if side == "right":
                c.ln([(x + 14, y), (x + 60, y)], K.SILVER, 190, 1.6)
                K.tag(c, x + 68, y - 22, t[key], align="left", tsize=32, maxw=220)
            elif side == "left":
                c.ln([(x - 14, y), (x - 60, y)], K.SILVER, 190, 1.6)
                K.tag(c, x - 68, y - 22, t[key], align="right", tsize=32, maxw=220)
            elif side == "upfar":
                c.ln([(x, y - 14), (x, top)], K.SILVER, 190, 1.6)
                K.tag(c, x, top - 50, t[key], align="center", tsize=34, maxw=320)
            elif side == "downfar":
                c.ln([(x, y + 14), (x, bot)], K.SILVER, 190, 1.6)
                K.tag(c, x, bot + 8, t[key], align="center", tsize=34, maxw=320)
            else:
                c.ln([(x, y - 14), (x, y - 60)], K.SILVER, 190, 1.6)
                K.tag(c, x, y - 108, t[key], align="center", tsize=34, maxw=260)
    return c
