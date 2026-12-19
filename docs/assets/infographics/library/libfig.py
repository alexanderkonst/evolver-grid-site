"""Shared helpers for the Great Synthesis pilot (library/T*.py): geometry only, all words from each spec."""
import math
from kit import vocab as K


def orb_word(c, x, y, r, s, size=30, glow=90):
    c.orb(x, y, r, glow=glow)
    c.ctext(x, y - size * 0.72, s, "serif", size, K.DARK, 255, maxw=int(r * 1.8))


def lab(c, x, y, d, align="center", tsize=32, ssize=21, maxw=300):
    with c.labels():
        return K.tag(c, x, y, d["title"], d.get("sub"), align=align, tsize=tsize, ssize=ssize, maxw=maxw)


def ring_pts(cx, cy, r, n, a0=-90):
    return [(cx + r * math.cos(math.radians(a0 + k * 360 / n)), cy + r * math.sin(math.radians(a0 + k * 360 / n))) for k in range(n)]


def circle(c, cx, cy, r, a=120, w=1.6):
    c.ln([(cx + r * math.cos(math.radians(t)), cy + r * math.sin(math.radians(t))) for t in range(0, 361, 3)], K.SILVER, a, w)


def side_label(c, x, y, cx, d, off=44, dy=-30, **k):
    """Label beside a node: right of it when right of centre, left when left, under/over when on the axis."""
    if abs(x - cx) < 5:
        return lab(c, x, y + dy, d, "center", **k)
    if x > cx:
        return lab(c, x + off, y - 30, d, "left", **k)
    return lab(c, x - off, y - 30, d, "right", **k)
