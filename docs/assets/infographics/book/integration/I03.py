"""I03 · Ride today's spark; the morning glow comes by itself. Photo figure: spark glow. All text comes from I03.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "path"))
import pfig  # noqa: E402

MARKS = [((250, 270), 'spark', 'sparks', (0, -110), 'center'), ((680, 650), 'glow', 'glows', (150, 120), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
