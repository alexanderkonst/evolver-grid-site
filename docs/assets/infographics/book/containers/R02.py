"""R02 · Take the requests your gift answers directly. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((819, 499), 'gift', 'gifts', (120, -179), 'center'), ((410, 512), 'ask', 'asks', (-215, 221), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    return c
