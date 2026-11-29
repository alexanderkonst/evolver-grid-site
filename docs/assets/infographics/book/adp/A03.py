"""A03 · Each turn makes the next one easier and faster. A photo figure (issue #607): the nautilus is the growth spiral.
All text comes from A03.card.yaml (labels are in spec.text; lint counts them apart)."""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

CENTRE, RIM_R = (512, 520), 420        # the spiral's centre and the shell's rim radius, in photo px
START, STEP = -90, 120                 # degrees, 0 = right, clockwise; the shell grows counter-clockwise on screen
R0, DR = 150, 120                      # spiral radius at the first node, and how much it grows per 120 degrees (photo px)
SIZES = (9, 12, 16)                    # the nodes grow with the spiral


def spiral(turn):
    """Point (angle, radius in photo px) after `turn` degrees counter-clockwise from the first node."""
    return START - turn, R0 + DR * turn / STEP


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 680
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.86, 1.0), power=2)
    ox, oy = x0 + CENTRE[0] * sc, y0 + CENTRE[1] * sc
    xy = lambda deg, r: (ox + r * sc * math.cos(math.radians(deg)), oy + r * sc * math.sin(math.radians(deg)))
    # the thin arrow following the spiral outward: from just before Learn to just past Implement; a dark underlay keeps it readable on the pale shell
    pts = [xy(*spiral(k)) for k in range(-45, 261, 5)]
    c.ln(pts, K.DARK, 70, 5.2)
    c.ln(pts, K.SILVER, 230, 2.4)
    K.head(c, pts[-9:], K.SILVER, 240, 16)
    with c.labels():
        for k, label in enumerate(t["nodes"]):
            deg, r = spiral(k * STEP)
            x, y = xy(deg, r)
            ux, uy = math.cos(math.radians(deg)), math.sin(math.radians(deg))
            rim = RIM_R * sc
            # a leader from the node straight out to the night ground: dark across the shell, light beyond its rim
            ax, ay = ox + ux * (rim - 2), oy + uy * (rim - 2)
            bx, by = ox + ux * (rim + 22), oy + uy * (rim + 22)
            c.ln([(x, y), (ax, ay)], K.DARK, 170, 1.8)
            c.ln([(ax, ay), (bx, by)], K.SILVER, 200, 1.8)
            c.orb(x, y, SIZES[k], glow=30, seed=k + 2)
            if k == 0:
                K.tag(c, bx, by - 44, label, align="center", tsize=38, maxw=260)
            elif ux < 0:
                K.tag(c, bx - 10, by - 18, label, align="right", tsize=38, maxw=190)
            else:
                K.tag(c, bx + 10, by - 18, label, align="left", tsize=38, maxw=190)
        # «Repeat» on a small pearl at the centre of the spiral, dark ink on the light orb (as the card's own centre label before the photo)
        c.orb(ox, oy, 46, glow=50, seed=1)
        c.ctext(ox, oy - 12, t["center"], "serif", 26, K.DARK, 255, maxw=90, lh=1.05)
    return c
