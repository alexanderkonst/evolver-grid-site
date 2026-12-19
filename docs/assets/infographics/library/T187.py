"""T187 · One person's shift becomes the door for the next. Text from T187.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    y = c.body_top + 150
    xs = [200, 540, 880]
    for k, (x, d) in enumerate(zip(xs, t["chain"])):
        if k == 1:
            c.iri_disc(x, y, 62, 200)
        else:
            c.orb(x, y, 40 if k == 0 else 48, glow=70)
        F.lab(c, x, y - 150 if k == 1 else y + 80, d)
    c.arrow(265, y, 460, y, c=K.SILVER, a=170, w=1.6)
    c.arrow(620, y, 818, y, c=K.SILVER, a=170, w=1.6)
    y2 = y + 360
    fx = [240, 540, 840]
    for x, d in zip(fx, t["forms"]):
        c.ln([(540, y + 66), (x, y2 - 30)], K.SILVER, 120, 1.4)
        c.orb(x, y2, 26, glow=50)
        F.lab(c, x, y2 + 50, d)
    return c
