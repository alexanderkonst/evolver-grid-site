"""old-os · Old beliefs run like an outdated system. Photo: an old CRT glowing on the plain; a person looking at it."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402
MARKS = [((461, 421), 'old', 'olds', (0, -240), 'center'), ((1133, 330), 'you', 'yous', (100, -230), 'center')]
def build(spec):
    return pfig.build(spec, MARKS, 720, 1000, quote_y=1060)
