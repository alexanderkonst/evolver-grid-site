"""their-words · Sell results in the client's words. All text comes from their-words.card.yaml."""
import math

from kit import vocab as K


def build(spec):
    t = spec.text
    c = K.card(spec)
    y0 = c.body_top + 20
    # why: two worlds and the bridge between them
    w = t["why"]
    c.orb(250, y0 + 40, 34, glow=70)
    c.orb(830, y0 + 40, 20, glow=25)
    c.ln([(290, y0 + 40), (805, y0 + 40)], K.QUIET, 170, 1.6)
    c.ln([(790, y0 + 31), (805, y0 + 40), (790, y0 + 49)], K.QUIET, 200, 1.6)
    c.ctext(250, y0 + 88, w[0]["title"], "serif", 26, K.BRIGHT, 255, maxw=320)
    c.ctext(250, y0 + 124, w[0]["sub"], "sans", 19, K.SILVER, 225, maxw=320)
    c.ctext(830, y0 + 88, w[1]["title"], "serif", 26, K.BRIGHT, 255, maxw=320)
    c.ctext(830, y0 + 124, w[1]["sub"], "sans", 19, K.SILVER, 225, maxw=300)
    c.ctext(540, y0 + 2, t["bridge"], "sans", 19, K.BLUSH, 240, maxw=420)
    # the cycle: five steps around their words
    cx, cy, r = 540, y0 + 425, 190
    c.orb(cx, cy, 70, glow=110)
    c.ctext(cx, cy - 26, t["center"], "sansm", 17, K.DARK, 255, maxw=120)
    n = len(t["steps"])
    pts = [(cx + r*math.cos(math.radians(-90 + k*360/n)), cy + r*math.sin(math.radians(-90 + k*360/n))) for k in range(n)]
    arc = [(cx + r*math.cos(math.radians(a)), cy + r*math.sin(math.radians(a))) for a in range(0, 361, 3)]
    c.ln(arc, K.SILVER, 120, 1.6)
    for k, ((x, y), d) in enumerate(zip(pts, t["steps"])):
        c.orb(x, y, 28, glow=60)
        c.ctext(x, y - 16, str(k + 1), "serif", 26, K.DARK, 255, maxw=40)
        if k == 0:
            lx, ly, al = x, y - 92, "c"
        elif x > cx:
            lx, ly, al = x + 44, y - 30, "l"
        else:
            lx, ly, al = x - 44, y - 30, "r"
        if al == "c":
            c.ctext(lx, ly, d["title"], "serif", 30, K.BRIGHT, 255, maxw=300)
            c.ctext(lx, ly + 38, d["sub"], "sans", 19, K.SILVER, 225, maxw=300)
        elif al == "l":
            c.text(lx, ly, d["title"], "serif", 30, K.BRIGHT, 255, maxw=250)
            c.text(lx, ly + 40, d["sub"], "sans", 19, K.SILVER, 225, maxw=250)
        else:
            c.rtext(lx, ly, d["title"], "serif", 30, K.BRIGHT, 255, maxw=250)
            c.rtext(lx, ly + 40, d["sub"], "sans", 19, K.SILVER, 225, maxw=250)
    c.ctext(cx, cy + r + 40, t["loop"], "sans", 19, K.BLUSH, 240, maxw=400)
    c.quote(80, cy + r + 92, 920, t["quote"], 30)
    return c
