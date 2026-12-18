"""R07 · Name the cost of waiting, and they see a choice. Photo figure: an hourglass almost run out. Labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((540, 330), 'w', 'ws', (-230, -120), 'center'), ((540, 730), 'm', 'ms', (230, 150), 'center')]
def build(spec):
    return kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
