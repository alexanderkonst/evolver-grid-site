/**
 * The shop's price ladder (docs/specs/shop/editor.md §10, docs/modules/prices-2026-12.md §1).
 *
 * Sasha, 2026-12-19 05:05 MST: «цифры ставим золотым сечением, то есть дроп даун с интеджер цифрами
 * в порядке fibonacci sequence». A price is a step of this list and nothing else: the field is a
 * select, there is no «other amount». The list ends at 6,765 until Sasha says otherwise (the ladder
 * itself goes on: 10,946, 17,711 …; scripts/button-chains.ts holds the long one for the registry).
 *
 * Pure and synchronous. The editor (src/pages/shop/ShopOpen.tsx) renders it; a server that stores a
 * listing must reject what `checkPrices` rejects (rule 1: one list for the editor, the registry and the checks).
 */

/** The twenty values of the dropdown, in order. */
export const PRICE_LADDER = [
  0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765,
] as const;

export type PriceStep = (typeof PRICE_LADDER)[number];

/** The three ways to take a module (docs/02-strategy/set-assembly.md, decision 3), in the order they are shown. */
export const PRICE_WAYS = ["ai", "author", "container"] as const;
export type PriceWay = (typeof PRICE_WAYS)[number];

/** The listing record's fields (editor.md §10, «Data»): an integer on the ladder, or null = the way is not offered. */
export type ListingPrices = {
  price_ai: number | null;
  price_author: number | null;
  price_container: number | null;
};

export const PRICE_FIELD: Record<PriceWay, keyof ListingPrices> = {
  ai: "price_ai",
  author: "price_author",
  container: "price_container",
};

/** Defaults (editor.md §10): the AI way is free; the other two are not offered until a step is chosen. */
export const DEFAULT_PRICES: ListingPrices = { price_ai: 0, price_author: null, price_container: null };

export const isPriceStep = (n: unknown): n is PriceStep =>
  typeof n === "number" && (PRICE_LADDER as readonly number[]).includes(n);

/** «Free» for 0, otherwise «$13» (thousands with a comma: «$1,597»). USD, one time. */
export const formatPrice = (n: number): string => (n === 0 ? "Free" : `$${n.toLocaleString("en-US")}`);

/**
 * One example of the ladder, shown on the Shop hall's first screen (roadmap row 8): a price on each way, all three on the
 * Fibonacci list and in the order of rule 2. The hall labels it an example; it is no shop's price (law S2: no invented shops).
 */
export const EXAMPLE_PRICES: Record<PriceWay, number> = { ai: 0, author: 55, container: 233 };

/** The option text of the dropdown: «Free (0)», «$1», «$13» … `free` is the reader's word for the first step. */
export const optionLabel = (n: PriceStep, free = "Free (0)"): string => (n === 0 ? free : formatPrice(n));

export type PriceProblem =
  | { ok: true }
  /** Rule 1: a value that is not on the ladder (e.g. 14, or a live 555). `field` is the one to change. */
  | { ok: false; reason: "off-ladder"; field: PriceWay }
  /** Rule 2: with my AI ≤ with me ≤ in my container. `field` is the one to change; `other` the one it clashes with. */
  | { ok: false; reason: "order"; field: PriceWay; other: PriceWay };

/**
 * Rules 1 and 2 of editor.md §10. A way that is not offered (null) takes no part in the order.
 * Off-ladder is checked first; then the order, naming the field the owner should change: the
 * higher way that sits below a lower one (the cheaper way holds, the dearer way moves).
 */
export const checkPrices = (p: ListingPrices): PriceProblem => {
  for (const way of PRICE_WAYS) {
    const v = p[PRICE_FIELD[way]];
    if (v !== null && !isPriceStep(v)) return { ok: false, reason: "off-ladder", field: way };
  }
  const offered = PRICE_WAYS.filter((w) => p[PRICE_FIELD[w]] !== null);
  for (let i = 1; i < offered.length; i += 1) {
    const lower = offered[i - 1];
    const higher = offered[i];
    if ((p[PRICE_FIELD[higher]] as number) < (p[PRICE_FIELD[lower]] as number)) {
      return { ok: false, reason: "order", field: higher, other: lower };
    }
  }
  return { ok: true };
};

/**
 * Rule 7: payment is not built. Until Sasha lifts the Stripe hold and 2027-01-05 passes, the shop shows
 * «Free» for the first way and «Opens after 5 January» for any paid way. The step is stored either way.
 */
export const PAYMENT_OPENS = "2027-01-05";

export const visitorPrice = (n: number | null, now: Date = new Date()): "not-offered" | "free" | "opens-later" | "price" => {
  if (n === null) return "not-offered";
  if (n === 0) return "free";
  return now < new Date(`${PAYMENT_OPENS}T00:00:00-07:00`) ? "opens-later" : "price";
};
