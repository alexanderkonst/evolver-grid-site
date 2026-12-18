/** Pure helpers for the holomap mandala view (holomap presentation etalon v0.4). */
export type HmStage = { n: number; name: string; center?: string; voice?: string };
export type Holomap = {
  id: string;
  title: string;
  one_line: string;
  number: number;
  lens_type: string;
  cycle: string;
  parent?: string;
  stages: HmStage[];
  aspects: string[];
  cells: Record<string, string[]>;
  shifts?: Record<string, string[]>;
  groups?: { name: string; aspects: string[] }[];
};

/** Point on a circle, segment i of n, starting at 12 o'clock, clockwise. */
export function segmentPoint(i: number, n: number, r: number, cx = 0, cy = 0) {
  const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(n, 1);
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

/** SVG path for wedge i of n between radii r0 and r1. */
export function wedgePath(i: number, n: number, r0: number, r1: number) {
  if (n <= 1) return `M ${-r1} 0 A ${r1} ${r1} 0 1 0 ${r1} 0 A ${r1} ${r1} 0 1 0 ${-r1} 0 Z`;
  const a0 = -Math.PI / 2 + (2 * Math.PI * i) / n;
  const a1 = -Math.PI / 2 + (2 * Math.PI * (i + 1)) / n;
  const p = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 ${large} 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 ${large} 0 ${p(r0, a0)} Z`;
}

/** The transition from stage k to k+1 for one aspect: the shift text if the map has it, else the two cells. */
export function transitionOf(m: Holomap, aspect: string, k: number) {
  const from = m.cells[aspect]?.[k] ?? "";
  const to = m.cells[aspect]?.[k + 1] ?? "";
  const shift = m.shifts?.[aspect]?.[k] ?? "";
  return { from, to, shift };
}

export type Shock = { between: [number, number]; name: string; meaning: string };

/** Index (0-based) of the boundary after which a shock sits, for stage numbers given 1-based. */
export function shockBoundaries(shocks: Shock[] | undefined): { after: number; shock: Shock }[] {
  return (shocks ?? []).map((s) => ({ after: s.between[0] - 1, shock: s }));
}

/** Children of a map: other maps whose parent is this id. */
export function childrenOf<T extends { id: string; parent?: string }>(all: T[], id: string): T[] {
  return all.filter((m) => m.parent === id);
}

/** The 11 steps of the staged reveal (holomap presentation etalon). */
export const REVEAL_STEPS = [
  "Name",
  "Whole map",
  "The stages",
  "The aspects",
  "How to use it",
  "Your center of gravity",
  "Where you grow from, where you grow to",
  "Your phase, every aspect",
  "Bottleneck and driver",
  "Zoom in on both",
  "The transition",
] as const;

const ADDR_KEY = "holomap-address-v1";
export type Address = { stage: number; lag?: string; lead?: string };
export function readAddresses(store: Pick<Storage, "getItem"> | null): Record<string, Address> {
  try {
    return JSON.parse(store?.getItem(ADDR_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}
export function writeAddress(store: Pick<Storage, "getItem" | "setItem"> | null, id: string, a: Address) {
  const all = readAddresses(store);
  all[id] = a;
  store?.setItem(ADDR_KEY, JSON.stringify(all));
  return all;
}
