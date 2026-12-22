import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import { EXCALIBUR_BOOKING_HREF } from "@/data/excaliburBooking";
import { VILLAGE_MAP, VILLAGE_PLACES } from "@/data/villagePlaces";
import {
  EXCALIBUR_PAGE,
  HALL_SIGN_IN_HREF,
  HALL_SPOT,
  SIGNAL_ORDER,
  hallLang,
  hallLetter,
  hallSignalName,
  hallView,
} from "@/lib/excaliburHall";

/** Roadmap 4.5: one closed hall on the Village map. The door reads the 4.1 record and opens with D. */
const rows = (...signals: string[]) => signals.map((signal) => ({ signal })) as never;

describe("hallView", () => {
  it("is closed with nothing logged: a new player, a guest", () => {
    expect(hallView([])).toEqual({ open: false, marks: { A: false, B: false, C: false, D: false } });
  });
  it("stays closed with A, B and C: only the exchange opens the door", () => {
    const v = hallView(rows("A", "B", "C"));
    expect(v.open).toBe(false);
    expect(v.marks).toEqual({ A: true, B: true, C: true, D: false });
  });
  it("opens once D is logged", () => {
    expect(hallView(rows("A", "B", "C", "D")).open).toBe(true);
    expect(hallView(rows("D")).open).toBe(true);
  });
  it("ignores rows that are not one of the four signals", () => {
    expect(hallView(rows("E", "d")).open).toBe(false);
  });
});

describe("hall words", () => {
  it("reads the language, English when unknown", () => {
    expect(hallLang("ru")).toBe("ru");
    expect(hallLang("es-MX")).toBe("es");
    expect(hallLang("en-US")).toBe("en");
    expect(hallLang("de")).toBe("en");
    expect(hallLang(undefined)).toBe("en");
  });
  it("names the four signals as the 4.1 record does, in EN, RU and ES", () => {
    expect(SIGNAL_ORDER.map((k) => hallSignalName(k, "ru"))).toEqual(["Моё", "Узнали", "Нужно", "Обмен"]);
    expect(SIGNAL_ORDER.map((k) => hallSignalName(k, "en"))).toEqual(["Mine", "Recognized", "Needed", "Exchange"]);
    expect(SIGNAL_ORDER.map((k) => hallSignalName(k, "es"))).toEqual(["Mío", "Reconocido", "Pedido", "Intercambio"]);
  });
  it("letters the marks А Б В Г in Russian and A B C D otherwise", () => {
    expect(SIGNAL_ORDER.map((k) => hallLetter(k, "ru"))).toEqual(["А", "Б", "В", "Г"]);
    expect(SIGNAL_ORDER.map((k) => hallLetter(k, "es"))).toEqual(["A", "B", "C", "D"]);
  });
});

describe("where the door leads", () => {
  it("books on one https address shared with 4.1", () => {
    expect(EXCALIBUR_BOOKING_HREF).toMatch(/^https:\/\//);
  });
  it("sends a guest through sign-in to the Excalibur page", () => {
    expect(EXCALIBUR_PAGE).toBe("/zone-of-genius/excalibur");
    expect(HALL_SIGN_IN_HREF).toBe("/auth?redirect=%2Fzone-of-genius%2Fexcalibur");
  });
});

describe("the hall on the map", () => {
  it("is not one of the village's places, so no place changes its state", () => {
    expect(VILLAGE_PLACES.map((p) => p.key)).not.toContain("excalibur");
    expect(VILLAGE_PLACES).toHaveLength(11);
  });
  it("stands inside the map and clear of every other pin", () => {
    expect(HALL_SPOT.x).toBeGreaterThan(5);
    expect(HALL_SPOT.x).toBeLessThan(95);
    expect(HALL_SPOT.y).toBeGreaterThan(20);
    expect(HALL_SPOT.y).toBeLessThan(80);
    const ratio = VILLAGE_MAP.width / VILLAGE_MAP.height;
    for (const p of VILLAGE_PLACES) {
      const d = Math.hypot((p.x - HALL_SPOT.x) * ratio, p.y - HALL_SPOT.y);
      expect(d, `${p.key} is ${d.toFixed(1)}% away`).toBeGreaterThanOrEqual(7);
    }
  });
});
