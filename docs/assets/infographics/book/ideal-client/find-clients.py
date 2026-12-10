"""find-clients · To find clients, find yourself. Text from find-clients.card.yaml."""
import math

from kit import vocab as K


def build(spec):
    t = spec.text
    c = K.card(spec)
    y0 = c.body_top + 20
    # the cycle: five steps around their words
    cx, cy, r = 540, y0 + 270, 205
    c.orb(cx, cy, 70, glow=110)
    c.ctext(cx, cy - 26, t["center"], "serif", 34, K.DARK, 255, maxw=120)
    n = len(t["steps"])
    pts = [(cx + r*math.cos(math.radians(-90 + k*360/n)), cy + r*math.sin(math.radians(-90 + k*360/n))) for k in range(n)]
    arc = [(cx + r*math.cos(math.radians(a)), cy + r*math.sin(math.radians(a))) for a in range(0, 361, 3)]
    c.ln(arc, K.SILVER, 120, 1.6)
    for k, ((x, y), d) in enumerate(zip(pts, t["steps"])):
        c.orb(x, y, 28, glow=60)
        c.ctext(x, y - 16, str(k + 1), "serif", 26, K.DARK, 255, maxw=40)
        if k == 0:
            lx, ly, al = x, y - 92, "c"
        elif abs(x - cx) < 5:
            lx, ly, al = x, y + 40, "c"
        elif x > cx:
            lx, ly, al = x + 44, y - 30, "l"
        else:
            lx, ly, al = x - 44, y - 30, "r"
        if al == "c":
            c.ctext(lx, ly, d["title"], "serif", 30, K.BRIGHT, 255, maxw=300)
            c.ctext(lx, ly + 38, d["sub"], "sans", 19, K.SILVER, 225, maxw=300)
        elif al == "l":
            c.text(lx, ly, d["title"], "serif", 30, K.BRIGHT, 255, maxw=230)
            c.text(lx, ly + 40, d["sub"], "sans", 19, K.SILVER, 225, maxw=230)
        else:
            c.rtext(lx, ly, d["title"], "serif", 30, K.BRIGHT, 255, maxw=230)
            c.rtext(lx, ly + 40, d["sub"], "sans", 19, K.SILVER, 225, maxw=230)
    c.ctext(cx, cy + r + 130, t["loop"], "sans", 19, K.BLUSH, 240, maxw=400)
    c.quote(80, cy + r + 190, 920, t["quote"], 30)
    return c
