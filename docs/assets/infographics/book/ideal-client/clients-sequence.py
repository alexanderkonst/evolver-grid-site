"""clients-sequence · One way, done fully, is enough to start. Photo: four stepping stones, the first lit. Text from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
MARKS = [((108, 365), 'first', 'firsts', (120, 150), 'left'), ((323, 250), 'next', 'nexts', (160, -150), 'center')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 820, 760, fade=(0.62, 1.0), power=3)
