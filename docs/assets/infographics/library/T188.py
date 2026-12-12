"""T188 · A button is the superprompt. Text from T188.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy = 430, c.body_top + 360
    radii = [0, 140, 230, 315]
    for r in radii[1:]:
        F.circle(c, cx, cy, r, a=130)
    F.orb_word(c, cx, cy, 66, t["center"], 26, glow=110)
    for k, (r, d) in enumerate(zip(radii, t["levels"])):
        ax = cx + (66 if k == 0 else r) * math.cos(math.radians(-35 + 8 * k))
        ay = cy + (66 if k == 0 else r) * math.sin(math.radians(-35 + 8 * k))
        c.orb(ax, ay, 9, glow=0)
        lx, ly = 770, cy - 250 + k * 140
        c.ln([(ax, ay), (lx - 14, ly + 18)], K.SILVER, 150, 1.2)
        F.lab(c, lx, ly, d, "left", maxw=230)
    with c.labels():
        K.note(c, cx, cy + 370, t["loop"], size=22, color=K.BLUSH, maxw=420)
    return c
