"""A08 · Numb the pain and you numb the joy. A photo figure (issue #607): moonlight on a swell, one lit crest and one dark trough.
All text comes from A08.card.yaml (labels are in spec.text; lint counts them apart)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

CREST = (705, 352)       # the top of the lit crest, in photo px
TROUGH = (215, 612)      # the dark trough on the left, in photo px
SLIDER_X = 905           # one slider runs down the right of the swell, from crest height to trough depth, in photo px


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, width = 540, 800, 720
    x0, y0, sc = P.place(c, spec, t["photo"], cx, cy, width, fade=(0.80, 1.0), power=4)
    at = lambda p: (x0 + p[0] * sc, y0 + p[1] * sc)
    with c.labels():
        # «Joy» above the lit crest, on a short leader
        x, y = at(CREST)
        c.ln([(x, y - 10), (x, y - 56)], K.SILVER, 190, 1.6)
        c.orb(x, y, 8, glow=0)
        K.tag(c, x, y - 112, t["peak"], align="center", tsize=46, maxw=200)
        # «Pain» below the trough
        x, y = at(TROUGH)
        c.ln([(x, y + 10), (x, y + 56)], K.SILVER, 190, 1.6)
        c.orb(x, y, 8, glow=0)
        K.tag(c, x, y + 62, t["trough"], align="center", tsize=46, maxw=200)
        # one slider through both: a thin line at the right edge, a knob on it, the small tag above it, on the dark sky
        sx, top = at((SLIDER_X, CREST[1] - 30))
        bot = at((SLIDER_X, TROUGH[1] + 30))[1]
        c.ln([(sx, top), (sx, bot)], K.SILVER, 190, 1.6)
        c.orb(sx, (top + bot) / 2, 11, glow=40, seed=2)
        K.note(c, sx, top - 42, t["knob"], size=28, maxw=200)
    return c
