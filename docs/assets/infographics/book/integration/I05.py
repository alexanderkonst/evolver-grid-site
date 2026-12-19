"""I05 · Grow roots into everyday life; the crown stays and gets fed. Photo figure: roots crown. All text comes from I05.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "path"))
import pfig  # noqa: E402

MARKS = [((512, 280), 'crown', 'crowns', (220, -60), 'left'), ((560, 780), 'roots', 'rootss', (200, 70), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
