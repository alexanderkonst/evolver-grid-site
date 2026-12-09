import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { createInstance } from "i18next";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: vi.fn(async () => ({ data: { session: null } })),
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
    },
    functions: { invoke: vi.fn() },
  },
}));

import CourseSalesPage from "@/components/CourseSalesPage";
import CoursePage from "@/pages/CoursePage";
import { COURSE_SALES, courseLandingPath, courseSalesPath, getCourseSales } from "@/data/courseSales";
import { NATURE, NATURE_COURSE_MODULES, NATURE_COURSE_PATH } from "@/data/courses/nature";
import { getRegistryModule } from "@/data/modules";
import { flattenEpisodes, getPublishedModules, isEpisodeReady } from "@/lib/coursePlayer";
import { fillAskPrompt } from "@/lib/courseAskAi";
import { getPageTitle } from "@/lib/pageTitles";
import { pathUsesLayoutShell } from "@/lib/shellRoutes";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

/** Nature mini-training v1.0 (issue #551): the course data, the player page, the landing and the routes. */

const source = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");

const i18n = createInstance();
void i18n.use(initReactI18next).init({ resources: { en: { translation: en } }, lng: "en", fallbackLng: "en", interpolation: { escapeValue: false } });

const render = (node: React.ReactNode, path: string) =>
  renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <HelmetProvider>
        <MemoryRouter initialEntries={[path]}>{node}</MemoryRouter>
      </HelmetProvider>
    </I18nextProvider>,
  );

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

const anchors = (html: string) =>
  [...html.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({
    href: m[1],
    text: m[2].replace(/<[^>]+>/g, "").trim(),
  }));

const lookup = (tree: unknown, key: string): unknown =>
  key.split(".").reduce<unknown>((node, k) => (node as Record<string, unknown> | undefined)?.[k], tree);

/** Final set of 12 ids for the unlisted Nature v1.0 playlist (Sasha, 2026-11-28). M01 M03 M04 W01 are the shorter versions. */
const VIDEO_IDS: Record<string, string> = {
  N01: "RicCzZRxxdY",
  Y01: "8IlTh1PDwCg",
  Y02: "d3sPfT2ZzYA",
  M01: "SeHdxBilEAw",
  M02: "i1CptJI9kFU",
  M03: "Ogboj-Wv2oE",
  M04: "I2z6hYYOa3Y",
  W01: "FcPJXzTuIZ0",
  W02: "zjdS0UFPSm8",
  D01: "OJpPZ3VD38M",
  D02: "mMLGPNZhlPE",
  O01: "rwAXisJNvQ4",
};

const EXPECTED: [string, string, string][] = [
  ["intro", "N01", "Nothing Is Wrong With You"],
  ["year", "Y01", "Your Year Starts on Your Birthday"],
  ["year", "Y02", "Two Years Turn at Once"],
  ["moon", "M01", "The Moon Has Four Seasons"],
  ["moon", "M02", "The Seed Half"],
  ["moon", "M03", "The Harvest Half"],
  ["moon", "M04", "The Cycle Starts After You Celebrate"],
  ["week", "W01", "Seven Lights Named Your Week"],
  ["week", "W02", "Don't Run the Week in One Mode"],
  ["day", "D01", "One Turn of the Earth"],
  ["day", "D02", "Waves Inside the Day"],
  ["outro", "O01", "Read Your Now"],
];

describe("Nature course data", () => {
  const episodes = flattenEpisodes(NATURE_COURSE_MODULES);

  it("is Nature, v1.1, Fundamental / General, with the changelog", () => {
    expect(NATURE.slug).toBe("nature");
    expect(NATURE.title).toBe("Nature");
    expect(NATURE.version).toBe("1.1");
    expect(NATURE.level).toBe("Fundamental");
    expect(NATURE.category).toBe("General");
    expect(NATURE.changelog.map((c) => c.version)).toEqual(["1.0", "1.1"]);
    expect(NATURE.changelog[0].summary).toBe("First public version");
    expect(NATURE.updatedAt).toBe(NATURE.changelog[1].date);
    expect(en.courseNature.tagline).toBe("Aligns You With Natural Rhythms");
    expect(NATURE.taglineKey).toBe("courseNature.tagline");
  });

  it("holds the 12 episodes of section 4, in order, in six modules", () => {
    expect(NATURE_COURSE_MODULES.map((m) => m.id)).toEqual(["intro", "year", "moon", "week", "day", "outro"]);
    const flat = NATURE_COURSE_MODULES.flatMap((m) => m.episodes.map((e) => [m.id, e.code, e.title]));
    expect(flat).toEqual(EXPECTED);
    expect(new Set(episodes.map((e) => e.code)).size).toBe(12);
  });

  it("has a promise line in English, Russian and Spanish for every episode", () => {
    for (const e of episodes) {
      expect(e.promiseKey, e.code).toBe(`courseNature.promise.${e.code}`);
      for (const [lng, tree] of [["en", en], ["ru", ru], ["es", es]] as const) {
        const line = lookup(tree, e.promiseKey!);
        expect(typeof line, `${lng} ${e.code}`).toBe("string");
        expect((line as string).length, `${lng} ${e.code}`).toBeGreaterThan(0);
      }
    }
  });

  it("has a published whole-course infographic (N00, issue #613)", () => {
    expect(NATURE.infographic).toBe("/infographics/courses/nature/N00.png");
    expect(existsSync(resolve(process.cwd(), "public", (NATURE.infographic as string).slice(1))), "N00 png is under public/").toBe(true);
  });

  it("has all 12 final video ids (unique), and one published infographic per episode", () => {
    for (const e of episodes) {
      expect(e.youtubeId, e.code).toBe(VIDEO_IDS[e.code]);
      expect(isEpisodeReady(e), e.code).toBe(true);
      expect(e.infographic, e.code).toBe(`/infographics/courses/nature/${e.code}.png`);
      expect(existsSync(resolve(process.cwd(), "public", (e.infographic as string).slice(1))), `${e.code} png is under public/`).toBe(true);
    }
    expect(Object.keys(VIDEO_IDS)).toHaveLength(12);
    expect(new Set(episodes.map((e) => e.youtubeId)).size).toBe(12);
    // An empty id is listed, unlike a TBD id.
    expect(flattenEpisodes(getPublishedModules(NATURE_COURSE_MODULES))).toHaveLength(12);
  });

  it("ends at Equilibrium", () => {
    expect(NATURE.outro?.to).toBe("/build/equilibrium");
  });

  it("gives every episode 2-3 short points and one practice (issue #598), in the terms of v0.4", () => {
    const banned = /out-of-sync|asleep|aware|attuned|visible lights|\bmonth\b/i;
    for (const e of episodes) {
      expect(e.points?.length, e.code).toBeGreaterThanOrEqual(2);
      expect(e.points?.length, e.code).toBeLessThanOrEqual(3);
      for (const point of e.points ?? []) {
        expect(point.split(/\s+/).length, `${e.code}: ${point}`).toBeLessThanOrEqual(14);
        expect(point, e.code).not.toMatch(banned);
      }
      expect(e.practice, e.code).toBeTruthy();
      expect((e.practice ?? "").split(/\s+/).length, e.code).toBeLessThanOrEqual(25);
      expect(e.practice, e.code).not.toMatch(banned);
      expect(["1 min", "2 min", "5 min"], e.code).toContain(e.practiceDuration);
    }
  });

  it("mirrors each episode's points and practice into section 6 of the content doc", () => {
    const doc = readFileSync(resolve(process.cwd(), "docs/08-content/nature_mini_training.md"), "utf8");
    for (const e of episodes) {
      expect(doc, e.code).toContain(`**Points:** ${(e.points ?? []).join(" · ")}\n`);
      expect(doc, e.code).toContain(`**Practice:** ${e.practice} (${e.practiceDuration})\n`);
    }
    expect(doc).toContain("- 1.1 (2026-11-28)");
  });

  it("has the orientation lead line in en, es and ru", () => {
    expect(NATURE.leadKey).toBe("courseNature.lead");
    expect(en.courseNature.lead).toContain("Start with N01.");
    expect(es.courseNature.lead).toContain("Empieza por N01.");
    expect(ru.courseNature.lead).toContain("Начни с N01.");
  });
});

describe("Nature course page", () => {
  const episodes = flattenEpisodes(NATURE_COURSE_MODULES);

  it("lives at the public GROW route inside the shell", () => {
    expect(NATURE_COURSE_PATH).toBe("/grow/nature");
    expect(pathUsesLayoutShell(NATURE_COURSE_PATH)).toBe(true);
    expect(getPageTitle(NATURE_COURSE_PATH)).toBe("Nature");
  });

  it.each(EXPECTED)("%s · %s renders its title, infographic and video, and nothing else (issue #688)", (_module, code, title) => {
    const html = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=${code}`);
    expect(html).toContain(escapeHtml(title));
    const id = VIDEO_IDS[code];
    // Every episode embeds its video, and there is no empty state.
    expect(html).toContain(`https://www.youtube-nocookie.com/embed/${id}`);
    expect(html).not.toContain("video-coming-soon");
    // Title, then the infographic button, then the video (Sasha, 2026-12-09).
    expect(html).toContain('data-testid="infographic-card"');
    expect(html.indexOf('data-testid="infographic-card"')).toBeLessThan(html.indexOf("youtube-nocookie.com"));
    // No promise line, no Ask AI card.
    expect(html).not.toContain(escapeHtml(lookup(en, `courseNature.promise.${code}`) as string));
    expect(html).not.toContain("ask-ai-");
  });

  it("shows a calm «Video coming soon» state, no embed, when an id is blank", () => {
    const [first, ...rest] = NATURE_COURSE_MODULES;
    const blank = {
      ...NATURE,
      // An episode with no video AND points is a text-only episode (no placeholder), so blank the points too.
      modules: [{ ...first, episodes: [{ ...first.episodes[0], youtubeId: "", points: undefined }] }, ...rest],
    };
    const html = render(<CoursePage course={blank} />, `${NATURE_COURSE_PATH}?ep=N01`);
    expect(html).toContain('data-testid="video-coming-soon"');
    expect(html).toContain("Video coming soon");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("youtube-nocookie.com/embed");
    expect(html).not.toContain("ask-ai-");
  });

  it("shows no text blocks: no lead line, points, practice, See / Understand / Do headings or Ask AI card (issue #688)", () => {
    expect(NATURE.videosOnly).toBe(true);
    for (const e of episodes) {
      const html = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=${e.code}`);
      for (const point of e.points ?? []) expect(html, e.code).not.toContain(escapeHtml(point));
      expect(html, e.code).not.toContain(escapeHtml(e.practice as string));
      expect(html, e.code).not.toContain('data-testid="episode-text"');
      expect(html, e.code).not.toContain('data-testid="episode-practice"');
      for (const step of ["step-see", "step-understand", "step-do"]) expect(html, e.code).not.toContain(`data-testid="${step}"`);
      expect(html, e.code).not.toMatch(/\b[123]\. (See|Understand|Do)\b/);
      expect(html, e.code).not.toContain("ask-ai-");
      expect(html, e.code).not.toContain(escapeHtml(en.courseNature.lead));
      expect(html, e.code).not.toContain("<ul class=\"space-y-3 list-disc");
    }
  });

  it("keeps the header to the course name and one short subtitle", () => {
    const html = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=N01`);
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    expect(header).toContain("Nature");
    // The whole-course card carries the tagline once; no second tagline line, no eyebrow, no version line.
    expect(header.split(escapeHtml(en.courseNature.tagline)).length - 1).toBe(1);
    expect(header).toContain('data-testid="course-infographic-card"');
    expect(header).not.toContain("Free mini-training");
    expect(header).not.toContain("Fundamental");
    expect(header).not.toContain("<p class=\"text-base sm:text-lg italic");
    // The navigation to the landing stays.
    expect(anchors(header)).toContainEqual({ href: "/academy/nature", text: "About this mini-training" });
  });

  it("keeps the player box sized by padding, not CSS aspect-ratio, so it shows on older iPads (issue #688)", () => {
    for (const e of episodes) {
      const html = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=${e.code}`);
      expect(html, e.code).toContain("padding-top:56.25%");
      expect(html, e.code).not.toMatch(/aspect-ratio/i);
    }
    // The shared player, so every course keeps the same box.
    expect(source("../../pages/CoursePage.tsx")).not.toContain("aspectRatio");
  });

  it("leaves the full page (promise, points, practice, headings) to the courses that are not videos-only", () => {
    const full = { ...NATURE, videosOnly: false };
    const html = render(<CoursePage course={full} />, `${NATURE_COURSE_PATH}?ep=Y01`);
    expect(html).toContain('data-testid="step-see"');
    expect(html).toContain('data-testid="step-understand"');
    expect(html).toContain('data-testid="step-do"');
    expect(html).toContain('data-testid="ask-ai-Y01"');
    expect(html).toContain('data-testid="episode-practice"');
    expect(html).toContain(escapeHtml(lookup(en, "courseNature.promise.Y01") as string));
  });

  it("the Ask AI card (shown on full course pages) has no Send button; Copy is the primary button with its hint", () => {
    // Nature itself is videos-only (issue #688), so the card is checked on the full page of the same data.
    const html = render(<CoursePage course={{ ...NATURE, videosOnly: false }} />, `${NATURE_COURSE_PATH}?ep=N01`);
    const card = html.slice(html.indexOf('data-testid="ask-ai-N01"'));
    expect(card).not.toMatch(/>\s*(<svg[^>]*>.*?<\/svg>)?\s*Send</);
    expect(html).not.toContain("isn&#x27;t ready yet");
    expect(html).toContain("Copy, then paste into any AI.");
    expect(card).toMatch(/<button[^>]*bg-primary[^>]*>(?:(?!<\/button>).)*Copy/s);
  });

  it("fills the Ask AI prompt on the full page (a guest gets the «ask me» wording)", () => {
    const html = render(<CoursePage course={{ ...NATURE, videosOnly: false }} />, `${NATURE_COURSE_PATH}?ep=Y01`);
    expect(html).toContain("My birthday is (ask me). Today is ");
    expect(html).not.toMatch(/\{birthday\}|\{today\}/);
  });

  it("names the month module Moon", () => {
    const html = render(<CoursePage course={NATURE} />, NATURE_COURSE_PATH);
    expect(html).toContain("Moon");
    expect(NATURE_COURSE_MODULES.some((m) => m.title === "Month")).toBe(false);
  });

  it("keeps the Ask AI prompts in the data (not rendered on the page), still without baked-in dates", () => {
    const html = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=Y01`);
    expect(html).not.toContain("My birthday is");
    expect(episodes.every((e) => Boolean(e.askPrompt))).toBe(true);
  });

  it("lists all 12 episodes in the contents", () => {
    const html = render(<CoursePage course={NATURE} />, NATURE_COURSE_PATH);
    for (const [, code, title] of EXPECTED) {
      expect(html).toContain(`>${code}<`);
      expect(html).toContain(escapeHtml(title));
    }
    expect(html).toContain("Episode 1 of 12");
  });

  it("shows the video when an id is set, and no empty state", () => {
    const [first, ...rest] = NATURE_COURSE_MODULES;
    const withId = {
      ...NATURE,
      modules: [{ ...first, episodes: [{ ...first.episodes[0], youtubeId: "abc123" }] }, ...rest],
    };
    const html = render(<CoursePage course={withId} />, `${NATURE_COURSE_PATH}?ep=N01`);
    expect(html).toContain("https://www.youtube-nocookie.com/embed/abc123");
    expect(html).not.toContain("video-coming-soon");
  });

  it("the last episode links a guest to the public Equilibrium page, never to Zone of Genius", () => {
    // Static markup is the guest view (the session has not resolved). /build/equilibrium is behind sign-in
    // and MeGate sends a guest from there to the Zone of Genius funnel (issue #597).
    const html = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=O01`);
    const hrefs = anchors(html).map((a) => a.href);
    expect(NATURE.outro?.guestTo).toBe("/equilibrium");
    expect(anchors(html)).toContainEqual({ href: "/equilibrium", text: "Open Equilibrium" });
    expect(hrefs).not.toContain("/build/equilibrium");
    expect(hrefs).not.toContain("/zone-of-genius/entry");
    // The door shows once (the outro card), not again in the right rail.
    expect(anchors(html).filter((a) => a.text === "Open Equilibrium")).toHaveLength(1);
    // A middle episode shows no door yet, and no unlabelled copy of it in the rail.
    const early = render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=M01`);
    expect(early).not.toContain("Let the watch read it for you");
    expect(anchors(early).filter((a) => a.text === "Open Equilibrium")).toHaveLength(0);
    expect(html).toContain("Let the watch read it for you");
  });

  it("has no run-together text in the markup a screen reader or copy-paste reads", () => {
    // textContent-style: tags removed with nothing put in their place, as the DOM concatenates text nodes.
    const text = (html: string) => html.replace(/<[^>]+>/g, "");
    const page = text(render(<CoursePage course={NATURE} />, `${NATURE_COURSE_PATH}?ep=Y01`));
    expect(page).not.toContain("FundamentalGeneral");
    expect(page).toContain("Course contents 0 of 12 watched");
    expect(page).toContain("Y01 · Episode 2 of 12");
    expect(page).not.toMatch(/N01Nothing/);
    expect(page).toMatch(/N01 Nothing Is Wrong With You/);
  });

  it("builds the Ask AI date from the visitor's clock, nothing is baked into the data", () => {
    const prompts = NATURE_COURSE_MODULES.flatMap((m) => m.episodes.map((e) => e.askPrompt ?? ""));
    for (const prompt of prompts) {
      expect(prompt).not.toMatch(/\b20\d\d\b/);
      expect(prompt).not.toMatch(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/);
      expect(prompt).not.toMatch(/it's (morning|afternoon|evening|night)/i);
    }
    const o01 = NATURE_COURSE_MODULES.flatMap((m) => m.episodes).find((e) => e.code === "O01")!.askPrompt!;
    expect(fillAskPrompt(o01, {}, new Date(2027, 2, 4, 8, 0))).toContain("today is 4 March 2027, and it's morning");
    expect(fillAskPrompt(o01, {}, new Date(2026, 11, 31, 20, 0))).toContain("today is 31 December 2026, and it's evening");
  });
});

describe("Nature landing and registry", () => {
  const sales = getCourseSales("nature")!;
  const html = render(<CourseSalesPage course={sales} />, courseSalesPath("nature"));

  it("has a landing at /academy/nature that starts the mini-training at /grow/nature", () => {
    expect(sales).toBeDefined();
    expect(courseLandingPath("nature")).toBe("/academy/nature");
    expect(sales.cta).toEqual({ kind: "start", label: "Start the mini-training", to: "/grow/nature" });
    expect(anchors(html)).toContainEqual({ href: "/grow/nature", text: "Start the mini-training" });
    expect(sales.versioning?.version).toBe(NATURE.version);
  });

  it("lists every module and episode from the course data", () => {
    for (const m of NATURE_COURSE_MODULES) {
      expect(html).toContain(escapeHtml(m.title));
      for (const e of m.episodes) expect(html).toContain(escapeHtml(e.title));
    }
  });

  it("sits after Consciousness Meets Science in the landing order and is related from the others", () => {
    const slugs = COURSE_SALES.map((c) => c.slug);
    expect(slugs.indexOf("nature")).toBe(slugs.indexOf("consciousness-meets-science") + 1);
    const cms = render(<CourseSalesPage course={getCourseSales("consciousness-meets-science")!} />, "/academy/consciousness-meets-science");
    expect(anchors(cms).map((a) => a.href)).toContain("/academy/nature");
  });

  it("is in the module registry as a free Academy course", () => {
    const m = getRegistryModule("nature");
    expect(m?.title).toBe("Nature");
    expect(m?.price).toBe("Free");
    expect(m?.startRoute).toBe("/grow/nature");
    expect(m?.place).toBe("academy");
  });
});

describe("Nature routes and the Grow row", () => {
  it("routes /grow/nature and puts the row right after Consciousness Meets Science", () => {
    expect(source("../../App.tsx")).toContain('<Route path="/grow/nature" element={<Nature />} />');
    const panel = source("../game/SectionsPanel.tsx");
    expect(panel.indexOf("consciousnessMeetsScienceRow,\n        natureRow,")).toBeGreaterThan(-1);
    const shell = source("../game/GameShell.tsx");
    expect(shell.indexOf("consciousness-meets-science")).toBeLessThan(shell.indexOf('id: "nature"'));
    const rooms = source("../../data/placeRooms.ts");
    expect(rooms.indexOf('id: "consciousness-meets-science"')).toBeLessThan(rooms.indexOf('id: "nature"'));
  });

  it("the shell nav label exists in every locale", () => {
    for (const tree of [en, ru, es]) {
      expect(typeof lookup(tree, "gameShell.nav.transformation.modules.nature")).toBe("string");
    }
  });
});
