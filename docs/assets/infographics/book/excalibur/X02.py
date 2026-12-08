"""X02 · The stone that holds your sword is the feeling you're not ready. Photo figure: sword stone. All text comes from X02.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 330), 'sword', None, (220, -30), 'left'), ((640, 700), 'stone', 'stones', (140, -20), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
