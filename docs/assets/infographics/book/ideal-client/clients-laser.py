"""clients-laser · Your laser lights one stranger who is yours. Photo: a dark plain of strangers; one thin beam, one lit person. Text from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
# photo px in the 860x340 crop: beam mid-plain, the one lit person
MARKS = [((300, 132), 'beam', 'beams', (-60, 200), 'center'), ((662, 170), 'who', 'whos', (0, -230), 'center')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 790, 1060, fade=(0.72, 1.0), power=4)
