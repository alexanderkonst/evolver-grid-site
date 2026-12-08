"""P06 · Give people what they can take in, not everything you have. Photo figure: overflowing cup. All text comes from P06.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((512, 260), 'hold', None, (0, -90), 'center'), ((280, 880), 'spill', None, (-40, 60), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
