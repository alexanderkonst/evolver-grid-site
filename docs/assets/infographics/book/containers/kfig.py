"""Shared figure helper for section 3.9 (Requests and closes), copied from 3.8 clfig.py: one photo, a few labels with leader lines.
All words come from each card's spec; points are photo px (1024 square)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402

CX, CY, WIDTH = 540, 830, 740


FADE, POWER = (0.80, 1.0), 4


def build_at(spec, marks, cx, cy, width, fade=FADE, power=POWER):
    global CX, CY, WIDTH, FADE, POWER
    CX, CY, WIDTH, FADE, POWER = cx, cy, width, fade, power
    return build(spec, marks)


def build(spec, marks):
    """marks: list of (photo_point, key, sub_key or None, (dx, dy), align)."""
    t = spec.text
    c = K.card(spec)
    x0, y0, sc = P.place(c, spec, t["photo"], CX, CY, WIDTH, fade=FADE, power=POWER)
    with c.labels():
        for pt, key, sub, (dx, dy), align in marks:
            px, py = x0 + pt[0] * sc, y0 + pt[1] * sc
            lx, ly = px + dx, py + dy
            c.orb(px, py, 7, glow=0)
            ex = lx + (14 if align == "left" else -14 if align == "right" else 0)
            ey = ly + (18 if align != "center" else (-12 if dy < 0 else -12))
            if align == "center":
                ey = ly + (60 if dy < 0 else -10)
            c.ln([(px, py), (ex, ey)], K.SILVER, 170, 1.4)
            K.tag(c, lx, ly, t[key], t.get(sub) if sub else None, align=align, tsize=34, ssize=22, maxw=300)
    return c
