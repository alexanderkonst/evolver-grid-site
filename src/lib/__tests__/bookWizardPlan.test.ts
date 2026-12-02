import { describe, expect, it } from "vitest";
import { BOOK_CHAPTERS, BOOK_CLAIM } from "@/data/infographicBook";
import type { BookChapter } from "@/data/infographicBook";
import {
  buildIssueLink,
  buildPlan,
  bumpBookVersion,
  bumpStatus,
  findSurfaces,
  hasTerm,
  MAX_URL,
  normClaim,
  replaceTerm,
  requestProblems,
  slugify,
  toChangeYaml,
  variantFromPath,
  variantsFromPaths,
} from "../bookWizardPlan";
import type { BookData, ChangeRequest } from "../bookWizardPlan";

const card = (id: string, extra: object = {}) => ({
  id,
  title: `Title ${id}`,
  caption: `Caption ${id}`,
  image: `/infographics/book/x/${id}.png`,
  status: "draft v4",
  ...extra,
});

const CHAPTERS: BookChapter[] = [
  { number: "1", title: "One", depth: 1, coming: false, claim: "One says one thing.", claimStatus: "signed", cards: [card("A01", { status: "approved v3.4" }), card("A02", { ideas: ["A02 says more."] }), card("A03")] },
  { number: "2", title: "Two", depth: 1, coming: false, claim: "Two holds sections.", claimStatus: "draft", cards: [] },
  { number: "2.1", title: "Two one", depth: 2, coming: false, claim: "Two-one claim.", claimStatus: "draft", cards: [card("S01", { title: "The Myth of S01", caption: "A Myth is a story" })] },
  { number: "2.2", title: "Two two", depth: 2, coming: false, claim: "Two-two claim.", claimStatus: "draft", cards: [card("S02"), card("S03", { status: "approved" })] },
  { number: "3", title: "Three", depth: 1, coming: true, cards: [] },
];

const DATA: BookData = {
  chapters: CHAPTERS,
  bookClaim: { claim: "Book claim.", claimStatus: "draft" },
  bookVersion: "v0.14.1",
  variants: [
    { id: "A01.es", base: "A01", lang: "es" },
    { id: "A01.ru", base: "A01", lang: "ru" },
    { id: "ZZ.es", base: "ZZ", lang: "es" },
  ],
};

const req = (changes: ChangeRequest["changes"], extra: Partial<ChangeRequest> = {}): ChangeRequest => ({
  who: "Sasha",
  why: "Because.",
  ask: "Shorter caption for A01",
  changes,
  ...extra,
});
const plan = (changes: ChangeRequest["changes"], data: BookData = DATA) => buildPlan(req(changes), data, { date: "2026-12-02" });

describe("helpers (the engine's text and version rules)", () => {
  it("bumps a card status by a patch, a missing version being v1", () => {
    expect(bumpStatus("draft v4")).toBe("draft v4.0.1");
    expect(bumpStatus("approved v3.4")).toBe("approved v3.4.1");
    expect(bumpStatus("approved")).toBe("approved v1.0.1");
    expect(bumpStatus("approved v1.0.1")).toBe("approved v1.0.2");
  });

  it("bumps the Book by a minor per change and a major for a restructure", () => {
    expect(bumpBookVersion("v0.14.1", "minor")).toBe("v0.15");
    expect(bumpBookVersion("v0.15", "minor")).toBe("v0.16");
    expect(bumpBookVersion("v0.14.1", "major")).toBe("v1.0");
    expect(bumpBookVersion("nonsense", "minor")).toBeUndefined();
  });

  it("matches whole words only, case-sensitively", () => {
    expect(hasTerm("The Myth of S01", "Myth")).toBe(true);
    expect(hasTerm("Mythology", "Myth")).toBe(false);
    expect(hasTerm("a myth", "Myth")).toBe(false);
    expect(replaceTerm("A Myth. Myth!", "Myth", "Story")).toBe("A Story. Story!");
    expect(replaceTerm("Mythic", "Myth", "$&")).toBe("Mythic");
    expect(replaceTerm("a (b+c) d", "(b+c)", "x$&")).toBe("a x$& d");
  });

  it("compares claims ignoring case, spacing and closing punctuation", () => {
    expect(normClaim("  One   says. ")).toBe(normClaim("one says"));
  });

  it("reads a language variant from a spec file name", () => {
    expect(variantFromPath("docs/assets/infographics/book/adp/B01.es.card.yaml")).toEqual({ id: "B01.es", base: "B01", lang: "es" });
    expect(variantFromPath("docs/assets/infographics/book/adp/B01.card.yaml")).toBeUndefined();
    expect(variantsFromPaths(["a/B01.ru.card.yaml", "a/B01.es.card.yaml", "a/B01.es.card.yaml", "a/B02.card.yaml"]).map((v) => v.id)).toEqual(["B01.es", "B01.ru"]);
  });

  it("makes a file-name-safe slug", () => {
    expect(slugify("Shorter caption for B03!")).toBe("shorter-caption-for-b03");
    expect(slugify("Ünï — café")).toBe("uni-cafe");
    expect(slugify("Привет")).toBe("");
    expect(slugify("x".repeat(80)).length).toBeLessThanOrEqual(40);
  });
});

describe("requestProblems (the shape of a change file)", () => {
  it("wants who, why, ask and at least one change", () => {
    expect(requestProblems(req([{ kind: "edit-title", card: "A01", to: "T" }]))).toEqual([]);
    expect(requestProblems({ who: "", why: " ", ask: "", changes: [] })).toEqual([
      "who is required (who asked)",
      "why is required (the reason)",
      "ask is required (the ask, verbatim)",
      "changes is required: at least one change",
    ]);
  });

  it("names a missing field, an unknown kind and a planned kind", () => {
    expect(requestProblems(req([{ kind: "edit-title", to: "T" }]))).toEqual(["change 1: edit-title needs `card`"]);
    expect(requestProblems(req([{ kind: "nope" as never, to: "T" }]))[0]).toMatch(/not one of/);
    expect(requestProblems(req([{ kind: "add-language" as never, to: "T" }]))[0]).toMatch(/not supported yet/);
    expect(requestProblems(req([{ kind: "move-card", card: "A01", to: "2.1", before: "S01", after: "S01" }]))).toEqual(["change 1: move-card takes `before` or `after`, not both"]);
  });
});

describe("buildPlan: edit-caption / edit-title (one card, its languages)", () => {
  it("re-renders the card, bumps versions and shows was/now", () => {
    const p = plan([{ kind: "edit-caption", card: "A03", to: "A shorter one." }]);
    expect(p.blockers).toEqual([]);
    expect(p.id).toBe("2026-12-02-shorter-caption-for-a01");
    expect(p.rerender).toEqual(["A03"]);
    expect(p.changes[0].detail).toEqual(["was: Caption A03", "now: A shorter one."]);
    expect(p.versions).toEqual({ book: ["v0.14.1", "v0.15"], cards: { A03: ["draft v4", "draft v4.0.1"] } });
    expect(p.staleVariants).toEqual([]);
    expect(p.reshuffle).toEqual([]);
  });

  it("warns when an approved card is reworded", () => {
    const p = plan([{ kind: "edit-caption", card: "S03", to: "New." }]);
    expect(p.warnings).toEqual(["change 1: S03 is approved: the new caption is not approved until Sasha says so (the request carries his ask)"]);
    expect(p.versions.cards.S03).toEqual(["approved", "approved v1.0.1"]);
  });

  it("L4: a change to EN lists its ES and RU variants as stale, with translation as a step", () => {
    const p = plan([{ kind: "edit-caption", card: "A01", to: "New wording." }]);
    expect(p.blockers).toEqual([]);
    expect(p.staleVariants.map((v) => [v.variant, v.base, v.lang])).toEqual([
      ["A01.es", "A01", "es"],
      ["A01.ru", "A01", "ru"],
    ]);
    expect(p.staleVariants[0].step).toBe("translate the new wording of A01 into es, then render it; this change does not touch A01.es");
    expect(p.rerender).toEqual(["A01"]);
    expect(p.rerenderVariants).toEqual([]);
  });

  it("L4: a variant the same request changes is rendered, not stale", () => {
    const p = plan([
      { kind: "edit-title", card: "A01", to: "New title" },
      { kind: "edit-title", card: "A01.es", to: "Nuevo título" },
    ]);
    expect(p.blockers).toEqual([]);
    expect(p.staleVariants.map((v) => v.variant)).toEqual(["A01.ru"]);
    expect(p.rerenderVariants).toEqual(["A01.es"]);
    expect(p.rerender).toEqual(["A01"]);
    // A variant's own change is a step of the Book, but the card's version moves once.
    expect(p.versions.cards).toEqual({ A01: ["approved v3.4", "approved v3.4.1"] });
    expect(p.versions.book).toEqual(["v0.14.1", "v0.16"]);
  });

  it("a change to a variant alone leaves the English card and the other variant alone", () => {
    const p = plan([{ kind: "edit-caption", card: "A01.ru", to: "Новая подпись" }]);
    expect(p.blockers).toEqual([]);
    expect(p.rerender).toEqual([]);
    expect(p.rerenderVariants).toEqual(["A01.ru"]);
    expect(p.staleVariants).toEqual([]);
    expect(p.versions.cards).toEqual({});
  });

  it("makes a card's own idea follow its title", () => {
    const data: BookData = { ...DATA, chapters: [{ ...CHAPTERS[0], cards: [card("A02", { title: "A02 says more", ideas: ["A02 says more."] })] }, ...CHAPTERS.slice(1)] };
    const p = plan([{ kind: "edit-title", card: "A02", to: "Now it says this" }], data);
    expect(p.changes[0].notes).toContain("its `ideas:` line followed the title");
  });

  it("blocks an unknown card, no change, a variant of nothing, and stops at the first block", () => {
    expect(plan([{ kind: "edit-caption", card: "NOPE", to: "x" }]).blockers).toEqual(["change 1: NOPE: not a card in the Book and not a language variant of one"]);
    expect(plan([{ kind: "edit-caption", card: "A03", to: "Caption A03" }]).blockers[0]).toMatch(/no change: A03 caption already reads/);
    expect(plan([{ kind: "edit-title", card: "ZZ.es", to: "x" }]).blockers[0]).toMatch(/not a card in the Book/);
    const p = plan([{ kind: "edit-caption", card: "A03", to: "ok" }, { kind: "edit-caption", card: "NOPE", to: "x" }]);
    expect(p.blockers).toHaveLength(1);
    expect(p.rerender).toEqual([]);
  });
});

describe("buildPlan: edit-claim", () => {
  it("lists the cards under the claim and moves none; the claim becomes a draft", () => {
    const p = plan([{ kind: "edit-claim", node: "2", to: "Two now says this." }]);
    expect(p.blockers).toEqual([]);
    expect(p.rerender).toEqual([]);
    expect(p.changes[0].ideas[1]).toBe("cards whose idea this is: S01, S02, S03 (3)");
    expect(p.changes[0].notes[0]).toMatch(/draft: a changed claim needs Sasha’s signature/);
    expect(p.versions).toEqual({ book: ["v0.14.1", "v0.15"], cards: {} });
  });

  it("takes a signature only from the request itself", () => {
    expect(plan([{ kind: "edit-claim", node: "1", to: "One, signed.", signed: true }]).changes[0].notes[0]).toMatch(/signed \(the request says so\)/);
  });

  it("edits the Book's own claim", () => {
    const p = plan([{ kind: "edit-claim", node: "book", to: "A new Book claim." }]);
    expect(p.changes[0].ideas[1]).toBe("cards whose idea this is: A01, A02, A03, S01, S02, S03 (6)");
  });

  it("blocks an unknown node, no change and a duplicate claim", () => {
    expect(plan([{ kind: "edit-claim", node: "9", to: "x" }]).blockers[0]).toMatch(/no node "9"/);
    expect(plan([{ kind: "edit-claim", node: "1", to: "One says one thing." }]).blockers[0]).toMatch(/no change/);
    expect(plan([{ kind: "edit-claim", node: "1", to: "two-one CLAIM" }]).blockers[0]).toMatch(/duplicate claim/);
    expect(plan([{ kind: "edit-claim", node: "1", to: "A02 says more" }]).blockers[0]).toMatch(/duplicate claim/);
  });
});

describe("buildPlan: rename-term", () => {
  it("renames whole words in titles, captions and claims, and makes the claims drafts", () => {
    const chapters = CHAPTERS.map((c) => (c.number === "2.2" ? { ...c, claim: "A Myth holds." } : c));
    const p = plan([{ kind: "rename-term", from: "Myth", to: "Story" }], { ...DATA, chapters });
    expect(p.blockers).toEqual([]);
    expect(p.rerender).toEqual(["S01"]);
    expect(p.changes[0].summary).toBe('rename "Myth" -> "Story" in 1 card(s) and 1 claim(s)');
    expect(p.changes[0].notes).toEqual(["claims 2.2 become draft (reworded; Sasha signs)"]);
    expect(p.versions.cards.S01).toEqual(["draft v4", "draft v4.0.1"]);
  });

  it("lists the variants of every renamed card as stale", () => {
    const chapters = CHAPTERS.map((c) => (c.number === "1" ? { ...c, cards: [card("A01", { title: "The Myth" }), ...c.cards.slice(1)] } : c));
    const p = plan([{ kind: "rename-term", from: "Myth", to: "Story" }], { ...DATA, chapters });
    expect(p.staleVariants.map((v) => v.variant)).toEqual(["A01.es", "A01.ru"]);
  });

  it("does not rename inside a longer word", () => {
    const p = plan([{ kind: "rename-term", from: "Myt", to: "X", in: ["title", "caption", "claims"] }]);
    expect(p.blockers[0]).toMatch(/not found in any title, caption or claim/);
  });

  it("is not blocked when only the unseen text blocks could hold the word (the default `in:`), but says so", () => {
    const p = plan([{ kind: "rename-term", from: "Zzzz", to: "X" }]);
    expect(p.blockers).toEqual([]);
    expect(p.warnings[0]).toMatch(/`text:` blocks are not in the reader data/);
    expect(p.rerender).toEqual([]);
  });

  it("honours `in:` and refuses from == to", () => {
    expect(plan([{ kind: "rename-term", from: "Myth", to: "Story", in: ["claims"] }]).blockers[0]).toMatch(/not found/);
    expect(plan([{ kind: "rename-term", from: "Myth", to: "Myth" }]).blockers[0]).toMatch(/same/);
  });
});

describe("buildPlan: move-card", () => {
  it("reorders inside a section: one row, a minor, the card re-rendered with its variants touched", () => {
    const p = plan([{ kind: "move-card", card: "A01", to: "1", after: "A03" }]);
    expect(p.blockers).toEqual([]);
    expect(p.reshuffle).toEqual([{ section: "1", before: ["A01", "A02", "A03"], after: ["A02", "A03", "A01"] }]);
    expect(p.versions.book).toEqual(["v0.14.1", "v0.15"]);
    expect(p.changes[0].cards).toEqual(["A01", "A01.es", "A01.ru"]);
    expect(p.staleVariants).toEqual([]);
    expect(p.versions.cards).toEqual({});
  });

  it("to another chapter is a restructure: a major, two rows", () => {
    const p = plan([{ kind: "move-card", card: "A03", to: "2.1", before: "S01" }]);
    expect(p.blockers).toEqual([]);
    expect(p.reshuffle).toEqual([
      { section: "1", before: ["A01", "A02", "A03"], after: ["A01", "A02"] },
      { section: "2.1", before: ["S01"], after: ["A03", "S01"] },
    ]);
    expect(p.versions.book).toEqual(["v0.14.1", "v1.0"]);
    expect(p.changes[0].notes[0]).toMatch(/restructure: the card changes chapter \(1 -> 2\)/);
  });

  it("moves inside a part's chapters as a minor", () => {
    expect(plan([{ kind: "move-card", card: "S01", to: "2.2" }]).versions.book).toEqual(["v0.14.1", "v0.15"]);
  });

  it("warns when a section would be left empty", () => {
    const p = plan([{ kind: "move-card", card: "S01", to: "2.2" }]);
    expect(p.warnings[0]).toMatch(/section 2.1 is left empty/);
  });

  it("blocks a part that holds sections, a coming section, a bad anchor, a variant and a move to the same place", () => {
    expect(plan([{ kind: "move-card", card: "A01", to: "2" }]).blockers[0]).toMatch(/holds sections; name one of them \(2.1, 2.2\)/);
    expect(plan([{ kind: "move-card", card: "A01", to: "3" }]).blockers[0]).toMatch(/is to-make and lists no cards/);
    expect(plan([{ kind: "move-card", card: "A01", to: "2.1", before: "A02" }]).blockers[0]).toMatch(/A02 is not in section 2.1/);
    expect(plan([{ kind: "move-card", card: "A01.es", to: "2.1" }]).blockers[0]).toMatch(/move its English card/);
    expect(plan([{ kind: "move-card", card: "A01", to: "7" }]).blockers[0]).toMatch(/no section "7"/);
    expect(plan([{ kind: "move-card", card: "A01", to: "1", before: "A02" }]).blockers[0]).toMatch(/already sits there/);
  });
});

describe("buildPlan: several changes, in order", () => {
  it("bumps the Book once per change and a card once per wording change", () => {
    const p = plan([
      { kind: "edit-caption", card: "A03", to: "One." },
      { kind: "edit-title", card: "A03", to: "Two" },
      { kind: "move-card", card: "A01", to: "1", after: "A03" },
    ]);
    expect(p.blockers).toEqual([]);
    expect(p.versions.book).toEqual(["v0.14.1", "v0.17"]);
    expect(p.versions.cards.A03).toEqual(["draft v4", "draft v4.0.2"]);
    expect(p.rerender).toEqual(["A03", "A01"]);
  });

  it("sees the earlier change when it simulates the later one", () => {
    const p = plan([
      { kind: "edit-caption", card: "A03", to: "One." },
      { kind: "edit-caption", card: "A03", to: "One." },
    ]);
    expect(p.blockers[0]).toMatch(/^change 2: no change/);
  });

  it("merges the reshuffle of one section into one row, and drops it if the order is back where it was", () => {
    const there = plan([{ kind: "move-card", card: "A01", to: "1", after: "A03" }, { kind: "move-card", card: "A01", to: "1", before: "A02" }]);
    expect(there.reshuffle).toEqual([]);
  });

  it("returns the request's own problems as blockers, never throws", () => {
    const p = buildPlan({ who: "", why: "", ask: "", changes: [] }, DATA);
    expect(p.blockers.length).toBeGreaterThan(0);
    expect(p.changes).toEqual([]);
  });

  it("leaves the Book's data untouched (a plan writes nothing)", () => {
    const before = JSON.stringify(DATA);
    plan([{ kind: "edit-title", card: "A02", to: "Other" }, { kind: "edit-claim", node: "1", to: "Another" }, { kind: "move-card", card: "A01", to: "2.1" }]);
    expect(JSON.stringify(DATA)).toBe(before);
  });

  it("has no Book version to bump when BOOK.md's is unknown, and says nothing false", () => {
    const p = plan([{ kind: "edit-caption", card: "A03", to: "x" }], { ...DATA, bookVersion: undefined });
    expect(p.versions.book).toBeNull();
  });
});

describe("surfaces (courses that use the affected cards)", () => {
  const files = {
    "../data/courses/adp.ts": `x\n  image: "/infographics/courses/adp/A01.png", // card A01\n  y: "/infographics/courses/adp/A01.es.png"\n`,
    "../data/courses/other.ts": `  "/infographics/courses/other/A010.png"\n`,
  };

  it("lists the course lines that name the card's image and the copy they serve", () => {
    expect(findSurfaces(["A01"], files).map((s) => `${s.card} ${s.where}`)).toEqual([
      "A01 src/data/courses/adp.ts:2",
      "A01 public/infographics/courses/adp/A01.png",
      "A01 src/data/courses/adp.ts:3",
      "A01 public/infographics/courses/adp/A01.es.png",
    ]);
  });

  it("does not take A010 for A01, and lists nothing without the course files", () => {
    expect(findSurfaces(["A01"], { "x/other.ts": files["../data/courses/other.ts"] })).toEqual([]);
    expect(findSurfaces(["A01"], undefined)).toEqual([]);
  });

  it("goes into the plan for wording changes only", () => {
    expect(buildPlan(req([{ kind: "edit-caption", card: "A01", to: "x" }]), { ...DATA, courseFiles: files }).surfaces.length).toBe(4);
    expect(buildPlan(req([{ kind: "move-card", card: "A01", to: "1", after: "A03" }]), { ...DATA, courseFiles: files }).surfaces).toEqual([]);
  });
});

describe("the request and the Approve link", () => {
  const request = req([{ kind: "edit-title", card: "A01", to: 'He said "yes"\nand left' }], { why: "Plain: words", ask: "Make the title say it" });

  it("writes the change file as YAML the engine reads (strings JSON-quoted)", () => {
    expect(toChangeYaml(request)).toBe(
      ['who: "Sasha"', 'why: "Plain: words"', 'ask: "Make the title say it"', "changes:", "  - kind: edit-title", '    card: "A01"', '    to: "He said \\"yes\\"\\nand left"', ""].join("\n"),
    );
    const move = toChangeYaml(req([{ kind: "move-card", card: "A01", to: "2.1", after: "S01" }, { kind: "edit-claim", node: "1", to: "x", signed: true }, { kind: "rename-term", from: "a", to: "b", in: ["title", "claims"] }]));
    expect(move).toContain('    after: "S01"');
    expect(move).toContain("    signed: true");
    expect(move).toContain('    in: ["title", "claims"]');
  });

  it("opens a new-issue link for @claude with the file path, the request and the plan; no AI, no write", () => {
    const p = buildPlan(request, DATA, { date: "2026-12-02" });
    const link = buildIssueLink(request, p);
    expect(link.filePath).toBe("docs/assets/infographics/book/changes/2026-12-02-make-the-title-say-it.yaml");
    expect(link.url.startsWith("https://github.com/alexanderkonst/evolver-grid-site/issues/new?title=")).toBe(true);
    const body = new URL(link.url).searchParams.get("body")!;
    expect(body.startsWith("@claude Template: docs/templates/book-change.md")).toBe(true);
    expect(body).toContain(link.filePath);
    expect(body).toContain(toChangeYaml(request).trimEnd());
    expect(body).toContain("language variants now STALE (2)");
    expect(body).toContain("A01.es, A01.ru");
    expect(new URL(link.url).searchParams.get("title")).toBe("Book change: Make the title say it");
    expect(link.tooLong).toBe(false);
    expect(link.url.length).toBeLessThanOrEqual(MAX_URL);
  });

  it("falls back to the header when the request is too long for a link", () => {
    const long = req([{ kind: "edit-caption", card: "A03", to: "word ".repeat(2000) }]);
    const link = buildIssueLink(long, buildPlan(long, DATA, { date: "2026-12-02" }));
    expect(link.tooLong).toBe(true);
    expect(link.url.length).toBeLessThanOrEqual(MAX_URL);
    expect(link.yaml).toContain("word word");
    expect(new URL(link.url).searchParams.get("body")).toContain("@claude");
  });
});

describe("against the real Book", () => {
  const real: BookData = {
    chapters: BOOK_CHAPTERS,
    bookClaim: BOOK_CLAIM,
    bookVersion: "v0.14.1",
    variants: [
      { id: "B01.es", base: "B01", lang: "es" },
      { id: "B01.ru", base: "B01", lang: "ru" },
    ],
  };
  const b01 = BOOK_CHAPTERS.flatMap((c) => c.cards).find((c) => c.id === "B01");

  it("lists B01.es and B01.ru as stale when B01's title changes", () => {
    expect(b01).toBeTruthy();
    const p = buildPlan(req([{ kind: "edit-title", card: "B01", to: `${b01!.title} (again)` }]), real, { date: "2026-12-02" });
    expect(p.blockers).toEqual([]);
    expect(p.rerender).toEqual(["B01"]);
    expect(p.staleVariants.map((v) => v.variant)).toEqual(["B01.es", "B01.ru"]);
  });

  it("plans a claim edit on every chapter and section without a block", () => {
    for (const ch of BOOK_CHAPTERS) {
      const p = buildPlan(req([{ kind: "edit-claim", node: ch.number, to: `${ch.claim ?? "claim"} (edited)` }]), real, { date: "2026-12-02" });
      expect(p.blockers, ch.number).toEqual([]);
    }
  });
});
