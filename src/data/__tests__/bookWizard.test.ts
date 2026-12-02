import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { BOOK_CARDS, BOOK_CHAPTERS } from "../infographicBook";
import type { BookChapter } from "../infographicBook";
import { bookVersion, buildWizard, ideasBlock, pathTo, splitStatus } from "../bookWizard";

const root = resolve(__dirname, "../../..");
const bookMd = readFileSync(resolve(root, "docs/assets/infographics/BOOK.md"), "utf8");

describe("the Book Wizard data loader (W3) reads BOOK.md's idea flow and the reader data", () => {
  const wizard = buildWizard(bookMd);
  const { nodes } = wizard;

  it("reads the Book's version from the first line of BOOK.md", () => {
    const first = bookMd.split("\n")[0];
    expect(first).toContain(`${wizard.version} (${wizard.date})`);
    expect(wizard.version).toMatch(/^v\d+(\.\d+)+$/);
    expect(nodes.book.version).toBe(wizard.version);
  });

  it("has the Book, one node per chapter and section, one per card, and every card exactly once", () => {
    expect(nodes.book.level).toBe("book");
    expect(nodes.book.parent).toBeNull();
    for (const ch of BOOK_CHAPTERS) {
      expect(nodes[ch.number], ch.number).toBeDefined();
      expect(nodes[ch.number].level).toBe(ch.depth === 1 ? "chapter" : "section");
      expect(nodes[ch.number].title).toBe(ch.title);
    }
    const cardNodes = Object.values(nodes).filter((n) => n.level === "card");
    expect(cardNodes.map((n) => n.id).sort()).toEqual(BOOK_CARDS.map((c) => `card:${c.id}`).sort());
    expect(nodes.book.cards.map((c) => c.id)).toEqual(BOOK_CARDS.map((c) => c.id));
  });

  it("nests by holon level: Book > chapter > section > (idea) > card, parents and children agree", () => {
    const order = ["book", "chapter", "section", "idea", "card"];
    for (const n of Object.values(nodes)) {
      for (const childId of n.children) {
        const child = nodes[childId];
        expect(child.parent, childId).toBe(n.id);
        expect(order.indexOf(child.level), `${n.id} > ${childId}`).toBeGreaterThan(order.indexOf(n.level));
      }
      if (n.parent) expect(nodes[n.parent].children).toContain(n.id);
    }
    expect(nodes.book.children).toEqual(BOOK_CHAPTERS.filter((c) => c.depth === 1).map((c) => c.number));
    expect(nodes["3"].children).toEqual(["3.1", "3.2", "3.3", "3.4"]);
    expect(nodes["3.2"].parent).toBe("3");
    expect(pathTo(wizard, "card:ideal-client-01")).toEqual(["book", "3", "3.2", "card:ideal-client-01"]);
  });

  it("every node has a claim, and a status where it states one", () => {
    for (const n of Object.values(nodes)) expect(n.claim.trim(), n.id).not.toBe("");
    for (const n of [nodes.book, ...BOOK_CHAPTERS.map((c) => nodes[c.number])]) expect(["draft", "signed"], n.id).toContain(n.claimStatus);
    // The idea flow marks a claim draft until Sasha signs: the loader does not upgrade it.
    expect(nodes["2.1"].claim).toBe("You're not lost. You're unnamed.");
    expect(nodes["2.1"].claimStatus).toBe("draft");
  });

  it("a card with an idea of its own sits under that idea; any other card inherits its section's claim", () => {
    const b01 = nodes["card:B01"];
    expect(b01.inherited).toBeUndefined();
    expect(nodes[b01.parent!].level).toBe("idea");
    expect(nodes[b01.parent!].parent).toBe("1");
    expect(b01.claim).toBe("Excitement is the compass of your professional path");
    const a01 = nodes["card:A01"];
    expect(a01.parent).toBe("1");
    expect(a01.inherited).toBe(true);
    expect(a01.claim).toBe(nodes["1"].claim);
  });

  it("takes a card's title, caption, image and version from the reader data", () => {
    const b03 = nodes["card:B03"];
    const data = BOOK_CARDS.find((c) => c.id === "B03")!;
    expect(b03.title).toBe(data.title);
    expect(b03.caption).toBe(data.caption);
    expect(b03.image).toBe(data.image);
    expect(`${b03.status} ${b03.version}`).toBe(data.status);
    expect(b03.cards).toEqual([data]);
  });

  it("a node's cards are the cards of its subtree, in reading order", () => {
    expect(nodes["3.3"].cards.map((c) => c.id)).toEqual(["VI.01", "VI.02", "VI.03"]);
    expect(nodes["3"].cards.length).toBe(BOOK_CHAPTERS.filter((c) => c.number.startsWith("3.")).flatMap((c) => c.cards).length);
    expect(nodes["2"].cards.map((c) => c.id)).toEqual(["S01", "S02", "S03", "S04"]);
  });

  it("reads relations, resolves their targets and records the reverse side", () => {
    expect(nodes["3.4"].relations).toEqual([
      { kind: "supports", to: "3.1", label: "Business from first principles" },
      { kind: "supports", to: "3.2", label: "Choosing your client" },
    ]);
    expect(nodes["3.1"].relatedBy).toEqual(expect.arrayContaining([{ kind: "supports", from: "3.4" }, { kind: "supports", from: "5" }]));
    // A relation points at a node that exists.
    for (const n of Object.values(nodes)) for (const r of n.relations) expect(nodes[r.to], `${n.id} → ${r.to}`).toBeDefined();
  });

  it("keeps a chapter title that contains a colon whole", () => {
    expect(nodes["3"].title).toBe("Branch A, default: Unique Business");
    expect(nodes["3"].claim).toBe("Every business, even deep tech, is a relationship between people.");
    expect(nodes["4"].title).toBe("Branch B: Grow");
  });

  it("reads the block from BOOK.md only between its markers, and says so when they are gone", () => {
    expect(ideasBlock(bookMd).startsWith("- **The Book**")).toBe(true);
    expect(() => buildWizard("# Title · v0.1 (2026-01-01)\n")).toThrow(/ideas/);
    expect(() => bookVersion("# Title with no version\n")).toThrow(/version/);
  });

  it("fails loudly when BOOK.md and the reader data disagree", () => {
    const tiny: BookChapter[] = [{ number: "1", title: "One", depth: 1, coming: false, cards: [] }];
    const md = (body: string) => `# Book · v0.1 (2026-01-01)\n<!-- book:begin ideas (x) -->\n${body}\n<!-- book:end ideas -->\n`;
    const ok = "- **The Book**: A claim. *(draft)*\n  - **1** One: First claim.";
    const w = buildWizard(md(ok), tiny, "Tiny");
    expect(w.nodes["1"]).toMatchObject({ claim: "First claim.", claimStatus: "signed", parent: "book" });
    expect(w.nodes.book).toMatchObject({ title: "Tiny", claimStatus: "draft", version: "v0.1" });
    expect(() => buildWizard(md(`${ok}\n  - **2** Two: Another.`), tiny)).toThrow(/chapter 2/);
    expect(() => buildWizard(md("- **The Book**: A claim. *(draft)*"), tiny)).toThrow(/no line for chapter 1/);
    expect(() => buildWizard(md(`${ok}\n    - nonsense`), tiny)).toThrow(/unknown line/);
  });

  it("an idea whose card is not in the Book yet is kept, marked, with no card under it", () => {
    const tiny: BookChapter[] = [{ number: "1", title: "One", depth: 1, coming: false, cards: [] }];
    const md = `# Book · v0.1 (2026-01-01)\n<!-- book:begin ideas (x) -->\n- **The Book**: A. *(draft)*\n  - **1** One: B. *(draft)*\n    - idea of card Z01 (not in the book yet): A new thought\n<!-- book:end ideas -->\n`;
    const idea = buildWizard(md, tiny).nodes["idea:Z01"];
    expect(idea).toMatchObject({ level: "idea", claim: "A new thought", unpublished: true, parent: "1", children: [] });
    expect(idea.cards).toEqual([]);
  });

  it("splits a card status into its word and its version", () => {
    expect(splitStatus("draft v4")).toEqual({ status: "draft", version: "v4" });
    expect(splitStatus("approved v3.5")).toEqual({ status: "approved", version: "v3.5" });
    expect(splitStatus("to-make")).toEqual({ status: "to-make" });
  });
});
