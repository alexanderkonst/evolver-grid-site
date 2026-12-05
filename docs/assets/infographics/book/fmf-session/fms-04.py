"""fms-04 · Living artifacts loop."""
import math
from kit import vocab as K

def build(spec):
    t = spec.text
    c = K.card(spec)
    y = c.body_top + 40
    cx, cy, r = 540, y + 260, 170
    pts = [(cx + r*math.cos(a/90*2*math.pi), cy + r*math.sin(a/90*2*math.pi)) for a in range(91)]
    c.iri_path(pts, 4, 200)
    pos = [(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)]
    off = [(0, -110, "c"), (60, -20, "l"), (0, 40, "c"), (-60, -20, "r")]
    for d, (px, py), (ox, oy, al) in zip(t["steps"], pos, off):
        c.dot(px, py, 12, K.INK, 255, glow=70)
        if al == "c":
            c.ctext(px, py + oy, d["t"], "serif", 30, K.BRIGHT, 255, maxw=300)
            c.ctext(px, py + oy + 40, d["s"], "sans", 19, K.SILVER, 220, maxw=300)
        elif al == "l":
            c.text(px + ox - 20, py + oy, d["t"], "serif", 30, K.BRIGHT, 255, maxw=230)
            c.text(px + ox - 20, py + oy + 40, d["s"], "sans", 19, K.SILVER, 220, maxw=230)
        else:
            c.rtext(px + ox + 20, py + oy, d["t"], "serif", 30, K.BRIGHT, 255, maxw=230)
            c.rtext(px + ox + 20, py + oy + 40, d["s"], "sans", 19, K.SILVER, 220, maxw=230)
    c.orb(cx, cy, 40, glow=80)
    c.text(100, cy + r + 140, t["chain"], "sans", 21, K.MOON, 230, maxw=880)
    c.quote(80, cy + r + 230, 920, t["quote"], 30)
    return c
