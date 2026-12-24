const PREP_MAX_SELF = 2;
const CHEST_MIN_SELF = 4;
const CHEST_MIN_AI = 5;
const MOON_MS = 29.5 * 86_400_000;

export function chestDoor(self: number, ai: number) {
  if (self <= PREP_MAX_SELF) return "prep";
  if (self >= CHEST_MIN_SELF && ai >= CHEST_MIN_AI) return "open";
  // R35 threshold note: self 3 stays on the test path even with a familiar AI.
  return ai <= 3 ? "guided" : "faster";
}

export function expired(answeredAt: string, now = Date.now()) {
  return now - Date.parse(answeredAt) > MOON_MS;
}
