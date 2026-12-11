"""spectrum · Freedom is a spectrum, not a switch. Photo: one road from night to dawn, one walker."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402
MARKS = [((90, 588), 'lo', None, (70, 190), 'center'), ((1290, 588), 'hi', None, (-80, 190), 'center'), ((881, 540), 'now', 'nows', (-30, 230), 'center')]
def build(spec):
    return pfig.build(spec, MARKS, 680, 1000, quote_y=1120)
