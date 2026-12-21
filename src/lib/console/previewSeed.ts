/**
 * A sample Phoenix chain for the public Console preview (`/console/preview`, roadmap row 9, judge 2026-12-21).
 * A tester or a first-time visitor sees the authorship mark and the rite without sending a message to the
 * model. The sample is plain text written for the preview, never a player's own result, and it is written
 * only into an empty guest chain (a guest cannot call the model, so a guest chain is never real).
 */
import { emptyChain, readChain, writeChain, type CardRecord, type ChainState } from "./phoenixChain";

const AT = "2026-12-21T00:00:00.000Z";

export const PREVIEW_CHAIN: ChainState = (() => {
  const c = emptyChain(new Date(AT));
  const rec = (data: CardRecord["data"], full: string): CardRecord => ({ data, full, at: AT });
  c.cards[1] = rec(
    { goal: "Sample: launch a first paid cohort.", why: ["Sample reason one.", "Sample reason two.", "Sample reason three."], notThis: "Not a content calendar." },
    "Sample text. This card is an example for the preview, not your result.",
  );
  c.cards[2] = rec(
    {
      case: "Sample: a cohort is the shortest path from skill to income.",
      risks: ["No audience", "Too much scope", "Price too low"],
      mistakes: [
        { mistake: "Sample mistake one", sign: "Sample sign one" },
        { mistake: "Sample mistake two", sign: "Sample sign two" },
        { mistake: "Sample mistake three", sign: "Sample sign three" },
      ],
    },
    "Sample text. This card is an example for the preview, not your result.",
  );
  return c;
})();

/** Seeds the guest chain once, only when it holds no card. Returns true when it wrote the sample. */
export const seedPreviewChain = (): boolean => {
  const now = readChain(null);
  if (Object.keys(now.cards).length > 0) return false;
  writeChain(null, PREVIEW_CHAIN);
  return true;
};
