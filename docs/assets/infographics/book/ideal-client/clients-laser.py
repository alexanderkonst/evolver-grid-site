"""clients-laser · Be the laser. The five parts of a laser as five parts of reaching a client. Text from the card yaml."""
from kit import vocab as K
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "adp"))
from photo_figure import place  # noqa: E402


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, w = 540, 730, 1000
    x0, y0, sc = place(c, spec, t["photo"], cx, cy, w, fade=(0.80, 1.0))
    P = lambda x, y: (x0 + x * sc, y0 + y * sc)
    p = t["parts"]
    # (anchor in photo px, label above or below)
    spots = [(P(630, 310), "up"), (P(630, 400), "down"), (P(360, 390), "up"), (P(885, 390), "up"), (P(1180, 390), "down")]
    lab = [(None, -150), (None, 120), (None, -150), (None, -150), (None, 120)]
    for k, (((x, y), side), part) in enumerate(zip(spots, p)):
        c.orb(x, y, 16, glow=40, seed=k + 1)
        with c.labels():
            c.ctext(x, y - 10, str(k + 1), "sansm", 17, K.DARK, 255, maxw=30, lh=1.05)
        ly = y - 150 if side == "up" else y + 40
        if k == 0:
            ly = y - 230
        if k == 1:
            ly = y + 140
        K.name(c, x, ly, part["title"], size=28, maxw=300)
        K.note(c, x, ly + 36, part["sub"], size=19, maxw=300)
    return c
