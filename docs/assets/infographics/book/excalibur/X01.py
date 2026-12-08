"""X01 · Three sentences take you from your name to your first sales. Photo figure: stepping stones. All text comes from X01.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 800), 's1', 's1s', (-250, -30), 'right'), ((560, 600), 's2', 's2s', (250, -30), 'left'), ((512, 470), 's3', 's3s', (-250, -50), 'right')]


def build(spec):
    return xfig.build(spec, MARKS)
