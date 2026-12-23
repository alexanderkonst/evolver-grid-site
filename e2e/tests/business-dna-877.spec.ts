import { test, expect } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";
import { cycleStartMs } from "../../src/modules/equilibrium/phasePlan";
import { ADMIN_EMAILS } from "../../src/lib/isAdmin";

const USER_ID = "00000000-0000-0000-0000-000000000497";
const PROFILE_ID = "00000000-0000-0000-0000-0000000000a1";
const SNAPSHOT_ID = "00000000-0000-0000-0000-0000000000b1";
const ISO = "2026-12-20T00:00:00Z";

const EXCALIBUR = {
  businessIdentity: { name: "Voice Back Studio", tagline: "Your voice, back in the room" },
  essenceAnchor: { geniusAppleSeed: "Signal-to-Form Forging", primeDriver: "Clarity", archetype: "The Guide" },
  offer: { statement: "I help silenced experts speak again.", form: "Session", deliverable: "One spoken page" },
  idealClient: { profile: "Experts who lost their voice", problem: "They stopped speaking", aha: "I can say it" },
  transformationalPromise: { fromState: "Silent", toState: "Heard", journey: "Three sessions" },
  channels: { primary: "Referrals", secondary: "Talks", hook: "Say it once" },
  biggerArc: { vision: "A world that listens", moonshot: "Every voice heard" },
};
const path = "/zone-of-genius/excalibur";
test("profile gate, six drafts, review, comparison and Sasha's door", async ({ page }) => {
  test.setTimeout(90000);
  await signInAsMock(page);
  let complete = false,
    step = 0,
    sent = false;
  const row = {
    id: "one",
    user_id: USER_ID,
    player_name: "Smoke",
    cycle_start: new Date(cycleStartMs(Date.now())).toISOString(),
    created_at: ISO,
    updated_at: ISO,
    edit_count: 0,
    notified_edit_count: 0,
    verdict: null,
    verdict_line: "",
    signal_a: "",
    signal_b: "",
    signal_c: "",
    signal_d: "",
    why_now: "",
    uniqueness: "Focus",
    myth: "Story",
    tribe: "Experts",
    shift: "Speak",
    crossing: "Practice",
  };
  const dna = { artifacts: ["Skill", "Story", "Client", "Path", "Change", "Promise"], scores: [5, 6, 7, 8, 9, 10] };
  await page.route("**/rest/v1/game_profiles?*", (r) =>
    r.fulfill({
      json: {
        id: PROFILE_ID,
        user_id: USER_ID,
        last_zog_snapshot_id: SNAPSHOT_ID,
        zone_of_genius_completed: complete,
        first_time_actions: {},
      },
    }),
  );
  await page.route("**/rest/v1/zog_snapshots?*", (r) =>
    r.fulfill({ json: { id: SNAPSHOT_ID, profile_id: PROFILE_ID, excalibur_data: EXCALIBUR } }),
  );
  await page.route("**/rest/v1/excalibur_readiness?*", (r) => r.fulfill({ json: [row] }));
  await page.route("**/functions/v1/generate-business-dna", (r) => {
    if (r.request().postDataJSON().action === "step") step++;
    return r.fulfill({
      json: !complete
        ? { state: "hidden" }
        : step >= 7
          ? { ...dna, state: sent ? "sent" : "ready" }
          : { state: step ? "drafting" : "allowed", step },
    });
  });
  await page.route("**/functions/v1/send-excalibur-readiness", (r) => {
    sent = r.request().postDataJSON().dna === true;
    return r.fulfill({ json: { sent: "dna" } });
  });
  const card = page.getByTestId("business-dna");
  const gate = page.waitForResponse("**/functions/v1/generate-business-dna");
  await page.goto(path);
  await gate;
  await expect(card).toHaveCount(0);
  complete = true;
  await page.reload();
  await card.getByRole("button", { name: /Build my business DNA/ }).click();
  await expect(card.locator("article")).toHaveCount(6);
  expect(step).toBe(7);
  await expect(card.getByText("Tagline (USP) · 10/10")).toBeVisible();
  await card.getByText("Send to Sasha for review").click();
  await expect(card.getByText("With Sasha for review")).toBeVisible();
  expect(sent).toBeTruthy();
  const admin = await page.context().newPage();
  await signInAsMock(admin, ADMIN_EMAILS[0]);
  await admin.route("**/rest/v1/excalibur_readiness?*", (r) =>
    r.fulfill({
      json: r.request().url().includes("business_dna_runs")
        ? [
            { ...row, business_dna_runs: { ...dna, status: "sent" } },
            {
              ...row,
              id: "two",
              user_id: "second",
              player_name: "Other",
              verdict: null,
              door: null,
              verdict_line: "",
              business_dna_runs: { ...dna, status: "sent" },
            },
          ]
        : [row],
    }),
  );
  await admin.route("**/functions/v1/send-excalibur-verdict", (r) => {
    const { door, line, verdict } = r.request().postDataJSON();
    Object.assign(row, { door, verdict_line: line, verdict, verdict_at: ISO });
    return r.fulfill({ json: { verdict, emailed: true } });
  });
  await admin.goto("/admin/excalibur-readiness");
  await admin.getByText("Compare business DNA").click();
  await expect(admin.getByRole("table").locator("td")).toHaveCount(12);
  const first = admin.getByTestId("readiness-row").first();
  await first.getByRole("button").first().click();
  await first.getByRole("combobox").selectOption("ai");
  await first.getByRole("textbox").fill("Try a workshop");
  await first.getByRole("button", { name: /Not yet/i }).click();
  await expect(admin.getByTestId("given-verdict")).toBeVisible();
  await admin.close();
  await page.goto(path);
  await expect(page.getByText("Next step · AI training")).toBeVisible();
  await expect(page.getByText("Try a workshop")).toBeVisible();
});
