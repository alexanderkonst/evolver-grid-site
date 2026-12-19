"""clients-friends · Your most aligned clients may be friends you helped for free. Photo figure: two friends by a lantern. Labels from the card yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clfig  # noqa: E402
MARKS = [((468, 740), 'w', 'ws', (-170, 170), 'center'), ((660, 500), 'm', 'ms', (230, -200), 'center')]
def build(spec):
    return clfig.build_at(spec, MARKS, 540, 800, 760, fade=(0.6, 1.0), power=2)
