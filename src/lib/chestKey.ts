export const chestPaths = {
  preparation: "/grow/activate-your-dormant-potential",
  guided: "/zone-of-genius/assessment",
  faster: "/zone-of-genius/entry?mode=faster",
  open: null,
};

const PREP_MAX_SELF = 2;
const CHEST_MIN_SELF = 4;
const CHEST_MIN_AI = 5;

export function chestDoor(self: number, ai: number): keyof typeof chestPaths {
  if (self <= PREP_MAX_SELF) return "preparation";
  if (self >= CHEST_MIN_SELF && ai >= CHEST_MIN_AI) return "open";
  // Self 3 still benefits from the test, even with a familiar AI.
  return ai < 4 ? "guided" : "faster";
}

export function chestKeyExpired(answeredAt: string, now = Date.now()) {
  return now - Date.parse(answeredAt) > 29.5 * 86_400_000;
}
