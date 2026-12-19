import { describe, expect, it } from "vitest";
import { BOOK_CHAPTERS, BOOK_CLAIM, BOOK_TITLE } from "@/data/infographicBook";
import { buildBookWizardTree } from "../bookWizardTree";
import { kindsFor, targetOf } from "../bookWizardChangeKinds";

describe("what a node can be changed by", () => {
  const tree = buildBookWizardTree(BOOK_TITLE, BOOK_CHAPTERS, BOOK_CLAIM);
  const nodes = Array.from(tree.byId.values());

  it("gives the Book, a chapter, a section and a section's idea a claim change", () => {
    expect(targetOf(tree.root)).toEqual({ claimNode: "book" });
    expect(kindsFor(tree.root)).toEqual(["edit-claim", "rename-term"]);
    for (const n of nodes.filter((x) => x.level === "chapter" || x.level === "section")) expect(targetOf(n), n.id).toEqual({ claimNode: n.number });
    const idea = nodes.find((n) => n.level === "idea" && /^idea:[^:]+$/.test(n.id))!;
    expect(targetOf(idea)).toEqual({ claimNode: idea.id.slice(5) });
  });

  it("gives a card, and an idea that is one card's own, the card's changes", () => {
    const card = nodes.find((n) => n.id === "card:B01")!;
    expect(targetOf(card)).toEqual({ cardId: "B01" });
    expect(kindsFor(card)).toEqual(["edit-title", "edit-caption", "move-card", "rename-term"]);
    const own = nodes.find((n) => n.level === "idea" && n.id === "idea:3.1:B01") ?? nodes.find((n) => n.level === "idea" && /^idea:[^:]+:/.test(n.id))!;
    expect(targetOf(own)).toEqual({ cardId: own.id.split(":")[2] });
  });
});
