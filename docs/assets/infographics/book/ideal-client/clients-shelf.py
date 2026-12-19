"""clients-shelf · People put you on a shelf they already know. Photo figure: rows of plain jars, one glowing. Labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
MARKS = [((300, 420), 'w', 'ws', (-40, -190), 'center'), ((640, 640), 'm', 'ms', (120, 230), 'center')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 800, 760, fade=(0.6, 1.0), power=2)
