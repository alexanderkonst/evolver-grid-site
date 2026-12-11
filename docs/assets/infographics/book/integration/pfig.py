"""Shared photo-figure helper for the 2026-12-10 session cards: one photo, labels with leader lines, optional quote. Words from the spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "ideal-client"))
import clfig  # noqa: E402
from kit import vocab as K  # noqa: E402


def build(spec, marks, cy, width, fade=(0.72, 1.0), quote_y=None):
    c = clfig.build_at(spec, marks, 540, cy, width, fade=fade, power=4)
    q = spec.text.get("quote")
    if q and quote_y:
        c.quote(80, quote_y, 920, q, 30)
    return c
