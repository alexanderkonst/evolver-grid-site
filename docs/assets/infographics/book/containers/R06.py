"""R06 · Compact your work into a method; stop carrying clients. Photo figure: an open pea pod with three peas. Labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((856, 262), 'pod', 'pods', (40, -150), 'center'), ((400, 585), 'peas', 'peass', (-110, 220), 'center')]
def build(spec):
    return kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
