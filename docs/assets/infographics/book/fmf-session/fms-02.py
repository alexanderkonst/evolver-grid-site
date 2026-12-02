"""fms-02 · Myth as two poles."""
from kit import vocab as K

def build(spec):
    t = spec.text
    c = K.card(spec)
    y = c.body_top + 60
    lx, rx, py = 250, 830, y + 200
    c.orb(lx, py, 40, glow=20)
    c.orb(rx, py, 52, glow=110)
    c.ln([(lx + 50, py), (rx - 60, py)], K.SILVER, 110, 1.6)
    c.iri_path([(lx + 50 + (rx-lx-110)*i/60, py - 60*(1 - ((i-30)/30)**2)) for i in range(61)], 5, 230)
    c.dot((lx+rx)/2, py - 60, 9, K.INK, 255, glow=90)
    c.ctext(lx, py + 70, t["lie"]["t"], "serif", 34, K.MOON, 240, maxw=280)
    c.ctext(lx, py + 120, t["lie"]["s"], "sans", 20, K.SILVER, 215, maxw=280)
    c.ctext(rx, py + 80, t["truth"]["t"], "serif", 34, K.BRIGHT, 255, maxw=280)
    c.ctext(rx, py + 130, t["truth"]["s"], "sans", 20, K.SILVER, 215, maxw=280)
    c.ctext((lx+rx)/2, py - 150, t["you"]["t"], "serif", 30, K.BRIGHT, 255, maxw=320)
    c.ctext((lx+rx)/2, py - 110, t["you"]["s"], "sans", 19, K.SILVER, 215, maxw=320)
    c.text(140, py + 280, t["line"]["t"], "serif", 34, K.BRIGHT, 255, maxw=800)
    c.text(140, py + 325, t["line"]["s"], "sans", 20, K.MOON, 225, maxw=800)
    c.quote(80, py + 450, 920, t["quote"], 30)
    return c
