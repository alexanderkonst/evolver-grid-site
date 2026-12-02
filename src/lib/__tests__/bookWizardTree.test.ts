import { describe, expect, it } from "vitest";
import { BOOK_CARDS, BOOK_CHAPTERS, BOOK_CLAIM, BOOK_TITLE } from "@/data/infographicBook";
import type { BookChapter } from "@/data/infographicBook";
import { buildBookWizardTree, parseBookVersion, parseCardStatus, pathTo } from "../bookWizardTree";

const card = (id: string, extra: object = {}) => ({
  id,
  title: `Title ${id}`,
  caption: `Caption ${id}`,
  image: `/infographics/book/x/${id}.png`,
  status: "draft v4",
  ...extra,
});

const CHAPTERS: BookChapter[] = [
  {
    number: "1", title: "One", depth: 1, coming: false, claim: "One says one thing.", claimStatus: "signed",
    cards: [card("A01"), card("A02", { ideas: ["A02 says more."] })],
  },
  { number: "2", title: "Two", depth: 1, coming: false, claim: "Two holds sections.", claimStatus: "draft", cards: [] },
  {
    number: "2.1", title: "Two one", depth: 2, coming: false, claim: "Two-one claim.", claimStatus: "draft",
    cards: [card("S01")],
  },
  {
    number: "2.2", title: "Two two", depth: 2, coming: false, claim: "Two-two claim.", claimStatus: "draft",
    relates: [{ to: "2.1", kind: "supports" }], cards: [card("S02"), card("S03", { status: "approved v1.0.1" })],
  },
  { number: "3", title: "Three", depth: 1, coming: true, cards: [] },
];

describe("buildBookWizardTree", () => {
  const tree = buildBookWizardTree("The Book", CHAPTERS, { claim: "Book claim.", claimStatus: "draft" }, "v0.1");

  it("roots at the Book with its claim and version", () => {
    expect(tree.root).toMatchObject({ id: "book", level: "book", title: "The Book", claim: "Book claim.", version: "v0.1" });
    expect(tree.root.children.map((n) => n.id)).toEqual(["ch:1", "ch:2", "ch:3"]);
  });

  it("nests Book > chapter > section > idea > card", () => {
    const section = tree.byId.get("ch:2.2")!;
    expect(section.level).toBe("section");
    expect(tree.byId.get("ch:2")!.children.map((n) => n.id)).toEqual(["ch:2.1", "ch:2.2"]);
    expect(section.children.map((n) => [n.level, n.id])).toEqual([["idea", "idea:2.2"]]);
    expect(section.children[0].claim).toBe("Two-two claim.");
    expect(section.children[0].children.map((n) => [n.level, n.id])).toEqual([["card", "card:S02"], ["card", "card:S03"]]);
  });

  it("gives a card with its own ideas an idea node of its own, beside the section idea", () => {
    const ch1 = tree.byId.get("ch:1")!;
    expect(ch1.children.map((n) => n.id)).toEqual(["idea:1", "idea:1:A02"]);
    expect(tree.byId.get("idea:1")!.children.map((n) => n.id)).toEqual(["card:A01"]);
    expect(tree.byId.get("idea:1:A02")).toMatchObject({ claim: "A02 says more.", cardIds: ["A02"] });
  });

  it("splits card status from version", () => {
    expect(tree.byId.get("card:S03")).toMatchObject({ status: "approved", version: "v1.0.1" });
    expect(parseCardStatus("approved")).toEqual({ status: "approved" });
    expect(parseCardStatus("draft v4")).toEqual({ status: "draft", version: "v4" });
  });

  it("collects the cards a change would touch at every level", () => {
    expect(tree.byId.get("ch:2")!.cardIds).toEqual(["S01", "S02", "S03"]);
    expect(tree.root.cardIds).toEqual(["A01", "A02", "S01", "S02", "S03"]);
    expect(tree.byId.get("card:A01")!.cardIds).toEqual(["A01"]);
  });

  it("records relations in both directions", () => {
    expect(tree.byId.get("ch:2.2")!.relations).toEqual([{ kind: "supports", direction: "out", number: "2.1", title: "Two one" }]);
    expect(tree.byId.get("ch:2.1")!.relations).toEqual([{ kind: "supports", direction: "in", number: "2.2", title: "Two two" }]);
  });

  it("keeps a to-make chapter as a childless coming node", () => {
    expect(tree.byId.get("ch:3")).toMatchObject({ coming: true, children: [], cardIds: [] });
  });

  it("gives every node one parent and walks a path from the Book", () => {
    expect(pathTo(tree, "card:S03").map((n) => n.id)).toEqual(["book", "ch:2", "ch:2.2", "idea:2.2", "card:S03"]);
    expect(pathTo(tree, "nope")).toEqual([]);
    for (const id of tree.byId.keys()) if (id !== "book") expect(tree.parentOf.has(id)).toBe(true);
  });

  it("says so when a node has no claim", () => {
    const bare = buildBookWizardTree("B", [{ number: "1", title: "T", depth: 1, coming: false, cards: [card("X")] }]);
    expect(bare.root.claim).toBeUndefined();
    expect(bare.byId.get("idea:1")!.title).toBe("(no claim yet)");
  });
});

describe("parseBookVersion", () => {
  it("reads the version from the first line of BOOK.md", () => {
    expect(parseBookVersion("# The Book of Psychoactive Infographics · v0.14.1 (2026-11-29)\n\nrest · v9")).toBe("v0.14.1");
    expect(parseBookVersion("# no version here")).toBeUndefined();
  });
});

describe("the real Book", () => {
  const tree = buildBookWizardTree(BOOK_TITLE, BOOK_CHAPTERS, BOOK_CLAIM);

  it("holds every card of the reader data exactly once", () => {
    const cards = Array.from(tree.byId.values()).filter((n) => n.level === "card");
    expect(cards.map((n) => n.id.slice(5)).sort()).toEqual(BOOK_CARDS.map((c) => c.id).sort());
    expect(tree.root.cardIds.length).toBe(BOOK_CARDS.length);
  });

  it("has a claim on the Book and on every chapter and section", () => {
    expect(tree.root.claim).toBeTruthy();
    for (const n of tree.byId.values()) if (n.level === "chapter" || n.level === "section") expect(n.claim, n.id).toBeTruthy();
  });
});
