"""I04 · There is no fully expressed you, only the next step. Photo figure: fern unfurling. All text comes from I04.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "path"))
import pfig  # noqa: E402

MARKS = [((620, 330), 'next', 'nexts', (180, -90), 'left'), ((300, 700), 'now', None, (0, 150), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
