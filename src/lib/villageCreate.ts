import { VILLAGE_MAP, VILLAGE_PLACES, type ElementKey, type VillagePlaceKey } from "@/data/villagePlaces";
import { LIGHT_FILES } from "@/lib/villageLight";
import { SHOP_HEADLINE_MAX } from "@/lib/shopDraft";

/**
 * A newly created village, slice 2 of roadmap row 8e: the data a village needs to open its map and its moon dial.
 * Source: docs/specs/village/create-schema.md (§5.3 places, §5.4 map, §5.5 moon dial, §6 birth, §8 invariants).
 *
 * A new village is a template instantiation, not a clone: places, pins, routes and lock rules are read from
 * `VILLAGE_PLACES`; the map is `VILLAGE_MAP`; the sky is the one real moon (`getVillageSky`), never stored here.
 * Like the shop draft (src/lib/shopDraft.ts) the record lives on this device only (localStorage) until a
 * migration exists; the schema's `supabase/` tables are a later slice. No user data is copied (V3), no payment (V8).
 */

export type VillageCreatorType = "player" | "collective" | "author";

/** The five main places every village is born with (create-schema §6 step 4; the set is Sasha's open choice (c), a guess). */
export const MAIN_PLACE_KEYS: readonly VillagePlaceKey[] = ["house", "oracle", "coworking", "academy", "workshop"];

/** Slugs that belong to the existing Village (V7). */
export const RESERVED_SLUGS: readonly string[] = ["main", "root", "default", "village"];

export const TEMPLATE_KEY = "digital-village-v1";
export const MAP_TEMPLATE_KEY = "digital-village-map-v1";

export const VILLAGE_NAME_MAX = 40;
export const VILLAGE_LINE_MAX = SHOP_HEADLINE_MAX;
export const SLUG_MIN = 3;
export const SLUG_MAX = 40;

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type VillagePlaceEntry = {
  place_key: VillagePlaceKey;
  element: ElementKey;
  enabled: boolean;
  is_main: boolean;
  route_ref: string;
  lock_rule_ref: "template";
  pin_x: number;
  pin_y: number;
  display_order: number;
};

export type VillageRecord = {
  slug: string;
  name: string;
  line: string | null;
  status: "active";
  template_key: typeof TEMPLATE_KEY;
  creator_type: VillageCreatorType;
  places: VillagePlaceEntry[];
  map: {
    template_key: typeof MAP_TEMPLATE_KEY;
    frame_width: number;
    frame_height: number;
    focus_x: number;
    focus_y: number;
    night_image: string;
    lights: typeof LIGHT_FILES;
    elements: ElementKey[];
  };
  moon_dial: {
    enabled: true;
    /** The one real moon for every village (V1): never a copy, never an offset. */
    sky_source: "shared";
    finish: "moonlit";
    be_do_enabled: true;
    events: [];
  };
  shop: {
    enabled: true;
    wing_slug: string;
    wing_name: string;
    default_skin: "lunar";
    ranking_mode: "daily_rotation";
  };
};

export type VillageInput = {
  name: string;
  slug?: string;
  line?: string | null;
  creator_type: VillageCreatorType;
};

export type VillageIssue = "name" | "slug" | "slug-reserved" | "line" | "creator";

/** «North Slope» → `north-slope`: lowercase a–z, 0–9 and single hyphens (schema §5.1). Other scripts fall away. */
export const slugFromName = (name: string): string =>
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, SLUG_MAX)
    .replace(/-+$/g, "");

/** What is wrong with the input, in the order the form shows it; empty = valid. */
export const villageIssues = (input: VillageInput): VillageIssue[] => {
  const issues: VillageIssue[] = [];
  const name = input.name.trim();
  if (name.length < 1 || name.length > VILLAGE_NAME_MAX) issues.push("name");
  const slug = input.slug ?? slugFromName(name);
  if (RESERVED_SLUGS.includes(slug)) issues.push("slug-reserved");
  else if (slug.length < SLUG_MIN || slug.length > SLUG_MAX || !SLUG_RE.test(slug)) issues.push("slug");
  if (input.line != null && input.line.length > VILLAGE_LINE_MAX) issues.push("line");
  if (!["player", "collective", "author"].includes(input.creator_type)) issues.push("creator");
  return issues;
};

/**
 * Births a village from the existing Village (create-schema §6 steps 1–7, without the database rows):
 * the five main places on, the rest off, the map and its lights from `VILLAGE_MAP`, the shared moon, an empty Shop wing.
 * Returns null when the input is not valid (see `villageIssues`).
 */
export const createVillage = (input: VillageInput): VillageRecord | null => {
  if (villageIssues(input).length > 0) return null;
  const name = input.name.trim();
  const slug = input.slug ?? slugFromName(name);
  const line = input.line?.trim() ? input.line.trim() : null;
  return {
    slug,
    name,
    line,
    status: "active",
    template_key: TEMPLATE_KEY,
    creator_type: input.creator_type,
    places: VILLAGE_PLACES.map((p, i) => ({
      place_key: p.key,
      element: p.element,
      enabled: MAIN_PLACE_KEYS.includes(p.key),
      is_main: MAIN_PLACE_KEYS.includes(p.key),
      route_ref: p.to,
      lock_rule_ref: "template" as const,
      pin_x: p.x,
      pin_y: p.y,
      display_order: i,
    })),
    map: {
      template_key: MAP_TEMPLATE_KEY,
      frame_width: VILLAGE_MAP.width,
      frame_height: VILLAGE_MAP.height,
      focus_x: VILLAGE_MAP.focus.x,
      focus_y: VILLAGE_MAP.focus.y,
      night_image: VILLAGE_MAP.image,
      lights: LIGHT_FILES,
      elements: ["ether", "air", "water", "fire", "earth"],
    },
    moon_dial: { enabled: true, sky_source: "shared", finish: "moonlit", be_do_enabled: true, events: [] },
    shop: { enabled: true, wing_slug: slug, wing_name: name, default_skin: "lunar", ranking_mode: "daily_rotation" },
  };
};

/** The places a village's map shows: the enabled ones, in their order. */
export const enabledPlaces = (v: VillageRecord): VillagePlaceEntry[] =>
  v.places.filter((p) => p.enabled).sort((a, b) => a.display_order - b.display_order);

/** Invariants V1, V2, V4 and V6 of create-schema §8 as one check; empty = the record keeps them. */
export const brokenInvariants = (v: VillageRecord): string[] => {
  const broken: string[] = [];
  if (v.moon_dial.sky_source !== "shared") broken.push("V1");
  const on = new Set(enabledPlaces(v).map((p) => p.place_key));
  if (!MAIN_PLACE_KEYS.every((k) => on.has(k))) broken.push("V2");
  const inFrame = (n: number) => Number.isFinite(n) && n >= 0 && n <= 100;
  if (
    v.map.frame_width !== 1024 ||
    v.map.frame_height !== 1024 ||
    !v.places.every((p) => inFrame(p.pin_x) && inFrame(p.pin_y))
  ) {
    broken.push("V4");
  }
  const byKey = new Map(VILLAGE_PLACES.map((p) => [p.key, p]));
  if (!v.places.every((p) => byKey.get(p.place_key)?.to === p.route_ref && p.lock_rule_ref === "template")) broken.push("V6");
  return broken;
};

/* ---- device-local store (Phase A, like shopDraft; no migration yet) ---- */

export const VILLAGES_KEY = "evolver.villages.v1";

/** Reads stored villages; anything unreadable or breaking an invariant is dropped, nothing else is lost. */
export const parseVillages = (raw: string | null): VillageRecord[] => {
  if (!raw) return [];
  try {
    const list = JSON.parse(raw) as unknown;
    if (!Array.isArray(list)) return [];
    return list.filter((v): v is VillageRecord => {
      if (!v || typeof v !== "object") return false;
      const r = v as VillageRecord;
      if (typeof r.slug !== "string" || typeof r.name !== "string" || !Array.isArray(r.places) || !r.map || !r.moon_dial) return false;
      try {
        return brokenInvariants(r).length === 0;
      } catch {
        return false;
      }
    });
  } catch {
    return [];
  }
};

export const loadVillages = (): VillageRecord[] => {
  try {
    return parseVillages(window.localStorage.getItem(VILLAGES_KEY));
  } catch {
    return [];
  }
};

export const loadVillage = (slug: string | undefined): VillageRecord | null =>
  (slug ? loadVillages().find((v) => v.slug === slug) : undefined) ?? null;

/** True when saved; false when the slug is taken or the device refused. */
export const saveVillage = (v: VillageRecord): boolean => {
  try {
    const all = loadVillages();
    if (all.some((x) => x.slug === v.slug)) return false;
    window.localStorage.setItem(VILLAGES_KEY, JSON.stringify([...all, v]));
    return true;
  } catch {
    return false;
  }
};
