import { describe, expect, it } from "vitest";
import { LISTING_NAME_MAX, SHOP_HEADLINE_MAX, SHOP_NAME_MAX, emptyDraft, parseDraft } from "@/lib/shopDraft";

describe("the shop draft (Phase A: on this device)", () => {
  it("an empty or unreadable store gives the empty draft: free with my AI, the other ways not offered", () => {
    for (const raw of [null, "", "{not json", "null", "[]"]) {
      expect(parseDraft(raw), String(raw)).toEqual(emptyDraft());
    }
    expect(emptyDraft()).toMatchObject({ name: "", price_ai: 0, price_author: null, price_container: null });
  });

  it("keeps what was saved and cuts text to the limits of editor.md §3 and §4", () => {
    const d = parseDraft(
      JSON.stringify({ name: "x".repeat(99), headline: "y".repeat(99), listing: "z".repeat(99), price_ai: 5, price_author: 55, price_container: 144 }),
    );
    expect(d.name).toHaveLength(SHOP_NAME_MAX);
    expect(d.headline).toHaveLength(SHOP_HEADLINE_MAX);
    expect(d.listing).toHaveLength(LISTING_NAME_MAX);
    expect([d.price_ai, d.price_author, d.price_container]).toEqual([5, 55, 144]);
  });

  it("a price that is not a whole number is dropped; the AI way falls back to free; a stored 555 is kept for the owner to move (rule 5)", () => {
    const d = parseDraft(JSON.stringify({ price_ai: "5", price_author: 1.5, price_container: 555 }));
    expect([d.price_ai, d.price_author, d.price_container]).toEqual([0, null, 555]);
  });
});
