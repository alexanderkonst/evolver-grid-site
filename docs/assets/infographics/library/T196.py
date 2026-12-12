"""T196 · Out of love, you speak in the client's words. Text from T196.card.yaml."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import vocab as K  # noqa: E402
import libfig as F  # noqa: E402

def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, R = 540, c.body_top + 380, 300
    F.circle(c, cx, cy, R, a=110)
    F.lab(c, cx, cy - R - 92, t["guide"])
    sx, sy = cx, cy + 120
    F.orb_word(c, sx, sy, 90, t["client"], 28, glow=120)
    # your words: from above, stop short and fall away
    c.ln([(cx - 250, cy - 222), (cx - 160, cy - 128)], K.SILVER, 110, 1.4)
    c.ln([(cx - 150, cy - 117), (cx - 138, cy - 104)], K.SILVER, 110, 1.4)
    F.lab(c, cx - 262, cy - 300, t["yours"], "right", maxw=230)
    # their words: lands at the client
    c.ln([(cx + 250, cy - 222), (sx + 64, sy - 66)], K.BRIGHT, 200, 1.8)
    c.orb(sx + 64, sy - 66, 8, glow=0)
    F.lab(c, cx + 262, cy - 300, t["theirs"], "left", maxw=230)
    return c
