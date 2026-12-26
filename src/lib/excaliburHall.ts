/**
 * The one closed hall on the Village map (roadmap Step 4, 4.5).
 *
 * Every building in the village keeps its own rule (src/data/villagePlaces.ts, src/lib/placeState.ts). The hall is
 * not one of those places: it is the Excalibur circle with Sasha, standing on the map from the first day, and its
 * door reads the player's own four signals from the 4.1 record (`excalibur_signals`). It opens when signal D
 * (Обмен) is logged, onto the same booking as 4.1 (src/data/excaliburBooking.ts).
 *
 * Pure helpers only, so they test without a database or a browser.
 */
import { SIGNAL_ORDER, copyFor, type SignalKey } from "@/data/excaliburSignalsCopy";
import { stoneView, type SignalRecord } from "@/lib/excaliburSignals";

export type HallLang = "en" | "ru" | "es";

/** The reader's language for the hall; English when unknown. */
export const hallLang = (language: string | null | undefined): HallLang => {
  const l = (language ?? "").toLowerCase().slice(0, 2);
  return l === "ru" || l === "es" ? l : "en";
};

/**
 * Where the hall stands on the map, % of the 1024×1024 map image (the same frame as the place pins): the arched terrace
 * between the Café and My AI, clear of the next-move card at 1280 and 1440 px and of every other label.
 */
export const HALL_SPOT = { x: 26, y: 50 } as const;

/** The Excalibur page, where the four signals are marked (4.1). */
export const EXCALIBUR_PAGE = "/zone-of-genius/excalibur";
/** The public stone and the two rites (R4g): a new player can look before signing in. */
export const STONE_PAGE = "/game/stone";
/** A guest signs in first, then lands on the Excalibur page (same `?redirect=` contract as RequireAuth). */
export const HALL_SIGN_IN_HREF = `/auth?redirect=${encodeURIComponent(EXCALIBUR_PAGE)}`;

export interface HallView {
  /** The door is open: signal D is logged. */
  open: boolean;
  /** Which of the four signals the player has logged. */
  marks: Record<SignalKey, boolean>;
}

/** The door from the player's rows: open with D, closed otherwise. A guest has no rows, so it is closed. */
export function hallView(rows: readonly Pick<SignalRecord, "signal">[]): HallView {
  const stone = stoneView(rows);
  return { open: stone.open.D, marks: stone.open };
}

/**
 * Signal names in Spanish. Russian and English come from the 4.1 record's own copy (src/data/excaliburSignalsCopy.ts);
 * the Spanish words are the ones the Uniqueness line already uses (src/lib/uniquenessLine.ts, node «excalibur»).
 */
const ES_NAMES: Record<SignalKey, string> = { A: "Mío", B: "Reconocido", C: "Pedido", D: "Intercambio" };

export const hallSignalName = (key: SignalKey, lang: HallLang): string =>
  lang === "es" ? ES_NAMES[key] : copyFor(lang).signals[key].name;

/** The letter on a signal's mark: А Б В Г in Russian (as on the stone), A B C D otherwise. */
export const hallLetter = (key: SignalKey, lang: HallLang): string => (lang === "ru" ? copyFor("ru").letters[key] : key);

export { SIGNAL_ORDER };
