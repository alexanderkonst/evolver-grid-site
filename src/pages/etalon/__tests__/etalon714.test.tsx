// @vitest-environment jsdom
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";
import { ALL_MODULES, ETALON_FACETS } from "@/data/etalonFacets";
import { ADOPTED_CARDS, ETALON_WAVES } from "@/data/etalonWaves";
import { LEADERSHIP_CIRCLE_BOARD, forumBoards } from "@/data/forumBoards";
import { forumReplies, forumThreads } from "@/data/forumThreads";
import { createStaticForumSource } from "@/lib/forum/StaticForumSource";
import { ForumSourceProvider } from "@/lib/forum/useForumSource";
import type { ForumSource } from "@/lib/forum/ForumSource";
import EtalonPage, { WAYS_IN } from "@/pages/EtalonPage";
import EtalonFacetPage from "@/pages/etalon/EtalonFacetPage";
import EtalonLeadPage, { leadTarget } from "@/pages/etalon/EtalonLeadPage";
import { EtalonForumBoard, EtalonForumIndex, EtalonForumThread } from "@/pages/etalon/EtalonForumPages";

/**
 * Issue #714, Phase A: /etalon (ETALON title, six facets, three waves, ways in, Lead),
 * six facet pages, /etalon/lead and the read-only forum through ForumSource.
 */

// jsdom has no scrolling; EtalonShell scrolls to the anchor or the top on each page.
window.scrollTo = (() => {}) as typeof window.scrollTo;
Element.prototype.scrollIntoView = () => {};

const ROOT = process.cwd();
const APP = readFileSync(join(ROOT, "src/App.tsx"), "utf8");

async function makeI18n(lng: string) {
  const inst = i18next.createInstance();
  await inst.use(initReactI18next).init({
    lng,
    fallbackLng: "en",
    resources: { en: { common: en }, ru: { common: ru }, es: { common: es } },
    defaultNS: "common",
    ns: ["common"],
    interpolation: { escapeValue: false },
  });
  return inst;
}

function Where() {
  const { pathname } = useLocation();
  return <div data-testid="where">{pathname}</div>;
}

async function renderAt(path: string, lng = "en", source?: ForumSource) {
  const inst = await makeI18n(lng);
  const routes = (
    <Routes>
      <Route path="/etalon" element={<EtalonPage />} />
      <Route path="/etalon/lead" element={<EtalonLeadPage />} />
      <Route path="/etalon/forum" element={<EtalonForumIndex />} />
      <Route path="/etalon/forum/:board" element={<EtalonForumBoard />} />
      <Route path="/etalon/forum/:board/:thread" element={<EtalonForumThread />} />
      <Route path="/etalon/:facet" element={<EtalonFacetPage />} />
    </Routes>
  );
  return render(
    <HelmetProvider>
      <I18nextProvider i18n={inst}>
        <MemoryRouter initialEntries={[path]}>
          {source ? <ForumSourceProvider source={source}>{routes}</ForumSourceProvider> : routes}
          <Where />
        </MemoryRouter>
      </I18nextProvider>
    </HelmetProvider>,
  );
}

afterEach(cleanup);

describe("data", () => {
  it("six facets with the slugs from the issue, module ids unique", () => {
    expect(ETALON_FACETS.map((f) => f.slug)).toEqual([
      "theory-of-everything",
      "game",
      "meta-etalon",
      "console",
      "collective",
      "technologies",
    ]);
    const ids = ALL_MODULES.map((m) => m.module.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { module } of ALL_MODULES) {
      expect(module.what.trim(), module.id).not.toBe("");
      expect(module.how.trim(), module.id).not.toBe("");
    }
  });

  it("forumBoards keys == module ids; slugs unique; Leadership Circle is not a module", () => {
    const ids = ALL_MODULES.map((m) => m.module.id).sort();
    expect(Object.keys(forumBoards).sort()).toEqual(ids);
    const slugs = Object.values(forumBoards);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).not.toContain(LEADERSHIP_CIRCLE_BOARD);
  });

  it("every linked doc exists in the repo; every adopted id has a card whose file matches", () => {
    for (const { module } of ALL_MODULES) {
      for (const doc of module.docs) expect(existsSync(join(ROOT, doc.path)), doc.path).toBe(true);
      for (const id of module.adoptedIds) expect(ADOPTED_CARDS.some((c) => c.id === id), id).toBe(true);
    }
    for (const f of ETALON_FACETS) expect(existsSync(join(ROOT, f.sourcePath)), f.sourcePath).toBe(true);
    const cardFiles = readdirSync(join(ROOT, "docs/modules/adopted")).filter((f) => f.endsWith(".md") && f !== "README.md");
    expect(ADOPTED_CARDS.map((c) => `${c.id}.md`).sort()).toEqual(cardFiles.sort());
    for (const card of ADOPTED_CARDS) {
      const md = readFileSync(join(ROOT, card.path), "utf8");
      expect(md).toContain(`id: ${card.id}`);
      expect(md).toContain(`button: "${card.button}"`);
      expect(md).toContain(`author: ${card.author}`);
      expect(md).toContain(`status: "${card.status}"`);
    }
  });

  it("three waves with the status words of waves.md; wave 1 carries the five adopted cards", () => {
    expect(ETALON_WAVES.map((w) => [w.n, w.status])).toEqual([
      [1, "drafted"],
      [2, "listed"],
      [3, "listed"],
    ]);
    expect(ETALON_WAVES[0].authors.map((a) => a.adoptedId).sort()).toEqual(
      [
        "hypercerts",
        "micro-phenomenology-petitmengin-vermersch",
        "most-significant-change",
        "outcome-rating-scale-fit",
        "pine-gilmore-progression-of-economic-value",
      ].sort(),
    );
  });

  it("Phase A history is empty; no chat files exist", () => {
    expect(forumThreads).toEqual([]);
    expect(forumReplies).toEqual([]);
    expect(existsSync(join(ROOT, "src/data/rooms.ts"))).toBe(false);
    expect(existsSync(join(ROOT, "src/lib/chat/ChatSource.ts"))).toBe(false);
    expect(APP).not.toContain("/etalon/chat");
  });
});

describe("i18n", () => {
  const leaves = (o: unknown, prefix = ""): string[] =>
    typeof o === "object" && o !== null && !Array.isArray(o)
      ? Object.entries(o).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k))
      : [prefix];
  const get = (o: unknown, path: string) => path.split(".").reduce<unknown>((acc, k) => (acc as Record<string, unknown>)?.[k], o);
  const base = (k: string) => k.replace(/_(one|few|many|other)$/, "");

  it("every etalonPage key exists, non-empty, in en, ru and es", () => {
    const enKeys = leaves(en.etalonPage);
    for (const [name, loc] of [["ru", ru], ["es", es]] as const) {
      const locKeys = new Set(leaves(loc.etalonPage).map(base));
      for (const k of enKeys) expect(locKeys.has(base(k)), `${name}: etalonPage.${k}`).toBe(true);
      for (const k of leaves(loc.etalonPage)) {
        const v = get(loc.etalonPage, k);
        if (Array.isArray(v)) expect(v.length, `${name}: ${k}`).toBe((get(en.etalonPage, k) as unknown[]).length);
        else expect(String(v).trim(), `${name}: ${k}`).not.toBe("");
      }
    }
  });

  it("title is ETALON / ЭТАЛОН / ETALÓN and the empty board line is exact", () => {
    expect([en.etalonPage.title, ru.etalonPage.title, es.etalonPage.title]).toEqual(["ETALON", "ЭТАЛОН", "ETALÓN"]);
    expect(en.etalonPage.forum.empty).toBe("This board opens with its first members");
    expect(ru.etalonPage.forum.empty).toBe("Эта доска откроется с первыми участниками");
    expect(es.etalonPage.forum.empty).toBe("Este tablero se abre con sus primeros miembros");
  });
});

describe("StaticForumSource", () => {
  const thread = (id: string, boardSlug: string, createdAt: string) => ({
    id,
    boardSlug,
    title: `T ${id}`,
    author: "A",
    text: "x",
    createdAt,
    replyCount: 0,
    lastActivityAt: createdAt,
  });

  it("lists the Leadership Circle first, then one board per module, all empty", async () => {
    const src = createStaticForumSource();
    const boards = await src.listBoards();
    expect(boards[0].slug).toBe(LEADERSHIP_CIRCLE_BOARD);
    expect(boards).toHaveLength(ALL_MODULES.length + 1);
    expect(boards.every((b) => !b.open && b.lastActivityAt === null)).toBe(true);
    expect(await src.getBoard("nope")).toBeNull();
    expect(await src.getThread("nope")).toBeNull();
  });

  it("orders threads by newest activity (a fresh reply lifts an old thread); replies flat in time order", async () => {
    const src = createStaticForumSource(
      [thread("old", "messenger", "2026-12-01T00:00:00Z"), thread("new", "messenger", "2026-12-10T00:00:00Z")],
      [
        { id: "r2", threadId: "old", author: "B", text: "two", createdAt: "2026-12-15T00:00:00Z" },
        { id: "r1", threadId: "old", author: "C", text: "one", createdAt: "2026-12-12T00:00:00Z" },
      ],
    );
    const list = await src.listThreads("messenger");
    expect(list.map((t) => [t.id, t.replyCount])).toEqual([
      ["old", 2],
      ["new", 0],
    ]);
    const got = await src.getThread("old");
    expect(got?.replies.map((r) => r.id)).toEqual(["r1", "r2"]);
    const board = await src.getBoard("messenger");
    expect(board?.open).toBe(true);
    expect(board?.lastActivityAt).toBe("2026-12-15T00:00:00Z");
  });
});

describe("routes and pages", () => {
  it("App registers every route, keeps the aliases, and every Ways-in target exists", () => {
    for (const path of [
      "/etalon",
      "/etalon/lead",
      "/etalon/forum",
      "/etalon/forum/:board",
      "/etalon/forum/:board/:thread",
      "/etalon/:facet",
    ]) {
      expect(APP, path).toContain(`path="${path}"`);
    }
    expect(APP.indexOf('path="/etalon/lead"')).toBeLessThan(APP.indexOf('path="/etalon/:facet"'));
    expect(APP.indexOf('path="/etalon/forum"')).toBeLessThan(APP.indexOf('path="/etalon/:facet"'));
    expect(APP).toContain('<Route path="/metaetalon" element={<Navigate to="/etalon" replace />} />');
    expect(APP).toContain('<Route path="/meta-etalon" element={<Navigate to="/etalon" replace />} />');
    for (const to of Object.values(WAYS_IN)) expect(APP, to).toContain(`path="${to}"`);
  });

  it.each([
    ["en", "ETALON"],
    ["ru", "ЭТАЛОН"],
    ["es", "ETALÓN"],
  ])("/etalon in %s: title, six facet tiles, three waves, ways in, Lead", async (lng, title) => {
    await renderAt("/etalon", lng);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(title);
    expect(document.body.textContent).not.toMatch(/Meta-Meta|Infrastructure of the Golden Age/);
    for (const f of ETALON_FACETS) {
      expect(document.querySelector(`a[href="/etalon/${f.slug}"]`), f.slug).not.toBeNull();
    }
    expect(document.querySelectorAll(".et-wave")).toHaveLength(3);
    for (const to of Object.values(WAYS_IN)) expect(document.querySelector(`.et-ways a[href="${to}"]`), to).not.toBeNull();
    expect(document.querySelector('a[href="/etalon/lead"]')).not.toBeNull();
  });

  it("Adapt a module opens a picker that leads to that module's board", async () => {
    await renderAt("/etalon");
    fireEvent.click(screen.getByRole("button", { name: en.etalonPage.ways.adapt }));
    fireEvent.change(document.getElementById("et-adapt-module") as HTMLSelectElement, { target: { value: "messenger" } });
    expect(screen.getByRole("link", { name: en.etalonPage.ways.adaptGo }).getAttribute("href")).toBe("/etalon/forum/messenger");
  });

  it("each facet page renders its modules with a link to their board; unknown facet → /etalon", async () => {
    for (const f of ETALON_FACETS) {
      await renderAt(`/etalon/${f.slug}`);
      expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(f.name.en);
      for (const m of f.modules) {
        expect(document.getElementById(m.id), m.id).not.toBeNull();
        expect(document.querySelector(`a[href="/etalon/forum/${forumBoards[m.id]}"]`), m.id).not.toBeNull();
      }
      cleanup();
    }
    await renderAt("/etalon/nope");
    expect(screen.getByTestId("where").textContent).toBe("/etalon");
  });

  it("Lead: the checkbox switches between the Leadership Circle and the module's board", async () => {
    expect(leadTarget("", false)).toBeNull();
    expect(leadTarget("skill-tree", false)).toBe("/etalon/forum/skill-tree");
    expect(leadTarget("skill-tree", true)).toBe(`/etalon/forum/${LEADERSHIP_CIRCLE_BOARD}`);
    await renderAt("/etalon/lead");
    fireEvent.change(document.getElementById("et-lead-module") as HTMLSelectElement, { target: { value: "skill-tree" } });
    expect(screen.getByRole("link", { name: en.etalonPage.leadPage.goBoard }).getAttribute("href")).toBe("/etalon/forum/skill-tree");
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("link", { name: en.etalonPage.leadPage.goCircle }).getAttribute("href")).toBe(`/etalon/forum/${LEADERSHIP_CIRCLE_BOARD}`);
  });

  it("forum index lists the Leadership Circle and every board, read-only", async () => {
    await renderAt("/etalon/forum");
    await screen.findByText(en.etalonPage.forum.leadership);
    expect(screen.getByText(en.etalonPage.forum.readOnly)).toBeTruthy();
    for (const slug of Object.values(forumBoards)) {
      expect(document.querySelector(`a[href="/etalon/forum/${slug}"]`), slug).not.toBeNull();
    }
  });

  it.each([
    ["en", en.etalonPage.forum.empty, "Opens soon"],
    ["ru", ru.etalonPage.forum.empty, "Скоро откроется"],
    ["es", es.etalonPage.forum.empty, "Abre pronto"],
  ])("empty board in %s shows the opening line, the norm and a disabled composer («Opens soon»)", async (lng, line, soon) => {
    await renderAt("/etalon/forum/messenger", lng);
    expect(await screen.findByText(line)).toBeTruthy();
    expect(document.querySelectorAll(".et-norm li")).toHaveLength(7);
    // Phase B: the composer renders, wired to capabilities(); the static source is read-only.
    const submit = screen.getByRole("button", { name: soon }) as HTMLButtonElement;
    expect(submit.disabled).toBe(true);
    expect((document.querySelector(".et-composer fieldset") as HTMLFieldSetElement).disabled).toBe(true);
  });

  it("unknown board → /etalon/forum; unknown thread → its board", async () => {
    await renderAt("/etalon/forum/nope");
    await screen.findByText(en.etalonPage.forum.leadership);
    expect(screen.getByTestId("where").textContent).toBe("/etalon/forum");
    cleanup();
    await renderAt("/etalon/forum/messenger/nope");
    await screen.findByText(en.etalonPage.forum.empty);
    expect(screen.getByTestId("where").textContent).toBe("/etalon/forum/messenger");
  });

  it("a thread renders its first post and flat replies, each with a permalink", async () => {
    const src = createStaticForumSource(
      [{ id: "t1", boardSlug: "messenger", title: "First thread", author: "Ann", text: "Hello", createdAt: "2026-12-10T00:00:00Z", replyCount: 0, lastActivityAt: "2026-12-10T00:00:00Z" }],
      [{ id: "r1", threadId: "t1", author: "Bo", text: "Hi back", createdAt: "2026-12-11T00:00:00Z" }],
    );
    await renderAt("/etalon/forum/messenger", "en", src);
    expect(await screen.findByText("First thread")).toBeTruthy();
    expect(screen.getByText(/1 reply/)).toBeTruthy();
    cleanup();
    await renderAt("/etalon/forum/messenger/t1", "en", src);
    expect(await screen.findByText("Hi back")).toBeTruthy();
    expect(document.querySelector('a[href="#p-t1"]')).not.toBeNull();
    expect(document.querySelector('a[href="#p-r1"]')).not.toBeNull();
  });
});
