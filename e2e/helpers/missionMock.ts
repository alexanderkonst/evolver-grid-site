import type { Page, Route } from "@playwright/test";
import { signInAsMock } from "./signedIn";
import { APPLESEED } from "./revealMock";

/**
 * A signed-in player on Mission Discovery (#640), every backend answer mocked: the profile has a saved
 * top talent + shadow and no mission yet; writes are accepted, recorded and (for the mission) read back.
 * No network. The step calls no AI of its own; any `generate-*` call is refused and recorded, and the
 * tests assert there were none.
 */

const PROFILE_ID = "00000000-0000-0000-0000-0000000000a1";
const SNAPSHOT_ID = "00000000-0000-0000-0000-0000000000b1";
const USER_ID = "00000000-0000-0000-0000-000000000497";
/** Without this the browser hides `content-range` from the page, and every `count: "exact"` read comes back null. */
const EXPOSE = { "access-control-expose-headers": "content-range" };

export type Write = { method: string; url: string; body: string };

export type MissionBackend = {
  writes: Write[];
  /** Calls to a paid `generate-*` edge function (must stay empty). */
  aiCalls: string[];
  /** The mission sentence written so far, if any. */
  savedMission: () => string | null;
};

export async function mockMissionBackend(page: Page): Promise<MissionBackend> {
  const writes: Write[] = [];
  const aiCalls: string[] = [];
  let mission: string | null = null;
  await signInAsMock(page);

  await page.route(/\/functions\/v1\/generate-/, (route: Route) => {
    aiCalls.push(route.request().url());
    return route.abort("blockedbyclient");
  });

  await page.route(/\.supabase\.co\/rest\/v1\//, (route: Route) => {
    const req = route.request();
    const url = req.url();
    const wantsObject = (req.headers()["accept"] ?? "").includes("vnd.pgrst.object");
    if (/funnel_events/.test(url)) return route.abort("blockedbyclient");
    const profile = () => ({
      id: PROFILE_ID,
      user_id: USER_ID,
      first_name: "Smoke",
      last_zog_snapshot_id: SNAPSHOT_ID,
      mission_statement: mission,
      mission_discovered_at: mission ? "2026-12-01T00:00:00.000Z" : null,
      first_time_actions: {},
      zone_of_genius_completed: true,
    });
    const snapshot = () => ({
      id: SNAPSHOT_ID,
      profile_id: PROFILE_ID,
      archetype_title: "Signal-to-Form Forging",
      appleseed_data: APPLESEED,
    });
    if (req.method() !== "GET" && req.method() !== "HEAD") {
      const body = req.postData() ?? "";
      writes.push({ method: req.method(), url, body });
      if (/game_profiles/.test(url)) {
        try {
          const parsed = JSON.parse(body);
          if (typeof parsed.mission_statement === "string") mission = parsed.mission_statement;
        } catch {
          /* not JSON: ignore */
        }
      }
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(wantsObject ? profile() : [profile()]) });
    }
    if (/game_profiles/.test(url)) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "content-range": "0-0/1", ...EXPOSE },
        body: JSON.stringify(wantsObject ? profile() : [profile()]),
      });
    }
    if (/zog_snapshots/.test(url)) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "content-range": "0-0/1", ...EXPOSE },
        body: JSON.stringify(wantsObject ? snapshot() : [snapshot()]),
      });
    }
    return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "*/0", ...EXPOSE }, body: wantsObject ? "null" : "[]" });
  });

  return { writes, aiCalls, savedMission: () => mission };
}
