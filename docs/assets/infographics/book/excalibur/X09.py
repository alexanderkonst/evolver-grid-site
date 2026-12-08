"""X09 · Sell the shift, not the hours. Photo figure: chrysalis butterfly. All text comes from X09.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((230, 560), 'hours', None, (0, 190), 'center'), ((680, 420), 'shift', None, (80, -260), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
