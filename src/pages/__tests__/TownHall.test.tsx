import { describe, expect, it, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";
import { TownHallHall, hallOfFameSeed, visibleEntries, type HallOfFameEntry } from "../TownHall";

// The shell pulls in the Supabase client (needs localStorage); the Hall itself does not use it.
vi.mock("@/components/game/GameShellV2", () => ({ default: ({ children }: { children: unknown }) => children }));

// Real English strings, no i18n bootstrap: `t` walks the locale file and fills {{name}} / {{date}} / {{row}}.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: Record<string, string>) => {
      const hit = key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], en);
      return String(hit ?? key).replace(/\{\{(\w+)\}\}/g, (_, k) => opts?.[k] ?? "");
    },
  }),
}));

const render = (entries?: HallOfFameEntry[]) =>
  renderToString(
    <MemoryRouter>
      <TownHallHall entries={entries} />
    </MemoryRouter>,
  );

describe("Town Hall · Hall of Fame v0", () => {
  it("lists the seed newest first, each in rule 11 form", () => {
    const html = render();
    expect(html).toContain("Town Hall · Hall of Fame");
    expect(html.match(/data-testid="town-hall-entry"/g)).toHaveLength(hallOfFameSeed.length);
    expect(html).not.toContain("town-hall-empty");
    expect(html.indexOf('data-entry="16"')).toBeLessThan(html.indexOf('data-entry="1"'));
    expect(html.indexOf('data-entry="1"')).toBeLessThan(html.indexOf('data-entry="2c"'));
    for (const word of ["When", "Was:", "Now:"]) expect(html).toContain(word);
    expect(html).toContain("Shown as Evolver");
  });

  it("shows opted-in entries only", () => {
    const entries: HallOfFameEntry[] = [
      { id: "16", acceptedAt: "2026-12-21T19:50:00-07:00", displayName: "A", optIn: true },
      { id: "1", acceptedAt: "2026-12-21T01:35:00-07:00", displayName: "B", optIn: false },
    ];
    expect(visibleEntries(entries).map((e) => e.id)).toEqual(["16"]);
    const html = render(entries);
    expect(html).toContain('data-entry="16"');
    expect(html).not.toContain('data-entry="1"');
  });

  it("empty state: one sentence, no list", () => {
    for (const entries of [[], [{ id: "16", acceptedAt: "2026-12-21T19:50:00-07:00", displayName: "A", optIn: false }]]) {
      const html = render(entries);
      expect(html).toContain('data-testid="town-hall-empty"');
      expect(html).toContain(en.townHall.empty);
      expect(html).not.toContain("town-hall-list");
    }
  });

  it("every seed entry has its three lines in RU, EN and ES", () => {
    for (const locale of [ru, en, es]) {
      expect(locale.townHall.title).toBeTruthy();
      for (const { id } of hallOfFameSeed) {
        const s = (locale.townHall.seed as Record<string, { when: string; was: string; now: string }>)[id];
        expect(s?.when && s?.was && s?.now, `seed ${id}`).toBeTruthy();
      }
    }
    expect(ru.townHall.title).toBe("Ратуша · Зал славы");
    expect(en.townHall.title).toBe("Town Hall · Hall of Fame");
    expect(es.townHall.title).toBe("Ayuntamiento · Salón de la Fama");
  });
});
