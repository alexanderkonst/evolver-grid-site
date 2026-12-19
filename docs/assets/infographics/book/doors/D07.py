"""D07 · Life initiates them; you guide the crossing. Photo figure: precipice bridge. All text comes from D07.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((404, 481), 'edge', None, (-80, -230), 'center'), ((742, 330), 'cross', None, (60, -150), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
