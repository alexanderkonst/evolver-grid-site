"""P10 · The monster is a shadow; the step in front of you is small. Photo figure: a pebble casting a monster-shaped shadow. All text comes from P10.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((232, 762), 'step', 'steps', (-20, -180), 'center'), ((700, 470), 'monster', 'monsters', (0, -230), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
