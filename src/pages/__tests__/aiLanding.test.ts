/**
 * One /ai landing (roadmap row 9, slice 3; docs/specs/console/visual-design-v0.md §6b).
 * Production serves the static public/ai/index.html (Hark register). Sasha's Console text
 * (aiLanding.* keys, 2026-12-17) now lives in that file, verbatim; the React AiPage is retired.
 * The holomaps section belongs to #713 and must stay byte-identical.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";

const root = resolve(__dirname, "../../..");
const html = readFileSync(resolve(root, "public/ai/index.html"), "utf8");
const app = readFileSync(resolve(root, "src/App.tsx"), "utf8");

type Item = { t: string; b: string };
const L = en.aiLanding as unknown as Record<string, string | Item[]>;
const s = (k: string) => L[k] as string;
const items = (k: string) => L[k] as Item[];

// Visible text only, entities decoded, whitespace collapsed.
const text = html
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&#39;|&#x27;|&apos;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/\s+/g, " ");

const sectionIds = [...html.matchAll(/<section class="section" id="([^"]+)"/g)].map((m) => m[1]);

describe("/ai: one landing, one source", () => {
  it("carries Sasha's Console text verbatim, every string of the en keys that the page uses", () => {
    const strings = [
      s("p1"), s("p2"), s("p3"), s("presenting"), s("name"), s("tagline"),
      s("deadLabel"), s("deadTitle"), s("deadLead"), s("nowLabel"), s("now"),
      s("sidesLead"), s("loop"), s("honest"), s("helpLabel"), s("close"),
      ...items("dead").flatMap((i) => [i.t, i.b]),
      ...items("sides").flatMap((i) => [i.t, i.b]),
      ...items("help").flatMap((i) => [i.t, i.b]),
    ];
    expect(strings.length).toBeGreaterThan(25);
    for (const str of strings) expect(text, str).toContain(str);
  });

  it("keeps the static My AI text it already had", () => {
    for (const str of [
      "Your models already know the world. This one knows you.",
      "Three circles. My AI is where they meet.",
      "The site is the console.",
      "Launching January 2027",
      "Not an average answer. Yours.",
    ]) expect(text, str).toContain(str);
  });

  it("orders the sections: story, what it is, how it works, the maps, how to help, activate", () => {
    expect(sectionIds).toEqual([
      "intro", "matters", "circles", "why", "presenting", "console", "holomaps", "help", "activate",
    ]);
  });

  it("has one h1 and no new look: only the Hark sheets, no Moonlight classes", () => {
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain('href="/prisms/hark.css"');
    expect(html).not.toMatch(/class="[^"]*\bet-/);
  });

  it("leaves the holomaps section (#713) byte-identical", () => {
    const m = html.match(/<section class="section" id="holomaps"[\s\S]*?<\/section>/);
    expect(m).not.toBeNull();
    const hash = createHash("sha256").update(m![0]).digest("hex");
    expect(hash).toBe("a8612d012324230e374a8c9e8da7a700f959ee34b385619e7299851cdca4d5d2");
  });

  it("retires AiPage.tsx; /ai in the app bounces to the static file", () => {
    expect(existsSync(resolve(root, "src/pages/AiPage.tsx"))).toBe(false);
    expect(existsSync(resolve(root, "src/pages/AiPage.css"))).toBe(false);
    expect(app).not.toMatch(/AiPage/);
    expect(app).toMatch(/path="\/ai"\s+element=\{<ExternalRedirect to=\{aiLandingUrl\(\)\}\s*\/>\}/);
  });

  // Judge 2026-12-21, fix 3: /ru/ai and /es/ai must not pass off the English page as their own.
  it("/ru/ai and /es/ai land on the static page with ?lang, and the page says in that language that it is English for now", () => {
    expect(app).toMatch(/\/ai\/index\.html\?lang=/);
    const note = html.match(/<p class="lang-note" id="lang-note"[^>]*hidden[^>]*>/);
    expect(note).not.toBeNull();
    for (const [lang, needle] of [["ru", "только на английском"], ["es", "solo en inglés"]]) {
      expect(html, lang).toContain(needle);
    }
    // The note sits outside every section, so the section order and the holomaps hash stay as they were.
    expect(html.indexOf('id="lang-note"')).toBeLessThan(html.indexOf('<section class="hero">'));
  });

  it("keeps the aiLanding keys: /etalon reuses loop and honest, and the static page has no RU/ES yet", () => {
    for (const lang of ["en", "es", "ru"]) {
      const d = JSON.parse(readFileSync(resolve(root, `src/locales/${lang}/common.json`), "utf8"));
      expect(d.aiLanding.loop, lang).toBeTruthy();
      expect(d.aiLanding.honest, lang).toBeTruthy();
      expect(d.aiLanding.p1, lang).toBeTruthy();
    }
  });
});
