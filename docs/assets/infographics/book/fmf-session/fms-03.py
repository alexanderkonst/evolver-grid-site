"""fms-03 · Shadow."""
from kit import vocab as K

def build(spec):
    t = spec.text
    c = K.card(spec)
    y = c.body_top + 60
    cx, cy = 330, y + 180
    c.rings(cx, cy, [55, 90, 125], a=(120, 80, 50))
    c.star(cx, cy, 40, glow=70)
    sx, sy = 760, y + 180
    c.orb(sx, sy, 60, glow=10)
    c.ln([(cx + 130, cy), (sx - 70, sy)], K.QUIET, 160, 1.6)
    c.ctext(cx, cy + 160, t["light"]["t"], "serif", 34, K.BRIGHT, 255, maxw=320)
    c.ctext(cx, cy + 205, t["light"]["s"], "sans", 20, K.SILVER, 215, maxw=320)
    c.ctext(sx, sy + 160, t["shadow"]["t"], "serif", 34, K.MOON, 240, maxw=320)
    c.ctext(sx, sy + 205, t["shadow"]["s"], "sans", 20, K.SILVER, 215, maxw=320)
    for k, d in enumerate(t["scores"]):
        x = 200 + k*420; yy = cy + 320
        c.dot(x - 30, yy + 18, 8, K.INK, 255, glow=60)
        c.text(x, yy, d["t"], "serif", 32, K.BRIGHT, 255, maxw=320)
        c.text(x, yy + 44, d["s"], "sans", 20, K.MOON, 225, maxw=320)
    c.quote(80, cy + 460, 920, t["quote"], 30)
    return c
