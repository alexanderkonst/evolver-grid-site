"""R03 · No clear request, no session. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((512, 499), 'q', 'qs', (0, -199), 'center'), ((900, 520), 's', 'ss', (62, 246), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    P.attribution(c, spec.text['attribution'])
    return c
