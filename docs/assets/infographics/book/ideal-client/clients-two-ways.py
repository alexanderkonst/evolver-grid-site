"""clients-two-ways · Your uniqueness works both ways. Text from the card yaml."""
from kit import vocab as K
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "adp"))
from photo_figure import place  # noqa: E402


def build(spec):
    t = spec.text
    c = K.card(spec)
    cx, cy, w = 540, 730, 700
    place(c, spec, t["photo"], cx, cy, w, fade=(0.62, 0.98))
    sc = w / 1024
    px, py = cx + (510 - 512) * sc, cy + (510 - 512) * sc
    K.name(c, px, py + 150, t["center"], size=30)
    K.name(c, 190, cy - 250, t["left"]["title"], size=40)
    K.note(c, 190, cy - 200, t["left"]["sub"], size=22)
    K.name(c, 900, cy - 110, t["right"]["title"], size=40)
    K.note(c, 900, cy - 60, t["right"]["sub"], size=22)
    return c
