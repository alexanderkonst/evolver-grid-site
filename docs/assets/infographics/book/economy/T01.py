"""T01 · Progression of economic value (Pine & Gilmore). Photo figure: five stone steps, one label per step. All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

# (photo px on the step's right part, step n), lowest step first
POINTS = [((520, 800), 1), ((600, 655), 2), ((690, 535), 3), ((770, 430), 4), ((830, 335), 5)]
COL = 770   # label column, card px
ROWS = {5: 585, 4: 675, 3: 765, 2: 855, 1: 945}   # label row centre y, evenly spaced


def build(spec):
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], 410, 735, 660, fade=(0.80, 1.0), power=4)
    with c.labels():
        for (px, py), n in POINTS:
            x, y = x0 + px * sc, y0 + py * sc
            c.orb(x, y, 7, glow=0)
            ry = ROWS[n]
            c.ln([(x + 12, y), (COL - 50, y), (COL - 12, ry)], K.SILVER, 190, 1.6)
            ny = K.name(c, COL, ry - 22, t[f"s{n}"], align="left", size=32, maxw=230)
            K.note(c, COL, ny + 2, t[f"n{n}"], align="left", size=22, maxw=230)
    return c
