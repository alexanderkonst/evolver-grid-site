"""R05 · Mirror their request back until they rate it ten. Photo figure: a dewdrop holding the flower behind it. Labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kfig  # noqa: E402
from kfig import P  # noqa: E402,F401
MARKS = [((330, 280), 'w', 'ws', (-20, -160), 'center'), ((610, 560), 'm', 'ms', (190, 230), 'center')]
def build(spec):
    return kfig.build_at(spec, MARKS, 540, 830, 740, fade=(0.5, 0.95), power=2)
