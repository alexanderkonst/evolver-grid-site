// @vitest-environment jsdom
// Row 9, judge FAIL 2026-12-21 06:20 MST (docs/02-strategy/judge-verdicts.md#row-9): fixes 3 (separator) and 4 (touch size).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
const en = JSON.parse(readFileSync(join(__dirname, "../../../../locales/en/common.json"), "utf8"));
const lookup = (tree: unknown, key: string): string =>
  key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], tree) as string;
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, vars?: Record<string, string | number>) =>
      (lookup(en, key) ?? key).replace(/\{\{(\w+)\}\}/g, (_, k) => String(vars?.[k] ?? "")),
  }),
}));

import { chainWith } from "@/lib/console/__tests__/fixtures";
import { writeChain } from "@/lib/console/phoenixChain";
import { PREVIEW_CHAIN } from "@/lib/console/previewSeed";
import ConsolePanel from "../ConsolePanel";

beforeEach(() => {
  window.sessionStorage.clear();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(cleanup);

const panel = () => render(<ConsolePanel ownerId={null} language="en" messages={[]} getPlayerCard={() => null} />);

describe("fix 3 · a sample card's accessible text never glues two phrases", () => {
  it("a mistake and its sign are separated by a full stop and a space", () => {
    writeChain(null, PREVIEW_CHAIN);
    panel();
    const items = screen.getByTestId("console-card-2").querySelectorAll("li");
    const mistake = Array.from(items).find((li) => /Sample mistake one/.test(li.textContent ?? ""))!;
    expect(mistake.textContent).toMatch(/Sample mistake one\. Sign: Sample sign one/);
  });
});

describe("fix 4 · the visible size of the dial and of My set", () => {
  it("draws each dial station at 14 units or more, so on a phone the visible mark is about the 44 px door", () => {
    writeChain(null, chainWith(1, 2));
    panel();
    const ring = screen.getByTestId("console-dial-ring");
    const radii = (state: string) =>
      Array.from(ring.querySelectorAll(`[data-station-state="${state}"] circle`)).map((c) => Number(c.getAttribute("r")));
    expect(Math.max(...radii("done"))).toBeGreaterThanOrEqual(14);
    expect(Math.max(...radii("current"))).toBeGreaterThanOrEqual(16);
    expect(Math.max(...radii("closed"))).toBeGreaterThanOrEqual(14);
  });
  it("keeps the dial at 148 px on a phone and 160 px on desktop, and the doors at 44 px", () => {
    writeChain(null, chainWith(1, 2));
    panel();
    const frame = screen.getByTestId("console-dial-ring").parentElement!;
    expect(frame.className).toMatch(/h-\[148px\] w-\[148px\]/);
    expect(frame.className).toMatch(/sm:h-\[160px\] sm:w-\[160px\]/);
    for (const id of [1, 2, 3, 4, 5]) expect(screen.getByTestId(`console-dial-station-${id}`).className).toMatch(/h-11 w-11/);
  });
  it("makes the My set row a raised, 48 px row, so what is drawn is what is pressed", () => {
    panel();
    const toggle = screen.getByRole("button", { name: en.yourAiConsole.set.toggle });
    expect(toggle.className).toMatch(/min-h-12/);
    expect(toggle.style.backgroundColor).not.toBe("");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });
});
