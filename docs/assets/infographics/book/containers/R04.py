"""R04 · Close each container with the shift named and measured. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((180, 560), 'shift', 'shifts', (-100, -200), 'center'), ((333, 540), 'seed', 'seeds', (40, 250), 'center'), ((704, 560), 'done', 'dones', (160, -200), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    return c
