"""A05 · Develop every area together, not one by one. A photo figure (issue #607): five stems from one root are the five paths.
All text comes from A05.card.yaml (labels are in spec.text; lint counts them apart)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

STEMS = (322, 410, 510, 597, 690)     # x of the five stems near the top of the photo, left to right, in photo px
TOP = 85                              # y where a leader meets its stem, in photo px
ROOT = (510, 835)                     # where the five stems meet in one root, in photo px


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 650
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.80, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    with c.labels():
        # the names stand above the stems on two rows (neighbours would touch on one), each on a thin leader down to its stem
        for k, (sx, label) in enumerate(zip(STEMS, t["lines"])):
            x, y = at((sx, TOP))
            high = k % 2 == 0
            c.ln([(x, y - (92 if high else 50)), (x, y - 10)], K.SILVER, 190, 1.6)
            c.orb(x, y, 8, glow=0)
            # the outer two names lean outward from their stems, so they clear the middle name on the same row
            align, dx = ("right", 6) if k == 0 else ("left", -6) if k == 4 else ("center", 0)
            K.tag(c, x + dx, y - (134 if high else 92), label, align=align, tsize=32, maxw=170)
        # «master practice» under the root where all five meet
        rx, ry = at(ROOT)
        c.ln([(rx, ry + 36), (rx, ry + 92)], K.SILVER, 190, 1.6)
        c.orb(rx, ry + 28, 8, glow=0)
        K.tag(c, rx, ry + 98, t["root"], align="center", tsize=38, maxw=300)
    return c
