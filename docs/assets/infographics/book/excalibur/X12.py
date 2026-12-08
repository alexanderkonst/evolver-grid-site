"""X12 · Clear edges keep the work deep and the rest of life rested. Photo figure: tide pool. All text comes from X12.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((614, 560), 'inside', None, (40, -330), 'center'), ((190, 420), 'ring', None, (-20, -200), 'center'), ((960, 800), 'outside', None, (-40, 120), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
