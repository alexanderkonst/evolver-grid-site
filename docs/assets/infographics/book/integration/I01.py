"""I01 · What you truly see in yourself can't be unseen. Photo figure: seed. All text comes from I01.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "path"))
import pfig  # noqa: E402

MARKS = [((512, 520), 'seed', None, (170, 10), 'left'), ((545, 250), 'grow', None, (150, -50), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
