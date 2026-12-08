"""X06 · Serve people a few stages behind you, not beginners and not peers. Photo figure: nautilus. All text comes from X06.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((860, 640), 'you', None, (70, 140), 'left'), ((380, 560), 'clients', None, (-160, 260), 'center'), ((512, 460), 'early', None, (-250, -250), 'right')]


def build(spec):
    return xfig.build(spec, MARKS)
