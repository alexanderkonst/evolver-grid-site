"""Language support for ADP photo cards (B01 ES / RU), without touching the kit.

The kit's type is Cormorant Garamond (serif: titles, node names) and Space Grotesk (sans: eyebrow, labels, caption,
footer). Cormorant has Latin with Spanish accents and Cyrillic. Space Grotesk has Spanish accents but NO Cyrillic, so for
`lang: ru` every sans face is swapped for Manrope (OFL, variable weight, Cyrillic), at the same three weights the kit
uses (400 / 500 / 700). The whole card swaps, footer and step numbers included, so one card never mixes two sans faces.
`lang: es` and the English cards use the kit fonts unchanged.

How: the engine's `moon.font(kind, size)` looks in the module cache `moon._fc` first. `use(lang)` puts a cache that serves
Manrope for the sans kinds in its place, and `restore()` (hooked onto `card.save`) puts the real one back, so a Russian card
never leaks into the next card rendered in the same process. The kit and engine-v4 are not edited (their fonts and sources
are fingerprinted by `book_build.py`; this file is not).
"""
import os

from PIL import ImageFont

from kit import vocab as K

MANROPE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts", "Manrope[wght].ttf")
WEIGHT = {"sans": 400, "sansm": 500, "sansb": 700}   # the kit's three sans weights
FALLBACK = {"ru": MANROPE}                           # languages whose glyphs Space Grotesk lacks


class _Cache(dict):
    """moon._fc stand-in: the sans kinds come from the fallback face, everything else from the real cache."""

    def __init__(self, real, path):
        super().__init__()
        self.real, self.path = real, path

    def _own(self, key):
        return key[0] in WEIGHT

    def __contains__(self, key):
        return True if self._own(key) else key in self.real

    def __getitem__(self, key):
        if not self._own(key):
            return self.real[key]
        if not dict.__contains__(self, key):
            f = ImageFont.truetype(self.path, key[1] * K.S)
            f.set_variation_by_axes([WEIGHT[key[0]]])
            dict.__setitem__(self, key, f)
        return dict.__getitem__(self, key)

    def __setitem__(self, key, value):
        if self._own(key):
            dict.__setitem__(self, key, value)
        else:
            self.real[key] = value


def use(lang):
    """Install the fallback sans for `lang` (no-op for languages Space Grotesk covers). Returns restore()."""
    path = FALLBACK.get(lang)
    if not path:
        return lambda: None
    real = K.moon._fc
    K.moon._fc = _Cache(real, path)

    def restore():
        K.moon._fc = real
    return restore


def card(spec):
    """K.card(spec) in the spec's language: the right fonts for the header, and restored once the card is saved."""
    restore = use(spec.get("lang"))
    try:
        c = K.card(spec)
    except BaseException:
        restore()
        raise
    save = c.save

    def save_and_restore(*a, **k):
        try:
            return save(*a, **k)
        finally:
            restore()
    c.save = save_and_restore
    return c
