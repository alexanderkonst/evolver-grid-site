"""P05 · A wall of resistance hides an easy way around it. Photo figure: wall way around. All text comes from P05.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((400, 500), 'wall', None, (-200, -80), 'right'), ((820, 700), 'around', None, (0, -150), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
