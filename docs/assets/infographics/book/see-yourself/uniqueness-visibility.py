"""uniqueness-visibility · You say who you are one step more exactly. Photo figure: a fern frond, curled tight at the stem and opening at the tip.
Was = the tight curl, Became = the opening leaves. All text comes from the card yaml (any `lang`); points are photo px (1024 square).
Sizes are set for a phone: the card is shown about 330 px wide there (x0.3), so the When line is 58 px, the caption 38 px and the Was / Became labels 68 / 46 px.
The kit's eyebrow (17 px, a fixed invariant) is chrome only: one word. The When words are drawn here, large, under the caption."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
from kit import vocab as K  # noqa: E402
import photo_figure as P  # noqa: E402
import localize as L  # noqa: E402

# (photo point, key, sub key, label x/y offset from the point, align); the line meets the label's near edge
MARKS = [((690, 370), 'was', 'wases', (58, -120), 'left', 270), ((380, 699), 'became', 'becomes', (-100, -56), 'right', 265)]
WHEN_Y = 396   # top of the When line (1x px), under the caption


def build(spec):
    t = spec.text
    c = L.card(spec)                       # = K.card(spec); `lang: ru` swaps the sans for a Cyrillic face (see adp/localize.py)
    c._center = lambda: None               # the body keeps these positions whatever the language's title and caption wrap to
    c.text(80, WHEN_Y, t["when"], "serif", 58, K.PEARL, 255, maxw=920, lh=1.05)
    x0, y0, sc = P.place(c, spec, t["photo"], 540, 872, 700, fade=(0.80, 1.0), power=4)
    with c.labels():
        for pt, key, sub, (dx, dy), align, mw in MARKS:
            px, py = x0 + pt[0] * sc, y0 + pt[1] * sc
            lx, ly = px + dx, py + dy
            c.orb(px, py, 8, glow=0)
            ex = lx - 12 if align == "left" else lx + 12
            c.ln([(px, py), (ex, ly + 28)], K.SILVER, 190, 1.6)
            K.tag(c, lx, ly, t[key], t.get(sub), align=align, tsize=68, ssize=46, maxw=mw)
    return c
