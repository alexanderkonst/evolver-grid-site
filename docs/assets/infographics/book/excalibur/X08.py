"""X08 · To rise, cut the sandbags. Photo figure: balloon sandbags. All text comes from X08.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 330), 'rise', None, (230, -60), 'left'), ((610, 780), 'bags', 'bagss', (140, 40), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
