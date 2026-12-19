"""X03 · Your myth grows between your master lie and your master belief. Photo figure: split stone seedling. All text comes from X03.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((220, 420), 'lie', None, (-20, -230), 'center'), ((800, 420), 'belief', None, (20, -230), 'center'), ((512, 440), 'myth', None, (0, 290), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
