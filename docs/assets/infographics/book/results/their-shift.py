"""their-shift · Measure the shift, not the person. Photo: a lit path from where she started to where she stands."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402
MARKS = [((243, 283), 'start', 'starts', (70, -200), 'center'), ((834, 330), 'now', 'nows', (160, -230), 'center')]
def build(spec):
    return pfig.build(spec, MARKS, 680, 1080, quote_y=1000)
