"""R01 · Everyone climbs uniqueness one step at a time. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((290, 690), 'skills', 'skillss', (-150, 150), 'center'), ((430, 560), 'talents', 'talentss', (-260, -160), 'center'), ((680, 445), 'genius', 'geniuss', (205, 150), 'center'), ((700, 320), 'arch', 'archs', (170, -170), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    return c
