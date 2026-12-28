#!/usr/bin/env python3
"""Row 32 slice 4 before/after check: the Town Hall layers change nothing outside their box.

For every light: composite the layer over the shipped render (the same alpha-over the browser does), then compare
with the render itself.
  1. outside the layer box (box.json) the two images are pixel-identical (difference = 0);
  2. the layer's alpha is 0 everywhere outside the box (so 1 cannot pass by an empty layer);
  3. inside the box the layer does change pixels (the building is there);
  4. the Aether crystal (x 498-557, y 201-261) and the minaret's pale pixels (finial, dome, shaft) are untouched in every light;
  5. the layers are 1024x1024 RGBA, like the renders and the haze.
Run from the repo root:  python3 scripts/village/check_town_hall_layer.py   (exit 1 on any failure)
"""
import json
import pathlib
import sys

import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
V = ROOT / "public/game/village"
BASES = {
    "morning": V / "light/morning.webp",
    "day": V / "light/day.webp",
    "golden": V / "light/golden.webp",
    "night": V / "map.webp",
    "lunar": V / "lunar/map.webp",
}
KEEP_OUT = {"aether crystal": (498, 201, 557, 261)}
# The minaret stands in front of the hall: its own pale pixels (finial, dome, shaft) in this box must not change.
MINARET_BOX = (655, 205, 710, 300)


def main() -> int:
    x0, y0, x1, y1 = json.loads((V / "town-hall-layer/box.json").read_text())["box_x0y0x1y1"]
    ok = True
    print(f"layer box x {x0}-{x1}, y {y0}-{y1} ({x1 - x0}x{y1 - y0} of 1024x1024)")
    for light, base_path in BASES.items():
        layer = Image.open(V / f"town-hall-layer/{light}.webp")
        base = Image.open(base_path).convert("RGBA")
        errs = []
        if layer.size != (1024, 1024) or layer.mode != "RGBA":
            errs.append(f"layer is {layer.size} {layer.mode}, want 1024x1024 RGBA")
        layer = layer.convert("RGBA")
        comp = Image.alpha_composite(base, layer)
        diff = (np.asarray(comp).astype(int) - np.asarray(base).astype(int)).any(axis=-1)
        a = np.asarray(layer)[..., 3]
        outside = np.ones(diff.shape, bool)
        outside[y0:y1, x0:x1] = False
        out_diff, out_alpha, in_diff = int(diff[outside].sum()), int((a[outside] > 0).sum()), int(diff[~outside].sum())
        if out_diff:
            errs.append(f"{out_diff} pixels differ outside the box")
        if out_alpha:
            errs.append(f"{out_alpha} non-transparent layer pixels outside the box")
        if in_diff == 0:
            errs.append("the layer changes nothing inside the box (empty layer)")
        for name, (a0, b0, a1, b1) in KEEP_OUT.items():
            n = int(diff[b0:b1, a0:a1].sum())
            if n:
                errs.append(f"{n} pixels of the {name} changed")
        mx0, my0, mx1, my1 = MINARET_BOX
        b = np.asarray(base).astype(int)[my0:my1, mx0:mx1, :3]
        pale = (b.mean(-1) > 150) & ((b.max(-1) - b.min(-1)) < 70)
        n = int((diff[my0:my1, mx0:mx1] & pale).sum())
        if n:
            errs.append(f"{n} pale pixels of the minaret changed")
        print(f"{light:8s} outside box: {out_diff} differing px, {out_alpha} opaque px | inside box: {in_diff} px painted | " + ("PASS" if not errs else "FAIL " + "; ".join(errs)))
        ok &= not errs
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
