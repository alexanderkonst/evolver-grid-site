"""clients-square · Four ways bring your people to you. Photo: four-bract flower. Text from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
MARKS = [((300, 250), 'q1', 'q1s', (0, -200), 'center'), ((724, 250), 'q2', 'q2s', (0, -200), 'center'),
         ((300, 780), 'q3', 'q3s', (0, 95), 'center'), ((724, 780), 'q4', 'q4s', (0, 95), 'center')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 800, 660, fade=(0.70, 1.0), power=3)
