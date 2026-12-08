"""D04 · Many entry doors, one business. Photo figure: two doors. All text comes from D04.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((328, 563), 'one', None, (-120, -280), 'center'), ((691, 563), 'two', None, (120, -280), 'center'), ((512, 845), 'path', None, (110, -30), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
