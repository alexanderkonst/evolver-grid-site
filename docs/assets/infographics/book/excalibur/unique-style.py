"""unique-style · Style is born from uniqueness. Photo: a mirror among colour swatches, type and photographs."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402
MARKS = [((324, 292), 'colours', 'colourss', (0, 250), 'center'), ((809, 105), 'type', 'types', (0, -200), 'center'),
         ((1279, 292), 'images', 'imagess', (0, 250), 'center'), ((805, 380), 'you', 'yous', (0, 280), 'center')]
def build(spec):
    return pfig.build(spec, MARKS, 700, 1000, quote_y=1110)
