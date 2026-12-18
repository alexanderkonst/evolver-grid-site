"""P11 · Doing something for the first time is growth itself. Photo figure: a fern fiddlehead unfurling. All text comes from P11.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((486, 435), 'first', 'firsts', (-60, -220), 'center'), ((300, 830), 'grow', 'grows', (330, -30), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
