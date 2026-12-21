/**
 * The Console's shared layer, as data: who made a step, and which modules are in the player's set.
 * Spec: docs/specs/console/visual-design-v0.md §6f (roadmap C2 authorship mark, C3 My set).
 * Pure and free of the network. Read-only: the Console has one module today, so there is nothing to
 * add or remove yet; a second module and Sasha's yes come first.
 *
 * Author and tier are read from the button records (`CONSOLE_BUTTONS`), so a button by another
 * author shows up here with no rewrite (console-v1.md, «Button format»).
 */
import { BUTTON_IDS, CONSOLE_BUTTONS, type ButtonId, type ConsoleButton } from "./phoenixChain";

/** Display names of authors, by the id the button record carries. An unknown id shows as written. */
const AUTHOR_NAMES: Record<string, string> = { evolver: "Evolver" };

export const authorName = (author: string): string => AUTHOR_NAMES[author] ?? author;

export type SetModule = {
  id: "phoenix";
  /** The steps of the module, in order. */
  steps: ButtonId[];
  author: string;
  /** «paid» when any step is paid. */
  tier: ConsoleButton["tier"];
};

/** The modules in the player's Console. Today one module holds all five buttons. */
export const mySet = (buttons: readonly ConsoleButton[] = CONSOLE_BUTTONS): SetModule[] => [
  {
    id: "phoenix",
    steps: [...BUTTON_IDS],
    author: buttons[0]?.author ?? "",
    tier: buttons.some((b) => b.tier === "paid") ? "paid" : "free",
  },
];
