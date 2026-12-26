/**
 * Row 9, judge 2026-12-25 20:30 MST: /console/preview said «two example cards» and «tap the crystal, then the
 * Console tab», but a tap on the crystal shows four buttons (Ether, Water, Fire, Earth) around «Air · My AI»,
 * and the Console tab is behind Air. The line has to name what the visitor actually sees, in order.
 */
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";

const locales = { en, ru, es } as const;

describe("/console/preview copy matches what opens", () => {
  for (const [lang, d] of Object.entries(locales)) {
    const body = d.consolePreview.body;
    const air = `«${d.instrument.body.air} · ${d.instrument.face.air}»`;

    it(`${lang}: names the four bodies that open around the crystal`, () => {
      for (const k of ["ether", "water", "fire", "earth"] as const) expect(body).toContain(d.instrument.body[k]);
    });

    it(`${lang}: says to tap «Air · My AI» before the Console tab`, () => {
      expect(body).toContain(air);
      const tab = lang === "ru" ? "«Консоль»" : lang === "es" ? "Consola" : "Console tab";
      expect(body.indexOf(air)).toBeLessThan(body.lastIndexOf(tab));
    });
  }
});
