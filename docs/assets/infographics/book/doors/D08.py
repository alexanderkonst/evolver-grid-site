"""D08 · Finishing the foundation stops the energy leak. Photo figure: keystone arch. All text comes from D08.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 243), 'key', None, (250, -30), 'left'), ((256, 700), 'holds', None, (-60, 120), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
