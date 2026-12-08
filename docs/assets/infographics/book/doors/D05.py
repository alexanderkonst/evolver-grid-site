"""D05 · Contradictions fall away as you see your business. Photo figure: confluence fog. All text comes from D05.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((230, 512), 'two', None, (-20, -170), 'center'), ((512, 800), 'one', None, (220, 40), 'left'), ((512, 205), 'fog', None, (260, -60), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
