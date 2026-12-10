"""their-language · The guide sees more; speak the client's words. Text from their-language.card.yaml."""
from kit import vocab as K


def build(spec):
    t = spec.text
    c = K.card(spec)
    y0 = c.body_top + 40
    gx, gy, cx, cy = 300, y0 + 300, 800, y0 + 300
    c.orb(gx, gy, 130, glow=140)
    c.orb(cx, cy, 52, glow=50)
    c.ln([(gx + 145, gy), (cx - 68, cy)], K.QUIET, 190, 2.0)
    c.ln([(cx - 86, cy - 12), (cx - 68, cy), (cx - 86, cy + 12)], K.QUIET, 210, 2.0)
    c.ctext((gx + cx) / 2 + 20, gy - 52, t["bridge"], "serif", 30, K.BLUSH, 250, maxw=260)
    c.ctext((gx + cx) / 2 + 20, gy + 22, t["note"], "sans", 19, K.SILVER, 220, maxw=260)
    c.ctext(gx, gy + 170, t["guide"]["title"], "serif", 32, K.BRIGHT, 255, maxw=380)
    c.ctext(gx, gy + 214, t["guide"]["sub"], "sans", 20, K.SILVER, 225, maxw=360)
    c.ctext(cx, gy + 170, t["client"]["title"], "serif", 32, K.BRIGHT, 255, maxw=380)
    c.ctext(cx, gy + 214, t["client"]["sub"], "sans", 20, K.SILVER, 225, maxw=320)
    c.quote(80, gy + 380, 920, t["quote"], 32)
    return c
