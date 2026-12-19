import { describe, expect, it } from "vitest";
import { BOOK_CARDS } from "@/data/infographicBook";
import {
  LEAVES,
  PARTS,
  PLACED,
  PRISM_NUMBERS,
  VIEWS,
  balancedRuns,
  chapterStep,
  breadcrumb,
  countUnder,
  countsByPart,
  locate,
  searchCards,
  viewFromParam,
  viewOrder,
} from "../infographicBookNav";

describe("the main cut", () => {
  it("places every card of the Book once, in book.yaml order", () => {
    expect(PLACED.map((p) => p.card.id)).toEqual(BOOK_CARDS.map((c) => c.id));
    expect(PLACED).toHaveLength(148);
  });

  it("has five parts, and the cards per part add up to the whole", () => {
    expect(PARTS.map((p) => p.number)).toEqual(["1", "2", "3", "4", "5"]);
    const counts = countsByPart();
    expect(counts.map((c) => c.cards)).toEqual([10, 5, 108, 21, 4]);
    expect(counts.map((c) => c.chapters)).toEqual([1, 4, 9, 3, 1]);
    expect(counts.reduce((n, c) => n + c.cards, 0)).toBe(BOOK_CARDS.length);
    expect(countUnder("3")).toBe(108);
    expect(countUnder("3.1")).toBe(20);
  });

  it("holds cards only in leaf chapters, never in a part that has chapters", () => {
    for (const p of PARTS) {
      const kids = LEAVES.filter((l) => l.number.startsWith(`${p.number}.`));
      if (kids.length) expect(p.cards, p.number).toHaveLength(0);
    }
  });
});

describe("prism cuts are views of the same cards", () => {
  it("offers the main cut and the prisms 2, 3, 4, 6, 7, 12", () => {
    expect(VIEWS.map((v) => v.id)).toEqual(["main", "2", "3", "4", "6", "7", "12"]);
    expect(PRISM_NUMBERS.map(String)).toEqual(["2", "3", "4", "6", "7", "12"]);
  });

  it.each(VIEWS.map((v) => [v.id, v] as const))("view %s covers every card exactly once and has no empty slot", (_id, view) => {
    const ids = viewOrder(view).map((p) => p.card.id);
    expect(ids).toHaveLength(BOOK_CARDS.length);
    expect(new Set(ids).size).toBe(BOOK_CARDS.length);
    expect([...ids].sort()).toEqual(BOOK_CARDS.map((c) => c.id).sort());
    for (const slot of view.slots) expect(slot.cards.length, `${view.id}/${slot.key}`).toBeGreaterThan(0);
  });

  it.each(VIEWS.map((v) => [v.id, v] as const))("view %s covers every leaf chapter exactly once", (_id, view) => {
    const leaves = view.slots.flatMap((s) => s.leaves);
    expect([...leaves].sort()).toEqual(LEAVES.map((l) => l.number).sort());
  });

  it("gives each prism the number of slots it names (the main cut has the five parts)", () => {
    expect(viewFromParam("main").slots).toHaveLength(5);
    for (const n of PRISM_NUMBERS) expect(viewFromParam(String(n)).slots, `prism ${n}`).toHaveLength(n);
  });

  it("falls back to the main cut for an unknown view", () => {
    expect(viewFromParam("9").id).toBe("main");
    expect(viewFromParam(null).id).toBe("main");
    expect(viewFromParam("7").id).toBe("7");
  });

  it("marks the semantic cuts as proposals and the sitting cuts as mechanical", () => {
    expect(VIEWS.filter((v) => v.kind === "semantic").map((v) => v.id)).toEqual(["2", "4"]);
    expect(VIEWS.filter((v) => v.kind === "sitting").map((v) => v.id)).toEqual(["3", "6", "7", "12"]);
  });
});

describe("balancedRuns", () => {
  it("splits into the asked number of non-empty consecutive runs that cover everything", () => {
    const w = [10, 1, 1, 1, 20, 13, 7, 19];
    for (const k of [1, 2, 3, 5, 8]) {
      const sizes = balancedRuns(w, k);
      expect(sizes).toHaveLength(k);
      expect(sizes.every((s) => s > 0)).toBe(true);
      expect(sizes.reduce((a, b) => a + b, 0)).toBe(w.length);
    }
  });

  it("balances the runs", () => {
    expect(balancedRuns([5, 5, 5, 5], 2)).toEqual([2, 2]);
    expect(balancedRuns([1, 1, 1, 9], 2)).toEqual([3, 1]);
  });

  it("never asks for more runs than there are items", () => {
    expect(balancedRuns([3, 4], 5)).toEqual([1, 1]);
    expect(balancedRuns([], 3)).toEqual([]);
  });
});

describe("where am I", () => {
  it("answers position, slot, prev and next in the main cut", () => {
    const where = locate(viewFromParam("main"), "A02");
    expect(where?.position).toBe(2);
    expect(where?.total).toBe(148);
    expect(where?.slot.key).toBe("part-1");
    expect(where?.prev?.card.id).toBe("A01");
    expect(where?.next?.card.id).toBe("A03");
  });

  it("walks across a chapter boundary: the next of a chapter's last card opens the next chapter", () => {
    const last = PLACED.find((p) => p.leaf.number === "2.1" && p.inLeaf === countUnder("2.1"));
    const where = locate(viewFromParam("main"), last!.card.id);
    expect(where?.next?.leaf.number).toBe("2.2");
  });

  it("has no prev at the first card and no next at the last, in every view", () => {
    for (const view of VIEWS) {
      const order = viewOrder(view);
      expect(locate(view, order[0].card.id)?.prev).toBeUndefined();
      expect(locate(view, order[order.length - 1].card.id)?.next).toBeUndefined();
    }
  });

  it("puts one card in different slots of different cuts", () => {
    const id = PLACED.find((p) => p.leaf.number === "3.5")!.card.id;
    expect(locate(viewFromParam("main"), id)?.slot.label).toBe("Part 3");
    expect(locate(viewFromParam("2"), id)?.slot.label).toBe("Outer");
    expect(locate(viewFromParam("4"), id)?.slot.label).toBe("Launch");
  });

  it("returns nothing for an unknown card", () => {
    expect(locate(viewFromParam("main"), "nope")).toBeUndefined();
  });
});

describe("chapter steps", () => {
  const main = viewFromParam("main");
  it("jumps to the first card of the next and the previous chapter", () => {
    const mid = PLACED.find((p) => p.leaf.number === "3.2" && p.inLeaf === 5)!.card.id;
    expect(chapterStep(main, mid, 1)?.leaf.number).toBe("3.3");
    expect(chapterStep(main, mid, 1)?.inLeaf).toBe(1);
    expect(chapterStep(main, mid, -1)?.leaf.number).toBe("3.1");
    expect(chapterStep(main, mid, -1)?.inLeaf).toBe(1);
  });

  it("has no previous chapter in the first and no next chapter in the last", () => {
    expect(chapterStep(main, "A01", -1)).toBeUndefined();
    expect(chapterStep(main, PLACED[PLACED.length - 1].card.id, 1)).toBeUndefined();
  });
});

describe("breadcrumb", () => {
  it("goes Book › part › chapter for a card and a chapter", () => {
    expect(breadcrumb({ cardId: "A01" }).map((c) => c.number)).toEqual([undefined, "1"]);
    const labels = breadcrumb({ number: "3.1" }).map((c) => c.label);
    expect(labels[1]).toBe("3 Branch A, default: Unique Business");
    expect(labels[2]).toBe("3.1 Business from first principles");
  });

  it("is just the Book for an unknown target", () => {
    expect(breadcrumb({ cardId: "nope" })).toHaveLength(1);
  });
});

describe("search", () => {
  it("finds a card by a word of its title, and ranks title above caption", () => {
    const hits = searchCards("river");
    expect(hits.map((p) => p.card.id)).toContain("B03");
    expect(hits[0].card.title.toLowerCase()).toContain("river");
  });

  it("needs every word, ignores case and accents", () => {
    expect(searchCards("EXCITEMENT compass").map((p) => p.card.id)).toContain("B01");
    expect(searchCards("excitement zzzzqq")).toEqual([]);
    expect(searchCards("Excitemént").length).toBeGreaterThan(0);
  });

  it("finds by card id and by chapter title", () => {
    expect(searchCards("A02")[0].card.id).toBe("A02");
    expect(searchCards("first principles").length).toBeGreaterThanOrEqual(20);
  });

  it("returns nothing for an empty query and caps the list", () => {
    expect(searchCards("   ")).toEqual([]);
    expect(searchCards("a", 5).length).toBeLessThanOrEqual(5);
  });
});
