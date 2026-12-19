"""R04 · End every program with the change named and measured. Photo figure, labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((500, 350), 'shift', 'shifts', (-250, -170), 'center'), ((720, 330), 'num', 'nums', (190, -160), 'center'), ((660, 585), 'seed', 'seeds', (225, 80), 'center')]
def build(spec):
    c = kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
    return c
