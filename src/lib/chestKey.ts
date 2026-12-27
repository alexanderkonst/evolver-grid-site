const CHEST_MIN_SELF = 4;
const CHEST_MIN_AI = 5;
const MOON_MS = 29.5 * 86_400_000;

export function chestDoor(self: number, ai: number) {
  if (self < CHEST_MIN_SELF) return "prep";
  if (ai >= CHEST_MIN_AI) return "open";
  return ai <= 3 ? "guided" : "faster";
}

export function expired(answeredAt: string, now = Date.now()) {
  return now - Date.parse(answeredAt) >= MOON_MS;
}

/** The day the chest asks the two questions again: one moon after the saved answers. */
export function reopensOn(answeredAt: string) {
  return new Date(Date.parse(answeredAt) + MOON_MS);
}
