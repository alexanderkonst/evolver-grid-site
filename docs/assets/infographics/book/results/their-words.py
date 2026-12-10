"""their-words · Sell results in the client's words. All text comes from their-words.card.yaml."""
from PIL import Image, ImageDraw

from kit import vocab as K


def build(spec):
    t = spec.text
    S = K.S
    c = K.card(spec)
    y0 = c.body_top + 40
    mx = 280
    step = 108
    ys = [y0 + 40 + k*step for k in range(len(t["steps"]))]
    # spine between the steps
    for a, b in zip(ys, ys[1:]):
        c.ln([(mx, a + 34), (mx, b - 34)], K.SILVER, 150, 2)
    al = [120, 150, 180, 210, 240, 200]
    for k, (d, y) in enumerate(zip(t["steps"], ys)):
        c.orb(mx, y, 30 if k < 5 else 24, glow=al[k] // 3)
        c.ctext(mx, y - 16, str(k + 1), "serif", 26, K.DARK, 255)
        c.text(350, y - 32, d["title"], "serif", 32, K.BRIGHT, 255, maxw=640)
        c.text(350, y + 10, d["sub"], "sans", 21, K.SILVER, 225, maxw=640)
    # the loop: from the last step back to the first
    lx = 150
    c.ln([(mx - 34, ys[-1]), (lx, ys[-1])], K.QUIET, 170, 1.6)
    c.ln([(lx, ys[-1]), (lx, ys[0])], K.QUIET, 170, 1.6)
    c.ln([(lx, ys[0]), (mx - 34, ys[0])], K.QUIET, 170, 1.6)
    c.ln([(mx - 48, ys[0] - 9), (mx - 34, ys[0]), (mx - 48, ys[0] + 9)], K.QUIET, 200, 1.6)
    f = K.font("sansm", 16); txt = t["loop"]
    tw = int(c.d.textlength(txt, font=f)) + 8*S*len(txt)
    tmp = Image.new("RGBA", (tw + 20*S, 30*S), (0, 0, 0, 0)); td = ImageDraw.Draw(tmp); xx = 10*S
    for ch in txt:
        td.text((xx, 4*S), ch, font=f, fill=K.rgba(K.BLUSH, 240)); xx += td.textlength(ch, font=f) + 4*S
    tmp = tmp.rotate(90, expand=True)
    my = (ys[0] + ys[-1])/2
    c.d.rectangle([(lx - 14)*S, (my - tmp.size[1]/S/2 - 10)*S, (lx + 14)*S, (my + tmp.size[1]/S/2 + 10)*S], fill=(12, 15, 26, 255))
    c.layer.alpha_composite(tmp, (int(lx*S - tmp.size[0]/2), int(my*S - tmp.size[1]/2)))
    c.quote(80, ys[-1] + 110, 920, t["quote"], 30)
    return c
