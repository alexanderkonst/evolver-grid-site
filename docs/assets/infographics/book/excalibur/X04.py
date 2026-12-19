"""X04 · A good tagline comes back to you in their own words. Photo figure: ripples echo. All text comes from X04.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 486), 'say', None, (0, -250), 'center'), ((794, 678), 'back', None, (-40, 140), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
