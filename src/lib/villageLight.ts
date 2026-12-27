/**
 * Village light of the day: the second layer of the map (docs/02-strategy/game_of_being_you.md §14.11a).
 *
 * The village is lit like the coast of San Pancho, in the player's own timezone and offline:
 * morning (sunrise → sunrise + 3 h), day (→ sunset − 2 h), golden hour (→ sunset + 30 min), night (otherwise).
 * Sunrise and sunset come from a small solar function (NOAA's series) fed by the device's timezone: the latitude
 * is a coarse per-zone value, the longitude is the zone's standard meridian. No network, no storage, no geolocation
 * prompt. When anything is unknown (no zone, polar day or night) the fallback is 06:30 / 18:30.
 *
 * Night keeps the current night map (`/game/village/map.webp`, the Lunar one under Lunar). The real moon phase sets
 * its sky in 8 levels (`moonLevel`, from `getVillageSky().illumination`, the app's one moon engine).
 */

export type LightOfDay = "morning" | "day" | "golden" | "night";

/** A valid `?light=` override for QA, or null when the URL should leave the local-time light alone. */
export const lightOverride = (search: string): LightOfDay | null => {
  const light = new URLSearchParams(search).get("light");
  return light === "morning" || light === "day" || light === "golden" || light === "night" ? light : null;
};

/** The three new renders, same 1024×1024 geometry as the night map. Night is not here: it is the current map. */
export const LIGHT_FILES = {
  morning: "/game/village/light/morning.webp",
  day: "/game/village/light/day.webp",
  golden: "/game/village/light/golden.webp",
} as const;

export const FALLBACK_SUNRISE_MIN = 6 * 60 + 30;
export const FALLBACK_SUNSET_MIN = 18 * 60 + 30;

const MORNING_LENGTH_MIN = 3 * 60;
const GOLDEN_BEFORE_SUNSET_MIN = 2 * 60;
const GOLDEN_AFTER_SUNSET_MIN = 30;
/** Re-check the light this often while the village is open. */
export const LIGHT_RECHECK_MS = 10 * 60 * 1000;

const DEG = Math.PI / 180;

/** Approximate latitude (°N) of well-known IANA zones: where most of their people live. */
const ZONE_LATITUDE: Record<string, number> = {
  "America/Mazatlan": 23.2,
  "America/Mexico_City": 19.4,
  "America/Tijuana": 32.5,
  "America/Cancun": 21.2,
  "America/Los_Angeles": 34,
  "America/Denver": 39.7,
  "America/Phoenix": 33.4,
  "America/Chicago": 41.9,
  "America/New_York": 40.7,
  "America/Toronto": 43.7,
  "America/Vancouver": 49.3,
  "America/Halifax": 44.6,
  "America/Bogota": 4.7,
  "America/Lima": -12,
  "America/Sao_Paulo": -23.5,
  "America/Argentina/Buenos_Aires": -34.6,
  "America/Santiago": -33.4,
  "America/Panama": 9,
  "America/Costa_Rica": 9.9,
  "America/Havana": 23.1,
  "Pacific/Honolulu": 21.3,
  "Europe/London": 51.5,
  "Europe/Dublin": 53.3,
  "Europe/Lisbon": 38.7,
  "Europe/Madrid": 40.4,
  "Europe/Paris": 48.9,
  "Europe/Berlin": 52.5,
  "Europe/Rome": 41.9,
  "Europe/Athens": 38,
  "Europe/Kyiv": 50.5,
  "Europe/Kiev": 50.5,
  "Europe/Minsk": 53.9,
  "Europe/Moscow": 55.8,
  "Europe/Istanbul": 41,
  "Asia/Dubai": 25.2,
  "Asia/Tbilisi": 41.7,
  "Asia/Yerevan": 40.2,
  "Asia/Almaty": 43.2,
  "Asia/Tashkent": 41.3,
  "Asia/Yekaterinburg": 56.8,
  "Asia/Novosibirsk": 55,
  "Asia/Kolkata": 22.6,
  "Asia/Bangkok": 13.8,
  "Asia/Singapore": 1.35,
  "Asia/Bali": -8.4,
  "Asia/Jakarta": -6.2,
  "Asia/Shanghai": 31.2,
  "Asia/Hong_Kong": 22.3,
  "Asia/Tokyo": 35.7,
  "Asia/Seoul": 37.6,
  "Asia/Jerusalem": 31.8,
  "Africa/Cairo": 30,
  "Africa/Lagos": 6.5,
  "Africa/Nairobi": -1.3,
  "Africa/Johannesburg": -26.2,
  "Australia/Sydney": -33.9,
  "Australia/Melbourne": -37.8,
  "Australia/Perth": -32,
  "Pacific/Auckland": -36.9,
};

/** One value per region, for a zone that is not in the table. */
const REGION_LATITUDE: Record<string, number> = {
  America: 30,
  Europe: 50,
  Asia: 30,
  Africa: 5,
  Australia: -30,
  Pacific: -15,
  Atlantic: 30,
  Indian: -10,
};

/** Latitude (°N, approximate) for an IANA zone name; null when there is no zone to go by. */
export const latitudeForZone = (zone: string | null | undefined): number | null => {
  if (!zone) return null;
  const exact = ZONE_LATITUDE[zone];
  if (exact !== undefined) return exact;
  const region = REGION_LATITUDE[zone.split("/")[0]];
  return region ?? null;
};

/**
 * Sunrise and sunset as minutes after local midnight (the clock on the wall, DST included), or null for
 * polar day / polar night. `offsetMin` is `Date#getTimezoneOffset()` at that date (minutes WEST of UTC);
 * `lon` is °E (negative west).
 */
export const sunTimes = (
  date: Date,
  lat: number,
  lon: number,
  offsetMin: number,
): { sunrise: number; sunset: number } | null => {
  // The local calendar day, read off the wall clock.
  const local = new Date(date.getTime() - offsetMin * 60_000);
  const dayStart = Date.UTC(local.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.floor((Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - dayStart) / 86_400_000);
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (12 - 12) / 24);
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);
  const cosHa = Math.cos(90.833 * DEG) / (Math.cos(lat * DEG) * Math.cos(decl)) - Math.tan(lat * DEG) * Math.tan(decl);
  if (cosHa > 1 || cosHa < -1) return null; // the sun never rises, or never sets
  const ha = Math.acos(cosHa) / DEG; // degrees
  const riseUtc = 720 - 4 * (lon + ha) - eqTime;
  const setUtc = 720 - 4 * (lon - ha) - eqTime;
  const toLocal = (utcMin: number) => (((utcMin - offsetMin) % 1440) + 1440) % 1440;
  const sunrise = toLocal(riseUtc);
  let sunset = toLocal(setUtc);
  if (sunset <= sunrise) sunset += 1440;
  return { sunrise, sunset };
};

export type LightOptions = {
  /** `getTimezoneOffset()` for the moment (minutes west of UTC). Default: the device's. */
  offsetMin?: number;
  /** The zone's offset without DST, same sign. Default: the larger of the device's January and July offsets. */
  stdOffsetMin?: number;
  /** °N. `null` = unknown, use the 06:30 / 18:30 fallback. Default: from the device's IANA zone. */
  lat?: number | null;
  /** °E. Default: the zone's standard meridian. */
  lon?: number;
};

const deviceZone = (): string | undefined => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
};

const deviceStdOffset = (date: Date): number => {
  const y = date.getFullYear();
  return Math.max(new Date(y, 0, 1).getTimezoneOffset(), new Date(y, 6, 1).getTimezoneOffset());
};

/** Which light the village is in at `date`, for the player's own zone. Pure and offline. */
export const lightOfDay = (date: Date = new Date(), opts: LightOptions = {}): LightOfDay => {
  const offsetMin = opts.offsetMin ?? date.getTimezoneOffset();
  const lat = opts.lat === undefined ? latitudeForZone(deviceZone()) : opts.lat;
  const stdOffsetMin = opts.stdOffsetMin ?? deviceStdOffset(date);
  const lon = opts.lon ?? -(stdOffsetMin / 60) * 15;
  const times = lat === null ? null : sunTimes(date, lat, lon, offsetMin);
  const sunrise = times?.sunrise ?? FALLBACK_SUNRISE_MIN;
  const sunset = times?.sunset ?? FALLBACK_SUNSET_MIN;

  // Minutes since local midnight; also tried one day later, for a sunset that runs past midnight.
  const minutes = ((((date.getTime() / 60_000 - offsetMin) % 1440) + 1440) % 1440);
  for (const m of [minutes, minutes + 1440]) {
    if (m >= sunrise && m < sunrise + MORNING_LENGTH_MIN) return "morning";
    if (m >= sunrise + MORNING_LENGTH_MIN && m < sunset - GOLDEN_BEFORE_SUNSET_MIN) return "day";
    if (m >= Math.max(sunrise + MORNING_LENGTH_MIN, sunset - GOLDEN_BEFORE_SUNSET_MIN) && m < sunset + GOLDEN_AFTER_SUNSET_MIN) return "golden";
  }
  return "night";
};

/** The real moon's brightness as 8 sky levels: 0 = new moon (darkest) … 7 = full moon. Input: lit fraction 0…1. */
export const moonLevel = (illumination: number): number => Math.min(7, Math.max(0, Math.round(illumination * 7)));
