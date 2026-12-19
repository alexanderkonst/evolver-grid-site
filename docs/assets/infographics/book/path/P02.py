"""P02 · Waiting has a price; naming it is an act of love. Photo figure: hourglass. All text comes from P02.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((430, 330), 'wait', None, (-60, -20), 'right'), ((600, 840), 'price', None, (200, 40), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
