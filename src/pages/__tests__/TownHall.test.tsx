import { describe, expect, it, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import en from "@/locales/en/common.json";
import { TownHallHall } from "../TownHall";

// The shell pulls in the Supabase client (needs localStorage); the Hall itself does not use it.
vi.mock("@/components/game/GameShellV2", () => ({ default: ({ children }: { children: unknown }) => children }));

// Real English strings, no i18n bootstrap: `t` walks the locale file.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const hit = key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], en);
      return String(hit ?? key);
    },
  }),
}));

const render = () =>
  renderToString(
    <MemoryRouter>
      <TownHallHall />
    </MemoryRouter>,
  );

describe("Town Hall · Hall of Fame", () => {
  it("shows the honest empty state and opt-in chip, with no honour list", () => {
    const html = render();
    expect(html).toContain('data-testid="town-hall-empty"');
    expect(html).toContain(en.townHall.empty);
    expect(html).toContain(en.townHall.optIn);
    expect(html).toContain(en.townHall.subtitle);
    expect(html).not.toContain("town-hall-entry");
    expect(html).not.toContain("town-hall-list");
  });

  it("shows the inside-hall scene, not the exterior", () => {
    const html = render();
    expect(html).toContain('data-testid="town-hall-inside"');
    expect(html).toContain('src="/game/village/town-hall-inside.webp"');
    expect(html).toContain(en.townHall.insideAlt);
    expect(html).not.toContain('src="/game/village/town-hall.webp"');
  });

  it("links back to the Village", () => {
    const html = render();
    expect(html).toContain('data-testid="town-hall-back"');
    expect(html).toContain('href="/village"');
  });
});
