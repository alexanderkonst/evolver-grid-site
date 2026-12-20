import { DEFAULT_PRICES, type ListingPrices } from "@/lib/shopPrices";

/**
 * The shop draft (docs/specs/shop/editor.md §8, Phase A: no storage host yet). It lives on this device
 * only (localStorage), never leaves it, and needs no migration. Phase B moves it to the shop's record.
 */
export type ShopDraft = {
  name: string;
  headline: string;
  listing: string;
  /** The listing card's three lines (roadmap row 22): For whom, How it works, The shift (rule 11). */
  forWhom: string;
  how: string;
  shift: string;
} & ListingPrices;

/** Limits from editor.md §3 and §4. */
export const SHOP_NAME_MAX = 32;
export const SHOP_HEADLINE_MAX = 70;
export const LISTING_NAME_MAX = 48;
/** The three lines of the listing card: one short line each (docs/specs/shop/concept.md law L9). */
export const FOR_WHOM_MAX = 90;
export const HOW_MAX = 100;
export const SHIFT_MAX = 170;

export const SHOP_DRAFT_KEY = "evolver.shop.draft.v1";

export const emptyDraft = (): ShopDraft => ({ name: "", headline: "", listing: "", forWhom: "", how: "", shift: "", ...DEFAULT_PRICES });

const asText = (v: unknown, max: number): string => (typeof v === "string" ? v.slice(0, max) : "");
const asPrice = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) && v >= 0 ? v : null);

/** Reads a stored draft; anything unreadable gives the empty draft. A stored price is kept as it is, even off the ladder (rule 5). */
export const parseDraft = (raw: string | null): ShopDraft => {
  if (!raw) return emptyDraft();
  try {
    const o = JSON.parse(raw) as Record<string, unknown>;
    return {
      name: asText(o.name, SHOP_NAME_MAX),
      headline: asText(o.headline, SHOP_HEADLINE_MAX),
      listing: asText(o.listing, LISTING_NAME_MAX),
      // Drafts saved before row 22 have no three lines: they read as empty, nothing is lost.
      forWhom: asText(o.forWhom, FOR_WHOM_MAX),
      how: asText(o.how, HOW_MAX),
      shift: asText(o.shift, SHIFT_MAX),
      // The AI way is always offered (free by default).
      price_ai: asPrice(o.price_ai) ?? 0,
      price_author: asPrice(o.price_author),
      price_container: asPrice(o.price_container),
    };
  } catch {
    return emptyDraft();
  }
};

export const loadDraft = (): ShopDraft => {
  try {
    return parseDraft(window.localStorage.getItem(SHOP_DRAFT_KEY));
  } catch {
    return emptyDraft();
  }
};

/** True when saved; false when the device refused (private mode, full): the page says so in one sentence. */
export const saveDraft = (d: ShopDraft): boolean => {
  try {
    window.localStorage.setItem(SHOP_DRAFT_KEY, JSON.stringify(d));
    return true;
  } catch {
    return false;
  }
};
