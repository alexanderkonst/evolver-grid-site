"""A01 · Growth is waking what is already inside you. A photo figure (issue #607): the sand dollar's five petals are the five paths.
All text comes from A01.card.yaml (labels are in spec.text; lint counts them apart)."""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

CENTRE, TIP_R, RIM_R = (512, 527), 297, 422        # sand dollar centre, centre-to-petal-tip and centre-to-rim distance, in photo px
PETALS = (-90, -18, 54, 126, 198)                  # degrees, 0 = right, clockwise: Body at the top, then round the clock


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 640
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.86, 1.0), power=2)
    ox, oy = x0 + CENTRE[0] * sc, y0 + CENTRE[1] * sc
    with c.labels():
        for k, (deg, label) in enumerate(zip(PETALS, t["nodes"])):
            a = math.radians(deg)
            ux, uy = math.cos(a), math.sin(a)
            tipx, tipy = ox + ux * TIP_R * sc, oy + uy * TIP_R * sc
            rim = RIM_R * sc
            # a thin leader from the petal tip out past the rim, the name on the night ground
            c.ln([(tipx + ux * 14, tipy + uy * 14), (ox + ux * (rim + 18), oy + uy * (rim + 18))], K.SILVER, 190, 1.6)
            c.orb(tipx, tipy, 8, glow=0)
            ex, ey = ox + ux * (rim + 30), oy + uy * (rim + 30)
            if k == 0:
                K.tag(c, ex, ey - 40, label, align="center", tsize=36, maxw=300)
            elif k in (1, 2):
                K.tag(c, ex, ey - 20, label, align="left", tsize=34, maxw=220)
            elif k == 3:
                K.tag(c, ex + 40, ey + 2, label, align="right", tsize=34, maxw=220)
            else:
                K.tag(c, ex, ey - 20, label, align="right", tsize=34, maxw=220)
    return c
