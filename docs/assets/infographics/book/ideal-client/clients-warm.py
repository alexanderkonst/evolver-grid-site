"""clients-warm · Write to the one who comes to mind. Photo: one seed, one open hand. Text from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
MARKS = [((350, 276), 'msg', 'msgs', (-60, -170), 'center'), ((600, 680), 'who', 'whos', (200, 120), 'left')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 820, 760, fade=(0.45, 0.95), power=2)
