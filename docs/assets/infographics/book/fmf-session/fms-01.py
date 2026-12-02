"""fms-01 · Resonance scale."""
from kit import vocab as K

def build(spec):
    t = spec.text
    c = K.card(spec)
    y = c.body_top + 40
    x0, x1, ly = 140, 940, y + 150
    c.ln([(x0, ly), (x1, ly)], K.SILVER, 130, 2)
    pts = [(x0 + (x1-x0)*i/80, ly) for i in range(81)]
    c.iri_path(pts[:70], 6, 230)
    xs = [x0, x0 + 230, x0 + 450, x0 + 650]
    for k, (d, x) in enumerate(zip(t["ticks"], xs)):
        c.dot(x, ly, 7 + k*3, K.INK, 255, glow=30 + k*20)
        c.text(x, ly - 70, d["n"], "serif", 36, K.BRIGHT, 255, align="center")
        yy = ly + 50 + (k % 2) * 120
        c.text(x - 60, yy, d["t"], "serif", 26, K.BRIGHT, 250, maxw=230)
        c.text(x - 60, yy + 40, d["s"], "sans", 19, K.SILVER, 220, maxw=230)
    c.orb(x1, ly, 30, glow=90)
    c.text(x1, ly - 80, "100", "serif", 32, K.BRIGHT, 255, align="center")
    c.text(560, ly + 330, t["ten"]["t"], "serif", 32, K.BRIGHT, 255, maxw=440)
    c.text(560, ly + 375, t["ten"]["s"], "sans", 20, K.MOON, 225, maxw=440)
    c.quote(80, ly + 500, 920, t["quote"], 30)
    return c
