"""X11 · The build ends in first sales you can repeat. Photo figure: fruit tree. All text comes from X11.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((410, 330), 'fruit', None, (-200, -140), 'center'), ((512, 900), 'roots', None, (200, 20), 'left'), ((840, 560), 'branches', 'branchess', (215, 90), 'right')]


def build(spec):
    return xfig.build(spec, MARKS)
