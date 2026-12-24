// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import en from "@/locales/en/common.json";
import { LEADERSHIP_CIRCLE_BOARD } from "@/data/forumBoards";
import { ForumError, type ForumSource } from "@/lib/forum/ForumSource";
import { VOTER_STORAGE_KEY, createHttpForumSource } from "@/lib/forum/HttpForumSource";
import { createStaticForumSource, staticForumSource } from "@/lib/forum/StaticForumSource";
import { ForumSourceProvider } from "@/lib/forum/useForumSource";
import EtalonLeadPage from "@/pages/etalon/EtalonLeadPage";
import { EtalonForumBoard, EtalonForumIndex, EtalonForumThread } from "@/pages/etalon/EtalonForumPages";
import { handleForum } from "../../../../workers/forum/src/forum";
import { memoryForumStore } from "../../../../workers/forum/src/store";
import { issueToken } from "../../../../workers/forum/src/token";

/**
 * Issue #714, Phase B: the UI on a live source. The live source here is the real
 * HttpForumSource talking to the real Worker handler over an in-memory store, so this checks
 * the whole path: page → ForumSource → HTTP → Worker → store.
 */

window.scrollTo = (() => {}) as typeof window.scrollTo;
Element.prototype.scrollIntoView = () => {};

const SIGN = "phase-b-signing-key-0123456789abcdef0123";
const BASE = "https://forum.test";

function memStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
}

function liveSource(opts: { now?: () => number } = {}) {
  const store = memoryForumStore();
  const storage = memStorage();
  const calls: { url: string; init?: RequestInit }[] = [];
  const fetchFn = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init });
    const req = new Request(String(input), init);
    return handleForum(req, { store, signingKey: SIGN, adminKey: "admin", now: opts.now });
  }) as typeof fetch;
  const source = createHttpForumSource(BASE, staticForumSource, { fetch: fetchFn, storage });
  return { source, store, storage, calls };
}

async function makeI18n() {
  const inst = i18next.createInstance();
  await inst.use(initReactI18next).init({
    lng: "en",
    resources: { en: { common: en } },
    defaultNS: "common",
    ns: ["common"],
    interpolation: { escapeValue: false },
  });
  return inst;
}

function Where() {
  const { pathname, search } = useLocation();
  return <div data-testid="where">{pathname + search}</div>;
}

async function renderAt(path: string, source: ForumSource) {
  const inst = await makeI18n();
  return render(
    <HelmetProvider>
      <I18nextProvider i18n={inst}>
        <MemoryRouter initialEntries={[path]}>
          <ForumSourceProvider source={source}>
            <Routes>
              <Route path="/etalon/lead" element={<EtalonLeadPage />} />
              <Route path="/etalon/forum" element={<EtalonForumIndex />} />
              <Route path="/etalon/forum/:board" element={<EtalonForumBoard />} />
              <Route path="/etalon/forum/:board/:thread" element={<EtalonForumThread />} />
            </Routes>
          </ForumSourceProvider>
          <Where />
        </MemoryRouter>
      </I18nextProvider>
    </HelmetProvider>,
  );
}

const f = en.etalonPage.forum;

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("HttpForumSource", () => {
  it("is read-only until the API answers, then can post and vote", async () => {
    const { source } = liveSource();
    expect(source.capabilities()).toEqual({ canPost: false, canVote: false });
    await source.listBoards();
    expect(source.capabilities()).toEqual({ canPost: true, canVote: true });
  });

  it("falls back to the static data, read-only, when the API cannot be reached", async () => {
    const down = (async () => {
      throw new TypeError("offline");
    }) as typeof fetch;
    const src = createHttpForumSource(BASE, staticForumSource, { fetch: down, storage: memStorage() });
    const boards = await src.listBoards();
    expect(boards).toEqual(await staticForumSource.listBoards());
    expect(await src.listThreads("messenger")).toEqual([]);
    expect(src.capabilities()).toEqual({ canPost: false, canVote: false });
    await expect(src.vote({ itemId: "t000000000000", value: 1 })).rejects.toMatchObject({ code: "network" });
  });

  it("keeps the voter token from the first write and sends it after; boards gain counts", async () => {
    const { source, storage, calls } = liveSource();
    await source.listBoards();
    const th = await source.createThread({ board: "messenger", title: "Hi", text: "Body", name: "Ana" });
    const token = storage.getItem(VOTER_STORAGE_KEY);
    expect(token).toMatch(/^[0-9a-f]{32}\./);
    await source.reply({ threadId: th.id, text: "Again", name: "Ana" });
    const last = calls[calls.length - 1].init?.headers as Record<string, string>;
    expect(last["X-Forum-Voter"]).toBe(token);
    const board = await source.getBoard("messenger");
    expect(board).toMatchObject({ open: true, name: "Messenger" });
    expect(board?.lastActivityAt).toBeTruthy();
  });

  it("turns API errors into ForumError codes", async () => {
    const { source } = liveSource();
    const th = await source.createThread({ board: "messenger", title: "Mine", text: "b", name: "A" });
    await expect(source.vote({ itemId: th.id, value: 1 })).rejects.toBeInstanceOf(ForumError);
    await expect(source.vote({ itemId: th.id, value: 1 })).rejects.toMatchObject({ code: "own-item" });
    await expect(
      source.createThread({ board: LEADERSHIP_CIRCLE_BOARD, title: "t", text: "b", name: "A" }),
    ).rejects.toMatchObject({ code: "circle" });
  });
});

describe("forum pages on a live source", () => {
  it("board: composer and ▲/▼ are enabled; posting a thread opens it", async () => {
    const { source } = liveSource();
    await renderAt("/etalon/forum/messenger", source);
    expect(await screen.findByText(f.empty)).toBeTruthy();
    await waitFor(() => expect((screen.getByRole("button", { name: f.composer.post }) as HTMLButtonElement).disabled).toBe(false));
    expect(screen.getByText(f.voteRule)).toBeTruthy();
    expect(screen.queryByText(f.readOnly)).toBeNull();
    fireEvent.change(screen.getByLabelText(f.composer.name), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText(f.composer.title), { target: { value: "A better messenger" } });
    fireEvent.change(screen.getByLabelText(f.composer.text), { target: { value: "Here is how." } });
    fireEvent.click(screen.getByRole("button", { name: f.composer.post }));
    await waitFor(() => expect(screen.getByTestId("where").textContent).toMatch(/^\/etalon\/forum\/messenger\/t[0-9a-f]{12}$/));
    await waitFor(() => expect(document.querySelector(".et-post-text")?.textContent).toBe("Here is how."));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("A better messenger");
  });

  it("thread: another visitor votes ▲ and the score moves; a reply appears", async () => {
    const store = memoryForumStore();
    const onStore = (storage?: ReturnType<typeof memStorage>) =>
      createHttpForumSource(BASE, staticForumSource, {
        fetch: (async (i: RequestInfo | URL, init?: RequestInit) =>
          handleForum(new Request(String(i), init), { store, signingKey: SIGN, adminKey: "admin" })) as typeof fetch,
        storage,
      });
    const th = await onStore(memStorage()).createThread({ board: "messenger", title: "Votes", text: "Vote me", name: "Ann" });
    // The viewer's token is a day old, so their vote counts at once.
    window.localStorage.setItem(VOTER_STORAGE_KEY, (await issueToken(SIGN, Date.now() - 25 * 3_600_000)).token);
    const viewer = onStore();

    await renderAt(`/etalon/forum/messenger/${th.id}`, viewer);
    expect(await screen.findByText("Vote me")).toBeTruthy();
    const up = await waitFor(() => {
      const b = screen.getAllByRole("button", { name: f.up })[0] as HTMLButtonElement;
      expect(b.disabled).toBe(false);
      return b;
    });
    fireEvent.click(up);
    await waitFor(() => expect(up.getAttribute("aria-pressed")).toBe("true"));
    expect(screen.getByLabelText("Score 1")).toBeTruthy();

    fireEvent.change(screen.getByLabelText(f.composer.name), { target: { value: "Bo" } });
    fireEvent.change(screen.getByLabelText(f.composer.text), { target: { value: "Agreed." } });
    fireEvent.click(screen.getByRole("button", { name: f.composer.post }));
    await waitFor(() => expect([...document.querySelectorAll(".et-post-text")].map((n) => n.textContent)).toEqual(["Vote me", "Agreed."]));
  });

  it("Best / New toggle asks the source for that order and keeps it in the link", async () => {
    const { source } = liveSource();
    const spy = vi.spyOn(source, "listThreads");
    await renderAt("/etalon/forum/messenger", source);
    await screen.findByText(f.empty);
    expect(spy).toHaveBeenLastCalledWith("messenger", "best");
    expect(screen.getByRole("button", { name: f.best }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: f.new }));
    await waitFor(() => expect(spy).toHaveBeenLastCalledWith("messenger", "newest"));
    expect(screen.getByTestId("where").textContent).toBe("/etalon/forum/messenger?order=new");
  });

  it("Leadership Circle: posting before the Lead choice shows how to open it", async () => {
    const { source } = liveSource();
    await renderAt(`/etalon/forum/${LEADERSHIP_CIRCLE_BOARD}`, source);
    await screen.findByText(f.empty);
    await waitFor(() => expect((screen.getByRole("button", { name: f.composer.post }) as HTMLButtonElement).disabled).toBe(false));
    fireEvent.change(screen.getByLabelText(f.composer.name), { target: { value: "A" } });
    fireEvent.change(screen.getByLabelText(f.composer.title), { target: { value: "t" } });
    fireEvent.change(screen.getByLabelText(f.composer.text), { target: { value: "b" } });
    fireEvent.click(screen.getByRole("button", { name: f.composer.post }));
    expect(await screen.findByText(f.errors.circle)).toBeTruthy();
  });

  it("static source: ▲/▼ show disabled with «Opens soon»", async () => {
    const src = createStaticForumSource(
      [{ id: "t1", boardSlug: "messenger", title: "Old", author: "Ann", text: "x", createdAt: "2026-12-10T00:00:00Z", replyCount: 0, lastActivityAt: "2026-12-10T00:00:00Z" }],
      [],
    );
    await renderAt("/etalon/forum/messenger", src);
    await screen.findByText("Old");
    const up = screen.getByRole("button", { name: f.up }) as HTMLButtonElement;
    expect(up.disabled).toBe(true);
    expect(up.title).toBe(f.opensSoon);
    expect(screen.getByText(f.readOnly)).toBeTruthy();
  });
});

describe("/etalon/lead on a live source", () => {
  it("saves the choice, then goes to the Leadership Circle, where posting is now open", async () => {
    const { source, store } = liveSource();
    await renderAt("/etalon/lead", source);
    const name = await screen.findByLabelText(f.composer.name);
    expect(screen.getByText(en.etalonPage.leadPage.noteLive)).toBeTruthy();
    fireEvent.change(document.getElementById("et-lead-module") as HTMLSelectElement, { target: { value: "skill-tree" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.change(name, { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText(en.etalonPage.leadPage.contact), { target: { value: "ana@example.org" } });
    fireEvent.click(screen.getByRole("button", { name: en.etalonPage.leadPage.goCircle }));
    await waitFor(() => expect(screen.getByTestId("where").textContent).toBe(`/etalon/forum/${LEADERSHIP_CIRCLE_BOARD}`));
    const keys = await store.list("lead/skill-tree/");
    expect(keys).toHaveLength(1);
    expect(await store.get(keys[0])).toMatchObject({ moduleId: "skill-tree", leadWhole: true, name: "Ana", contact: "ana@example.org" });
    const th = await source.createThread({ board: LEADERSHIP_CIRCLE_BOARD, title: "Hello circle", text: "b", name: "Ana" });
    expect(th.boardSlug).toBe(LEADERSHIP_CIRCLE_BOARD);
  });
});
