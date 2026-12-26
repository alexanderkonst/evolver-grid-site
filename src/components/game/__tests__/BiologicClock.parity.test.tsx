import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BiologicClock from "../BiologicClock";

// Clock E (issue #783), §0.2: every place renders the same BiologicClock. The English fallbacks, like BiologicClock.test.tsx.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: "1985-01-04", loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

const FROZEN = new Date("2026-12-05T17:27:00-07:00");

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(FROZEN); });
afterEach(() => { vi.useRealTimers(); });

// The same props every place passes (size aside), rendered the way the mount renders it.
const draw = (props: Record<string, unknown>) =>
  renderToStaticMarkup(<MemoryRouter><BiologicClock {...props} /></MemoryRouter>);

describe("§0.2 places: one clock, one component", () => {
  it("the Village, the profile and the product draw byte-identical markup (same size); the stage differs only by the open icon (L-17)", () => {
    const village = draw({ place: "village", placement: "card", size: 200 });
    const profile = draw({ place: "profile", placement: "card", size: 200 });
    const product = draw({ place: "product", placement: "card", size: 200 });
    const stage = draw({ place: "stage", placement: "card", size: 200 });
    expect(village.length).toBeGreaterThan(5000);
    expect(profile).toBe(village);
    expect(product).toBe(village);
    // the stage: the same clock, without the icon and without the room kept for it
    const without = village
      .replace(/<a [^>]*class="bio-clock__open"[^>]*>.*?<\/a>/s, "")
      .replace('class="bio-clock__stage has-open"', 'class="bio-clock__stage"');
    expect(without).not.toBe(village);
    expect(stage).toBe(without);
  });

  it("the open icon is on every place but the stage, one each, pointing at /equilibrium", () => {
    for (const place of ["village", "profile", "product"]) {
      const html = draw({ place });
      expect(html.match(/class="bio-clock__open"/g), place).toHaveLength(1);
      expect(html, place).toContain('href="/equilibrium"');
      expect(html, place).not.toContain("bio-clock__door");
    }
    const stage = draw({ place: "stage" });
    expect(stage).not.toContain("bio-clock__open");
    expect(stage).not.toContain("bio-clock__door");
    expect(draw({})).toContain("bio-clock__open"); // a mount that names no place gets the icon: the stage opts out, nothing else does
  });
});

// Every mount in src, found the way the spec says (`grep -rn "BiologicClock\|ProfileClock\|MoonDial" src`): a new mount must be added here, so it is looked at.
const SRC = new URL("../../../", import.meta.url).pathname;
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? (f === "__tests__" ? [] : walk(p)) : /\.tsx?$/.test(f) ? [p] : [];
  });

describe("§0.2 places: every mount is accounted for", () => {
  const mounts: string[] = [];
  for (const file of walk(SRC)) {
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(/<(BiologicClock|BiologicClockFace|ProfileClock|MoonDial)\b[^>]*?(\/?)>/g)) {
      mounts.push(`${relative(SRC, file)}: <${m[1]} ${(/place="(\w+)"/.exec(m[0]) ?? [])[1] ?? ""}`.trim());
    }
  }

  it("the mounts are exactly: Village (MoonDial), the stage, the product, the character sheet's three ProfileClock, and the signed-out preview of the profile's clock", () => {
    expect([...mounts].sort()).toEqual([
      "components/game/BiologicClock.tsx: <BiologicClockFace", // the connected BiologicClock draws the one face
      "components/game/MoonDial.tsx: <BiologicClock village", // the Village watch
      "components/game/ProfileClock.tsx: <BiologicClock profile", // the character sheet's clock
      "modules/equilibrium/EquilibriumV2Page.tsx: <BiologicClock product",
      "pages/ClockProfilePreview.tsx: <ProfileClock", // the signed-out preview of the profile's clock (the real page is gated)
      "pages/ClockStagePage.tsx: <BiologicClock stage",
      "pages/Village.tsx: <MoonDial",
      "pages/VillageOf.tsx: <MoonDial", // row 8e slice 2: a created village opens the same shared watch
      "pages/spaces/sections/ProfileOverview.tsx: <ProfileClock",
      "pages/spaces/sections/ProfileOverview.tsx: <ProfileClock",
      "pages/spaces/sections/ProfileOverview.tsx: <ProfileClock",
    ].sort());
  });

  it("nothing else draws a clock: the face is rendered only by the connected BiologicClock, and the one place without the icon is the stage", () => {
    const faces = mounts.filter((m) => m.includes("<BiologicClockFace"));
    expect(faces).toEqual(["components/game/BiologicClock.tsx: <BiologicClockFace"]);
    const optOuts = walk(SRC).filter((f) => /openIcon=\{false\}|openIcon=\{!/.test(readFileSync(f, "utf8")));
    expect(optOuts.map((f) => relative(SRC, f))).toEqual([]); // no mount switches the icon off by hand: only place="stage" does, inside BiologicClock
    expect(readFileSync(join(SRC, "components/game/BiologicClock.tsx"), "utf8")).toContain('openIcon={place !== "stage"}');
  });

  it("the profile clock passes place=\"profile\" and the village watch place=\"village\": the same props, the same clock", () => {
    expect(readFileSync(join(SRC, "components/game/ProfileClock.tsx"), "utf8")).toContain('place="profile"');
    expect(readFileSync(join(SRC, "components/game/MoonDial.tsx"), "utf8")).toContain('place="village"');
  });
});
