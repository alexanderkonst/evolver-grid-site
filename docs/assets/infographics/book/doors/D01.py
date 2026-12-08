"""D01 · In a container, the direct route only looks slow. Photo figure: river meander. All text comes from D01.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((435, 384), 'slow', None, (-240, -20), 'right'), ((512, 154), 'arrive', None, (250, -20), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
