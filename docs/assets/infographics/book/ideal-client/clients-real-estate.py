"""clients-real-estate · Your profiles are real estate that pulls. Photo: shop sign at night. Text from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
MARKS = [((606, 380), 'sign', 'signs', (-250, -150), 'right'), ((616, 580), 'wall', 'walls', (-260, 220), 'right')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 820, 720)
