"""D02 · A download becomes a product when you can hold it. Photo figure: seed in hands. All text comes from D02.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 525), 'seed', None, (260, -200), 'left'), ((700, 760), 'hold', None, (60, 20), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
