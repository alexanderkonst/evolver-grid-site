// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, renderHook } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import VillageMapArt, { LIGHT_FADE_MS, MAP_CRYSTAL_SRC, collectiveHouseLayerSrc, townHallLayerSrc, useLightOfDay } from "../VillageMapArt";
import { LIGHT_FILES, LIGHT_RECHECK_MS, type LightOfDay } from "@/lib/villageLight";

const NIGHT = "/game/village/lunar/map.webp";
const props = { nightSrc: NIGHT, alt: "The village", width: 1024, height: 1024 };

const nightless = (l: string) => `/game/village/town-hall-layer/${l}.webp`;

const reduced = (on: boolean) =>
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: on && q.includes("prefers-reduced-motion"),
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

// The player's device: San Pancho (Nayarit), America/Mazatlan, UTC−7 all year (the test machine's own zone does not matter).
const UTC_MINUS_7 = 7 * 60;
beforeAll(() => {
  vi.spyOn(Date.prototype, "getTimezoneOffset").mockReturnValue(UTC_MINUS_7);
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(
    () => ({ resolvedOptions: () => ({ timeZone: "America/Mazatlan" }) }) as unknown as Intl.DateTimeFormat,
  );
});

beforeEach(() => {
  vi.useFakeTimers();
  reduced(false);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

/** 29 Nov, `hh:mm` on the player's wall clock. */
const at = (hh: number, mm = 0) => vi.setSystemTime(new Date(Date.UTC(2026, 10, 29, hh, mm) + UTC_MINUS_7 * 60_000));

describe("useLightOfDay: the right render for the local hour (mocked clock, 29 Nov, San Pancho)", () => {
  const lightAt = (hh: number, mm = 0) => {
    at(hh, mm);
    return renderHook(() => useLightOfDay(true)).result.current;
  };
  it("07:00 → morning", () => expect(lightAt(7)).toBe("morning"));
  it("13:00 → day", () => expect(lightAt(13)).toBe("day"));
  it("17:30 → golden", () => expect(lightAt(17, 30)).toBe("golden"));
  it("23:00 → night", () => expect(lightAt(23)).toBe("night"));

  it("re-checks every 10 minutes and follows the clock", () => {
    at(17, 30);
    const { result } = renderHook(() => useLightOfDay(true));
    expect(result.current).toBe("golden");
    at(18, 20); // sunset ≈ 17:14, +30 min = 17:44
    act(() => void vi.advanceTimersByTime(LIGHT_RECHECK_MS));
    expect(result.current).toBe("night");
  });

  it("disabled (a light skin) it stays night, the map as before", () => {
    at(13);
    expect(renderHook(() => useLightOfDay(false)).result.current).toBe("night");
  });
});

describe("VillageMapArt: one render at a time, the crystal on every day render", () => {
  it("night: only the night map loads, no laid-on crystal (the map has its own)", () => {
    const { container } = render(<VillageMapArt light="night" {...props} />);
    const imgs = [...container.querySelectorAll<HTMLImageElement>("img.vl-map-img")];
    expect(imgs.map((i) => i.getAttribute("src"))).toEqual([NIGHT]);
    expect(container.querySelector(".vl-map-crystal")).toBeNull();
    expect(imgs[0].getAttribute("alt")).toBe("The village");
  });

  it.each(["morning", "day", "golden"] as const)("%s: only that render loads, same frame, crystal laid over it", (light) => {
    const { container } = render(<VillageMapArt light={light} {...props} />);
    const imgs = [...container.querySelectorAll<HTMLImageElement>("img.vl-map-img")];
    expect(imgs.map((i) => i.getAttribute("src"))).toEqual([LIGHT_FILES[light]]);
    expect(imgs[0].getAttribute("width")).toBe("1024");
    expect(imgs[0].getAttribute("height")).toBe("1024");
    const crystal = container.querySelector<HTMLImageElement>("img.vl-map-crystal")!;
    expect(crystal.getAttribute("src")).toBe(MAP_CRYSTAL_SRC);
    expect(crystal.getAttribute("aria-hidden")).toBe("true");
  });

  it.each([
    ["morning", "/game/village/haze/morning.webp"],
    ["day", null],
    ["golden", "/game/village/haze/golden.webp"],
    ["night", null],
  ] as const)("%s: selects only the matching decorative haze", (light, src) => {
    const { container } = render(<VillageMapArt light={light} {...props} />);
    const haze = container.querySelectorAll<HTMLImageElement>(".vl-map-haze");
    expect([...haze].map((img) => img.getAttribute("src"))).toEqual(src ? [src] : []);
    if (src) {
      expect(haze[0].getAttribute("aria-hidden")).toBe("true");
      expect(haze[0].style.pointerEvents).toBe("none");
    }
  });

  it.each([
    ["morning", nightless("morning")],
    ["day", nightless("day")],
    ["golden", nightless("golden")],
    ["night", "/game/village/town-hall-layer/lunar.webp"],
  ] as const)("%s: one decorative Town Hall layer over the render, the pin untouched", (light, src) => {
    const { container } = render(<VillageMapArt light={light} {...props} />);
    const hall = container.querySelectorAll<HTMLImageElement>("img.vl-town-hall-layer");
    expect([...hall].map((i) => i.getAttribute("src"))).toEqual([src]);
    expect(hall[0].getAttribute("aria-hidden")).toBe("true");
    expect(hall[0].getAttribute("alt")).toBe("");
    expect(hall[0].style.pointerEvents).toBe("none");
    expect(hall[0].getAttribute("width")).toBe("1024");
    // the layer paints over the render itself
    const layer = container.querySelector(".vl-light-layer")!;
    const order = [...layer.children];
    expect(order.indexOf(hall[0])).toBeGreaterThan(order.indexOf(layer.querySelector("img.vl-map-img")!));
  });

  it.each([
    ["morning", "/game/village/collective-house-layer/morning.webp"],
    ["day", "/game/village/collective-house-layer/day.webp"],
    ["golden", "/game/village/collective-house-layer/golden.webp"],
    ["night", "/game/village/collective-house-layer/lunar.webp"],
  ] as const)("%s: one decorative Collective house layer over the render, the pin untouched", (light, src) => {
    const { container } = render(<VillageMapArt light={light} {...props} />);
    const house = container.querySelectorAll<HTMLImageElement>("img.vl-collective-house-layer");
    expect([...house].map((i) => i.getAttribute("src"))).toEqual([src]);
    expect(house[0].getAttribute("aria-hidden")).toBe("true");
    expect(house[0].getAttribute("alt")).toBe("");
    expect(house[0].style.pointerEvents).toBe("none");
    expect(house[0].getAttribute("width")).toBe("1024");
    const layer = container.querySelector(".vl-light-layer")!;
    const order = [...layer.children];
    expect(order.indexOf(house[0])).toBeGreaterThan(order.indexOf(layer.querySelector("img.vl-map-img")!));
  });

  it("the Collective house night layer follows the night map", () => {
    expect(collectiveHouseLayerSrc("night", "/game/village/map.webp")).toBe("/game/village/collective-house-layer/night.webp");
    expect(collectiveHouseLayerSrc("night", "/game/village/lunar/map.webp")).toBe("/game/village/collective-house-layer/lunar.webp");
  });

  it("the night layer follows the night map: current map -> night.webp, Lunar map -> lunar.webp", () => {
    expect(townHallLayerSrc("night", "/game/village/map.webp")).toBe("/game/village/town-hall-layer/night.webp");
    expect(townHallLayerSrc("night", "/game/village/lunar/map.webp")).toBe("/game/village/town-hall-layer/lunar.webp");
  });

  it("the first paint shows at once (no fade on load)", () => {
    const { container } = render(<VillageMapArt light="day" {...props} />);
    expect(container.querySelector(".vl-light-layer")!.getAttribute("data-shown")).toBe("true");
  });
});

describe("VillageMapArt: a change of light cross-fades 1.5 s, then the old render leaves", () => {
  const swap = (from: LightOfDay, to: LightOfDay) => {
    const view = render(<VillageMapArt light={from} {...props} />);
    view.rerender(<VillageMapArt light={to} {...props} />);
    return view;
  };

  it("both renders are on the page while the new one fades in; the old one leaves 1.5 s after the new one has loaded", () => {
    const { container } = swap("day", "golden");
    const layer = (l: string) => container.querySelector(`.vl-light-layer[data-light="${l}"]`);
    expect(layer("day")).not.toBeNull();
    expect(layer("golden")!.getAttribute("data-shown")).toBe("false"); // not in until its image has loaded
    expect(layer("golden")!.getAttribute("data-top")).toBe("true");

    // the old render stays while the new one is still loading, however long that takes
    act(() => void vi.advanceTimersByTime(10_000));
    expect(layer("day")).not.toBeNull();

    fireEvent.load(layer("golden")!.querySelector("img.vl-map-img")!);
    expect(layer("golden")!.getAttribute("data-shown")).toBe("false");
    fireEvent.load(layer("golden")!.querySelector(".vl-map-haze")!);
    expect(layer("golden")!.getAttribute("data-shown")).toBe("true");
    act(() => void vi.advanceTimersByTime(LIGHT_FADE_MS - 1));
    expect(layer("day")).not.toBeNull();
    act(() => void vi.advanceTimersByTime(2));
    expect(layer("day")).toBeNull();
    expect(container.querySelectorAll("img.vl-map-img")).toHaveLength(1);
    // only the visible render carries the alt text
    expect(container.querySelector("img.vl-map-img")!.getAttribute("alt")).toBe("The village");
  });

  it("the render underneath is decoration (alt empty, aria-hidden)", () => {
    const { container } = swap("morning", "day");
    const under = container.querySelector(`.vl-light-layer[data-light="morning"] img.vl-map-img`)!;
    expect(under.getAttribute("alt")).toBe("");
    expect(under.getAttribute("aria-hidden")).toBe("true");
  });

  it("prefers-reduced-motion: no fade wait, the old render goes the moment the new one has loaded", () => {
    reduced(true);
    const { container } = swap("day", "golden");
    fireEvent.load(container.querySelector(`.vl-light-layer[data-light="golden"] img.vl-map-img`)!);
    fireEvent.error(container.querySelector(".vl-map-haze")!);
    act(() => void vi.advanceTimersByTime(0));
    expect(container.querySelector(`.vl-light-layer[data-light="day"]`)).toBeNull();
  });

  it("a second change inside the fade keeps one render underneath, never a pile", () => {
    const { container, rerender } = swap("morning", "day");
    rerender(<VillageMapArt light="golden" {...props} />);
    expect(container.querySelectorAll(".vl-light-layer")).toHaveLength(2);
    expect(container.querySelector(`.vl-light-layer[data-light="morning"]`)).toBeNull();
  });
});
