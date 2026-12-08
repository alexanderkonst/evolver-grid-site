"""P07 · Read what AI gave back, and the next insight ripens. Photo figure: loop. All text comes from P07.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((512, 130), 's1', None, (0, -60), 'center'), ((850, 450), 's2', 's2s', (40, -20), 'left'), ((512, 780), 's3', None, (0, 80), 'center'), ((170, 450), 's4', None, (-40, -20), 'right')]


def build(spec):
    return pfig.build(spec, MARKS)
