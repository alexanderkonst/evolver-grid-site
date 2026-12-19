"""E01 in Russian: same card as E01.py; strings from E01.ru.card.yaml; Cyrillic sans via adp/localize.py."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "adp"))
import localize as L  # noqa: E402
import efig  # noqa: E402
POINTS = [((512, 55), 's1', 'up'), ((955, 500), 's2', 'up'), ((512, 965), 's3', 'down'), ((70, 500), 's4', 'up')]


def build(spec):
    restore = L.use("ru")
    try:
        c = efig.build(spec, POINTS)
    except BaseException:
        restore(); raise
    save = c.save
    def _save(*a, **k):
        try:
            return save(*a, **k)
        finally:
            restore()
    c.save = _save
    return c
