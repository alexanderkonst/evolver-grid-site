"""X05 · Describe your client clearly, and they come from both sides. Photo figure: crystal two beams. All text comes from X05.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((90, 740), 'out', None, (60, 90), 'left'), ((850, 520), 'in', None, (-20, -230), 'center'), ((512, 470), 'desc', None, (-60, -200), 'right')]


def build(spec):
    return xfig.build(spec, MARKS)
