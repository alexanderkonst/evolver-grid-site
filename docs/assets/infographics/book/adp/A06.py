"""A06 · Spirit is the core engine of all your development. A photo figure (issue #607): the trillium's three petals are mind, heart and gut.
All text comes from A06.card.yaml (labels are in spec.text; lint counts them apart)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

# where each tag points on its petal, and where the tag stands, in photo px (top, lower left, lower right petal)
PETALS = ((600, 150), (250, 790), (780, 790))


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 680
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.90, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    with c.labels():
        for k, (p, name, sub) in enumerate(zip(PETALS, t["centres"], t["nodes"])):
            x, y = at(p)
            c.orb(x, y, 9, glow=0)
            if k == 0:
                # the top petal: the tag stands on the dark ground to its right, on a short leader
                c.ln([(x + 16, y), (x + 92, y)], K.SILVER, 190, 1.6)
                K.tag(c, x + 106, y - 36, name, sub, align="left", tsize=40, ssize=28, maxw=240)
            else:
                # the lower petals: a leader down off the petal, the tag below it on the ground
                c.ln([(x, y + 16), (x, y + 62)], K.SILVER, 190, 1.6)
                K.tag(c, x, y + 70, name, sub, align="center", tsize=40, ssize=28, maxw=240)
    return c
