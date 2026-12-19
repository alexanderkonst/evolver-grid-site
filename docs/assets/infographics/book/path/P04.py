"""P04 · Pulling the sword means stepping onto your path. Photo figure: sword path. All text comes from P04.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((300, 730), 'sword', None, (-60, 150), 'center'), ((700, 420), 'path', None, (130, -60), 'left'), ((600, 150), 'shadows', None, (180, -40), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
