"""R02 · Say yes only to requests that match your strength. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((680, 385), 'gift', 'gifts', (-60, -230), 'center'), ((819, 499), 'ask', 'asks', (100, 200), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    return c
