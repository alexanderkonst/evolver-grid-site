/**
 * The Console dial: where the player stands on the five-button chain, as data.
 * Pure and free of the network. Spec: docs/specs/console/visual-design-v0.md §6 (slice 1).
 *
 * Three states, three shapes, so colour never carries the meaning alone:
 *   done    a lit, filled station (a card is in hand)
 *   current the one lit next move: ringed, and the needle points at it
 *   closed  a dashed hairline circle (opens when the card before it exists)
 */
import { BUTTON_IDS, type ButtonId, type ChainState } from "./phoenixChain";

export type StationState = "done" | "current" | "closed";
export type Station = { id: ButtonId; state: StationState };
export type DialModel = {
  stations: Station[];
  /** The button the needle points at: the first without a card; button 5 when the lap is whole. */
  current: ButtonId;
  /** How many cards are in hand. */
  done: number;
  /** All five cards exist: the survivor is ready to start the next lap. */
  complete: boolean;
};

export const dialModel = (chain: ChainState): DialModel => {
  const next = BUTTON_IDS.find((id) => !chain.cards[id]);
  const complete = next === undefined;
  const current: ButtonId = next ?? 5;
  const stations = BUTTON_IDS.map<Station>((id) => ({
    id,
    state: chain.cards[id] ? "done" : id === current ? "current" : "closed",
  }));
  return { stations, current, done: BUTTON_IDS.filter((id) => chain.cards[id]).length, complete };
};

/** Degrees clockwise from the top of the ring: station 1 at the top, then every 72°. */
export const stationAngle = (id: ButtonId): number => ((id - 1) * 360) / BUTTON_IDS.length;

/** Centre of a station on a ring of radius `r` around (cx, cy). */
export const stationPoint = (id: ButtonId, cx: number, cy: number, r: number): { x: number; y: number } => {
  const a = (stationAngle(id) * Math.PI) / 180;
  return { x: cx + r * Math.sin(a), y: cy - r * Math.cos(a) };
};
