"""D03 · Your value ladder is a cone of products. Photo figure: pine cone. All text comes from D03.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 800), 'entry', None, (190, 40), 'left'), ((610, 512), 'mods', None, (170, -20), 'left'), ((512, 160), 'goal', None, (-250, -20), 'right')]


def build(spec):
    return xfig.build(spec, MARKS)
