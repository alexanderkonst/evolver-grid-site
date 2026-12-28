import { readFileSync } from "node:fs";
import { parse } from "postcss";
import { expect, it } from "vitest";

const styles = [
  "src/pages/Village.css",
  "src/components/game/VillageMapArt.css",
  "src/components/game/ChestKey.css",
  "src/components/game/PlaceState.css",
  "src/styles/lunar-world.css",
];

it.each(styles)("%s disables Village motion under reduced motion", (file) => {
  const css = parse(readFileSync(file, "utf8"));
  const stopped = new Set<string>();
  css.walkAtRules("media", (media) => {
    if (media.params !== "(prefers-reduced-motion: reduce)") return;
    media.walkRules((rule) => {
      const resets = new Set<string>();
      rule.walkDecls(/^(animation|transition)$/, (decl) => {
        if (decl.important && decl.value === "none") resets.add(decl.prop);
      });
      if (resets.size === 2) rule.selectors.forEach((selector) => stopped.add(selector));
    });
  });

  css.walkAtRules("keyframes", () => {
    expect(stopped.size).toBeGreaterThan(0);
  });
  css.walkDecls(/^(animation|transition)$/, (decl) => {
    if (decl.value === "none" || decl.parent?.type !== "rule") return;
    for (const selector of decl.parent.selectors) {
      // The Lunar stylesheet also styles the separate game intro.
      if (file.endsWith("lunar-world.css") && !selector.includes(".vl-")) continue;
      expect(stopped).toContain(selector);
    }
  });
});
