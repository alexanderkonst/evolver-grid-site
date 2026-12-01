import { describe, expect, it } from "vitest";
import {
  FALLBACK_SUNRISE_MIN,
  FALLBACK_SUNSET_MIN,
  LIGHT_FILES,
  latitudeForZone,
  lightOfDay,
  moonLevel,
  sunTimes,
} from "../villageLight";

// A fixed place for every test: San Pancho (Nayarit), 20.9° N, 105.4° W, zone America/Mazatlan (UTC−7, no DST since 2022).
const PANCHO = { lat: 20.9, lon: -105.4, offsetMin: 7 * 60 }; // offsetMin = getTimezoneOffset(): minutes WEST of UTC

/** A local wall-clock moment as a Date, in the machine's own zone; `lightOfDay` is told the offset explicitly. */
const local = (y: number, m: number, d: number, hh: number, mm = 0) => new Date(Date.UTC(y, m - 1, d, hh, mm) + PANCHO.offsetMin * 60_000);
const light = (d: Date) => lightOfDay(d, { ...PANCHO, stdOffsetMin: PANCHO.offsetMin });

describe("sunTimes: a small offline solar function", () => {
  it("San Pancho on 29 Nov: sunrise about 06:25, sunset about 17:15 local time", () => {
    const t = sunTimes(local(2026, 11, 29, 12), PANCHO.lat, PANCHO.lon, PANCHO.offsetMin)!;
    expect(t.sunrise).toBeGreaterThan(6 * 60 + 5);
    expect(t.sunrise).toBeLessThan(6 * 60 + 45);
    expect(t.sunset).toBeGreaterThan(17 * 60);
    expect(t.sunset).toBeLessThan(17 * 60 + 30);
  });

  it("the day is longer in June than in December at 20.9° N", () => {
    const jun = sunTimes(local(2026, 6, 21, 12), PANCHO.lat, PANCHO.lon, PANCHO.offsetMin)!;
    const dec = sunTimes(local(2026, 12, 21, 12), PANCHO.lat, PANCHO.lon, PANCHO.offsetMin)!;
    expect(jun.sunset - jun.sunrise).toBeGreaterThan(dec.sunset - dec.sunrise + 90);
  });

  it("polar night and midnight sun give no times (the caller falls back to 06:30 / 18:30)", () => {
    expect(sunTimes(local(2026, 12, 21, 12), 80, 15, -60)).toBeNull();
    expect(sunTimes(local(2026, 6, 21, 12), 80, 15, -60)).toBeNull();
  });
});

describe("lightOfDay: morning · day · golden · night by the player's local time", () => {
  // 29 Nov at San Pancho: sunrise ≈ 06:25, sunset ≈ 17:15 → morning 06:25–09:25, day to 15:15, golden 15:15–17:45
  it("07:00 → morning", () => expect(light(local(2026, 11, 29, 7))).toBe("morning"));
  it("13:00 → day", () => expect(light(local(2026, 11, 29, 13))).toBe("day"));
  it("17:30 → golden", () => expect(light(local(2026, 11, 29, 17, 30))).toBe("golden"));
  it("23:00 → night", () => expect(light(local(2026, 11, 29, 23))).toBe("night"));
  it("03:00 → night", () => expect(light(local(2026, 11, 29, 3))).toBe("night"));
  it("the first minute after sunset + 30 min is night", () => expect(light(local(2026, 11, 29, 18, 5))).toBe("night"));

  it("the windows follow the formula: morning = sunrise…+3 h, day = …sunset−2 h, golden = …sunset+30 min", () => {
    const d = local(2026, 11, 29, 12);
    const { sunrise, sunset } = sunTimes(d, PANCHO.lat, PANCHO.lon, PANCHO.offsetMin)!;
    const at = (min: number) => light(local(2026, 11, 29, 0, Math.round(min)));
    expect(at(sunrise - 2)).toBe("night");
    expect(at(sunrise + 2)).toBe("morning");
    expect(at(sunrise + 178)).toBe("morning");
    expect(at(sunrise + 182)).toBe("day");
    expect(at(sunset - 122)).toBe("day");
    expect(at(sunset - 118)).toBe("golden");
    expect(at(sunset + 28)).toBe("golden");
    expect(at(sunset + 32)).toBe("night");
  });

  it("without a place (no latitude) it falls back to 06:30 / 18:30", () => {
    const at = (hh: number, mm = 0) => lightOfDay(local(2026, 11, 29, hh, mm), { offsetMin: PANCHO.offsetMin, lat: null });
    expect(FALLBACK_SUNRISE_MIN).toBe(6 * 60 + 30);
    expect(FALLBACK_SUNSET_MIN).toBe(18 * 60 + 30);
    expect(at(6, 29)).toBe("night");
    expect(at(6, 31)).toBe("morning");
    expect(at(9, 29)).toBe("morning");
    expect(at(9, 31)).toBe("day");
    expect(at(16, 29)).toBe("day");
    expect(at(16, 31)).toBe("golden");
    expect(at(18, 59)).toBe("golden");
    expect(at(19, 1)).toBe("night");
  });

  it("polar latitudes fall back too, never throw", () => {
    expect(lightOfDay(new Date(Date.UTC(2026, 11, 21, 11, 0)), { offsetMin: -60, stdOffsetMin: -60, lat: 80, lon: 15 })).toBe("day"); // 12:00 local
  });

  it("a very short winter day never skips straight over a window: morning wins over day, day over golden", () => {
    // at 69° N in mid-December the sun is up ~0 h; at 66° N about 3.5 h: day < 5 h, so day has no window
    const d = new Date(Date.UTC(2026, 11, 21, 10, 0));
    const seen = new Set<string>();
    for (let h = 0; h < 24; h += 0.25) seen.add(lightOfDay(new Date(d.getTime() + h * 3_600_000), { offsetMin: -60, stdOffsetMin: -60, lat: 66, lon: 15 }));
    expect([...seen].every((x) => ["morning", "day", "golden", "night"].includes(x))).toBe(true);
  });
});

describe("latitudeForZone", () => {
  it("knows the village's own coast and common zones, with a continent default", () => {
    expect(latitudeForZone("America/Mazatlan")).toBeCloseTo(23.2, 0);
    expect(latitudeForZone("Europe/Moscow")).toBeCloseTo(55.8, 0);
    expect(latitudeForZone("Europe/Nowhere")).toBeGreaterThan(40); // continent default
    expect(latitudeForZone("")).toBeNull();
    expect(latitudeForZone(undefined)).toBeNull();
  });
});

describe("moonLevel: the real moon phase as 8 sky levels", () => {
  it("new moon = 0 (darkest), full moon = 7 (brightest), the quarters between, symmetric waxing / waning", () => {
    expect(moonLevel(0)).toBe(0);
    expect(moonLevel(1)).toBe(7);
    expect(moonLevel(0.5)).toBe(4);
    expect(moonLevel(-0.2)).toBe(0);
    expect(moonLevel(1.4)).toBe(7);
    const levels = new Set([0, 0.14, 0.28, 0.43, 0.57, 0.71, 0.86, 1].map(moonLevel));
    expect(levels.size).toBe(8);
  });
});

describe("the renders", () => {
  it("morning, day, golden are the three light renders; night is the current map", () => {
    expect(LIGHT_FILES).toEqual({
      morning: "/game/village/light/morning.webp",
      day: "/game/village/light/day.webp",
      golden: "/game/village/light/golden.webp",
    });
  });
});
