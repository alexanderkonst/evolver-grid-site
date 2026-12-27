// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
let mockState: { rows: unknown[]; status: string; signedIn?: boolean } = { rows: [], status: "ready", signedIn: true };
vi.mock("@/hooks/useExcaliburSignals", () => ({
  useExcaliburSignals: () => ({ ...mockState, reload: () => {}, save: async () => {}, remove: async () => {} }),
}));
// The readiness button has its own tests (ExcaliburReadiness.test.tsx); here the section counts only its four signals.
vi.mock("@/components/excalibur/ReadinessEntry", () => ({ default: () => <div data-testid="readiness-stub" /> }));
let mockLang = "ru";
vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { language: mockLang } }) }));

import ExcaliburStone from "@/components/excalibur/ExcaliburStone";
import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";
import { stoneView } from "@/lib/excaliburSignals";

const row = (signal: string, evidence = "e") => ({ signal, evidence, logged_at: "2026-12-19T12:00:00Z", updated_at: "2026-12-19T12:00:00Z" });

describe("ExcaliburStone", () => {
  it("draws open cracks only for logged signals, and has an accessible name", () => {
    const html = renderToStaticMarkup(<ExcaliburStone view={stoneView([row("A"), row("C")] as never)} alt="камень" />);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="камень"');
    expect(html).toContain('data-stone-state="cracked"');
    expect(html).toMatch(/data-crack="A" data-open="true"/);
    expect(html).toMatch(/data-crack="B" data-open="false"/);
    expect(html).toMatch(/data-crack="C" data-open="true"/);
  });
  it("is open with D and whole with nothing", () => {
    expect(renderToStaticMarkup(<ExcaliburStone view={stoneView([row("D")] as never)} alt="x" />)).toContain('data-stone-state="open"');
    expect(renderToStaticMarkup(<ExcaliburStone view={stoneView([])} alt="x" />)).toContain('data-stone-state="whole"');
  });
});

describe("ExcaliburStone: one real stone (row 28, judge FAIL 2026-12-26)", () => {
  it("draws the one built stone photo, not the two old layers", () => {
    const html = renderToStaticMarkup(<ExcaliburStone view={stoneView([])} alt="x" />);
    expect(html).toContain('href="/excalibur/stone.webp"');
    expect(html).not.toContain("pyramid-stone.webp");
    expect(html).not.toContain("neon-stone.webp");
    expect(html).not.toContain("mix-blend-mode");
  });
  it("shows no dashed sketch: no dashed strokes, and the stone waits hidden until its photo has loaded", () => {
    const html = renderToStaticMarkup(<ExcaliburStone view={stoneView([row("A")] as never)} alt="x" />);
    expect(html).not.toContain("stroke-dasharray");
    expect(html).toContain('data-loaded="false"');
    expect(html).toContain("opacity:0");
  });
  it("draws the rendered lit-metal sword (judge FAIL #4: no flat vector sword), in the stone and drawn", () => {
    const html = renderToStaticMarkup(<ExcaliburStone view={stoneView([])} alt="x" />);
    expect(html).toContain('data-sword="in"');
    expect(html).toContain('href="/excalibur/sword.webp"');
    // the old flat sword was SVG gradients painted as a blade; it must not come back
    expect(html).not.toMatch(/fill="url\(#[^)]*-blade\)"/);
    expect(html).not.toContain("<polygon");
    const drawn = renderToStaticMarkup(<ExcaliburStone view={stoneView([])} alt="x" drawn />);
    expect(drawn).toContain('data-sword="out"');
    expect(drawn).toContain('href="/excalibur/sword.webp"');
    expect(drawn).toContain('data-stone-state="drawn"');
    expect(drawn).toContain('data-seam="open"');
  });
});

describe("ExcaliburStone: the built images (row 28, judge FAIL #4)", () => {
  const read = (p: string) => readFileSync(join(process.cwd(), "public/excalibur", p));
  const webpSize = (b: Buffer) => {
    // VP8X header: canvas width-1 and height-1 as 24-bit little-endian at bytes 24 and 27
    expect(b.toString("ascii", 0, 4)).toBe("RIFF");
    expect(b.toString("ascii", 12, 16)).toBe("VP8X");
    return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  };
  it("stone.webp and sword.webp exist with alpha, at the sizes the SVG draws them", () => {
    expect(webpSize(read("stone.webp"))).toEqual([960, 844]);
    expect(webpSize(read("sword.webp"))).toEqual([300, 1116]);
  });
});

describe("ExcaliburStoneSection", () => {
  it("carries the page's one H1 when asked, an H2 by default", () => {
    mockLang = "ru";
    mockState = { rows: [], status: "ready" };
    expect(renderToStaticMarkup(<ExcaliburStoneSection />)).toMatch(/<h2 id="excalibur-stone-title"/);
    const h1 = renderToStaticMarkup(<ExcaliburStoneSection titleAs="h1" />);
    expect(h1).toMatch(/<h1 id="excalibur-stone-title"[^>]*>Камень<\/h1>/);
  });
  it("shows four signals in plain Russian with the evidence verbatim, two cracks for A and B logged", () => {
    mockLang = "ru";
    mockState = { rows: [row("A", "Помогаю врачам вернуть голос"), row("B", "Маша: «это ты»")], status: "ready" };
    const html = renderToStaticMarkup(<ExcaliburStoneSection />);
    for (const name of ["Моё", "Узнали", "Нужно", "Обмен"]) expect(html).toContain(name);
    expect(html).toContain("Помогаю врачам вернуть голос");
    expect(html).toContain("В камне 2 трещины.");
    expect(html).toContain('data-signal="A" data-logged="true"');
    expect(html).toContain('data-signal="C" data-logged="false"');
    expect(html).toContain("Отметить");
  });
  it("keeps «Отметить» shut for a guest: only a signed-in player can mark a signal (judge FAIL #4)", () => {
    mockLang = "ru";
    mockState = { rows: [], status: "ready", signedIn: false };
    const guest = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(guest.match(/<button[^>]*disabled=""[^>]*>Отметить<\/button>/g)).toHaveLength(4);
    mockState = { rows: [], status: "ready", signedIn: true };
    const player = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(player.match(/<button[^>]*disabled=""[^>]*>Отметить<\/button>/g)).toBeNull();
  });
  it("carries the readiness button under the four signals", () => {
    mockLang = "ru";
    mockState = { rows: [], status: "ready" };
    const html = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(html).toContain('data-testid="readiness-stub"');
    expect(html.indexOf('data-signal="D"')).toBeLessThan(html.indexOf('data-testid="readiness-stub"'));
  });
  it("says the stone is open, and the sword still waits for the rite, once D is logged", () => {
    mockState = { rows: ["A", "B", "C", "D"].map((s) => row(s)), status: "ready" };
    const html = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(html).toContain("Камень раскрылся.");
  });
  it("offers a retry in plain words when the marks cannot be read", () => {
    mockState = { rows: [], status: "error" };
    const html = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(html).toContain("Не удалось открыть записи");
    expect(html).toContain("Ещё раз");
    expect(html).not.toContain("data-signal=");
  });
  it("does not let the player edit, and says so, until the first read is ready", () => {
    mockLang = "en";
    mockState = { rows: [], status: "loading" };
    const loading = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(loading).toContain("Opening your marks…");
    expect(loading).not.toContain("The stone is whole.");
    expect(loading).toContain('aria-busy="true"');
    const loadingButtons = loading.match(/<button[^>]*>/g) ?? [];
    expect(loadingButtons).toHaveLength(4);
    // the class list also holds "disabled:opacity-40", so match the attribute itself
    for (const b of loadingButtons) expect(b).toContain(' disabled=""');

    mockState = { rows: [], status: "ready", signedIn: true };
    const ready = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(ready).not.toContain("Opening your marks…");
    expect(ready).toContain("The stone is whole.");
    const readyButtons = ready.match(/<button[^>]*>/g) ?? [];
    expect(readyButtons).toHaveLength(4);
    for (const b of readyButtons) expect(b).not.toContain(' disabled=""');
  });
  it("keeps tap targets at 44px and uses no celebration words", () => {
    mockLang = "en";
    mockState = { rows: [], status: "ready" };
    const html = renderToStaticMarkup(<ExcaliburStoneSection />);
    expect(html).toContain("min-h-[44px]");
    expect(html).not.toMatch(/confetti|congrat|🎉|✨/i);
    expect(html).toContain("The stone is whole.");
  });
});
