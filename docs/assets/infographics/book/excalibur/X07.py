"""X07 · You don't need to be fully healed to guide the next step. Photo figure: healed tree. All text comes from X07.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((560, 640), 'wound', None, (180, 120), 'left'), ((300, 420), 'rings', None, (-110, -200), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
