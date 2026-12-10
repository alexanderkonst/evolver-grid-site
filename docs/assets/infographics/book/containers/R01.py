"""R01 · Uniqueness unfolds in levels, one step at a time. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((300, 330), 'skills', 'skillss', (-156, -138), 'center'), ((512, 515), 'signature', 'signatures', (311, -231), 'center'), ((700, 640), 'talents', 'talentss', (226, 89), 'center'), ((420, 760), 'genius', 'geniuss', (-222, 103), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    return c
