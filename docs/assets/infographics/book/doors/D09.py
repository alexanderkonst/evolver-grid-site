"""D09 · You already have the content; structure is the launch. Photo figure: crystal cluster. All text comes from D09.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((154, 760), 'raw', None, (0, 100), 'center'), ((512, 400), 'form', None, (270, -150), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
