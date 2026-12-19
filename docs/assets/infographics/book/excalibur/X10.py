"""X10 · Your landing page is alive, and you change it with one sentence. Photo figure: growing vine. All text comes from X10.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 860), 'root', None, (-290, 40), 'right'), ((512, 180), 'tip', None, (290, -20), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
