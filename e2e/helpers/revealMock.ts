import type { Page, Route } from "@playwright/test";
import { signInAsMock } from "./signedIn";

/**
 * A signed-in player on the Top Talent reveal, every backend answer mocked (#605): the AI call returns a
 * fixed reveal, reads return the player's profile, writes are accepted and recorded. No network, no paid call.
 */

const PROFILE_ID = "00000000-0000-0000-0000-0000000000a1";
const SNAPSHOT_ID = "00000000-0000-0000-0000-0000000000b1";

export const APPLESEED = {
  bullseyeSentence: "I turn a founder's unfinished thoughts into a clear first move",
  vibrationalKey: { name: "Signal-to-Form Forging", tagline: "t", tagline_simple: "t" },
  threeLenses: { actions: [], primeDriver: "", primeDriver_meaning: "", archetype: "", archetype_meaning: "" },
  appreciatedFor: [],
  masteryStages: [],
  professionalActivities: [],
  rolesEnvironments: { asCreator: "", asCollaborator: "", asLeader: "" },
  flywheel_action: "x",
  topTalentProfile: {
    archetype_title: "Signal-to-Form Forging",
    core_pattern: "p",
    top_three_talents: ["Sensing the unspoken thought", "Softening the wound", "Blessing the threshold"],
    top_three_talents_compact: ["Sensing the unspoken", "Softening the wound", "Blessing the threshold"],
    how_genius_shows_up: "h",
    edge_and_traps: "e",
    top_shadow_one_sentence: "Giving so much clarity to others that I forget to ask for it myself",
    micro_quest: "Today, send your one-line offer to one person it fits.",
    next_potential: { title: "The Guide", line: "You hold the door for others." },
  },
};

export const PASTE = "I notice that people thank me when I help them say what they could not say. ".repeat(5);

export type Writes = { method: string; url: string; body: string }[];

/** A signed-in player, the AI answered, reads and writes accepted. `delayMs` holds the AI answer back. */
export async function mockBackend(page: Page, opts: { delayMs?: number } = {}): Promise<Writes> {
  const writes: Writes = [];
  await signInAsMock(page);
  await page.route(/\.supabase\.co\/rest\/v1\//, (route: Route) => {
    const req = route.request();
    const wantsObject = (req.headers()["accept"] ?? "").includes("vnd.pgrst.object");
    const url = req.url();
    if (/funnel_events/.test(url)) return route.abort("blockedbyclient");
    const row = /game_profiles/.test(url)
      ? { id: PROFILE_ID, user_id: "00000000-0000-0000-0000-000000000497", first_name: "Smoke", last_zog_snapshot_id: SNAPSHOT_ID, first_time_actions: {}, zone_of_genius_completed: false }
      : { id: SNAPSHOT_ID, profile_id: PROFILE_ID };
    if (req.method() !== "GET" && req.method() !== "HEAD") {
      writes.push({ method: req.method(), url, body: req.postData() ?? "" });
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(wantsObject ? row : [row]) });
    }
    if (/game_profiles|zog_snapshots/.test(url)) {
      // A first-time player: the profile exists; the result row exists only once the page has saved it.
      const saved = writes.some((w) => /zog_snapshots/.test(w.url));
      const none = /zog_snapshots/.test(url) && !saved;
      const body = none ? (wantsObject ? "null" : "[]") : JSON.stringify(wantsObject ? row : [row]);
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": none ? "*/0" : "0-0/1" }, body });
    }
    return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "*/0" }, body: wantsObject ? "null" : "[]" });
  });
  await page.route(/\/functions\/v1\/generate-appleseed/, async (route) => {
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs));
    await route.fulfill({ status: 200, contentType: "application/json", json: { appleseed: APPLESEED } });
  });
  return writes;
}

