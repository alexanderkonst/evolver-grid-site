import { dnaCopy, labels, doorNames } from "../../src/data/businessDnaCopy";
import { test, expect, type Locator } from "@playwright/test";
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
for (const lang of ["en", "ru", "es"] as const) {
  test(`${lang} profile gate, six drafts, review, comparison and Sasha's door`, async ({ page }, info) => {
    const prefix = lang === "en" ? "" : "/" + lang;
    const path = prefix + "/zone-of-genius/excalibur";
    const copy = dnaCopy[lang];
    const capture = async (name: string, target: Locator) => {
      await info.attach(lang + "-" + name, {
        body: await target.screenshot({ animations: "disabled" }),
        contentType: "image/png",
      });
    };
    test.setTimeout(90000);
    await signInAsMock(page);
    let complete = false,
      capped = true,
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
    const artifacts = {
      en: [
        "Coaching without scripts",
        "Finding a voice",
        "Quiet experts",
        "Rehearse a talk",
        "Speak in public",
        "Take the floor",
      ],
      ru: [
        "Коучинг без сценария",
        "Обрести голос",
        "Молчаливые эксперты",
        "Репетиция доклада",
        "Выступить публично",
        "Бери слово",
      ],
      es: [
        "Coaching sin guion",
        "Encontrar la voz",
        "Expertos callados",
        "Ensayar una charla",
        "Hablar en público",
        "Toma la palabra",
      ],
    }[lang];
    const line = { en: "Try a workshop", ru: "Попробуй практикум", es: "Prueba un taller" }[lang];
    const fields = { linkedin: "https://linkedin.com/in/test", page: "https://example.org", pasted: "x".repeat(200) };
    const dna = { ...fields, sources: Array(6).fill(["page"]), artifacts, scores: [5, 6, 7, 8, 9, 10] };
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
      if (complete && capped) return r.fulfill({ json: { state: "cap" } });
      const body = r.request().postDataJSON();
      if (body.action === "validate") {
        expect(body).toMatchObject(fields);
        return r.fulfill({ json: { ...fields, revision: "verified", state: "allowed" } });
      }
      if (body.action === "step") step++;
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
    await expect(card.getByRole("button", { name: copy.cap })).toBeDisabled();
    expect(step).toBe(0);
    capped = false;
    await page.reload();
    const build = card.getByRole("button", { name: copy.build });
    await expect(build).toBeDisabled();
    await card.getByLabel("LinkedIn URL").fill(fields.linkedin);
    await card.getByLabel(copy.page).fill(fields.page);
    await card.getByLabel(copy.pasted).fill(fields.pasted.slice(1));
    await expect(build).toBeDisabled();
    await card.getByLabel(copy.pasted).fill(fields.pasted);
    await expect(build).toBeEnabled();
    await capture("button", card);
    await build.click();
    await expect(card.locator("article")).toHaveCount(6);
    expect(step).toBe(7);
    for (const [i, label] of labels[lang].entries()) {
      await expect(card.locator("article").nth(i)).toContainText(label + " · " + dna.scores[i] + "/10");
    }
    await capture("results", card);
    await card.getByText(copy.send).click();
    await expect(card.getByText(copy.waiting)).toBeVisible();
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
                business_dna_runs: { ...dna, scores: [9, 8, 7, 6, 5, 4], status: "sent" },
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
    await admin.goto(prefix + "/admin/excalibur-readiness");
    await admin.getByText(copy.compare).click();
    await expect(admin.getByRole("table").locator("td")).toHaveCount(12);
    await expect(admin.getByRole("table").locator("td strong").first()).toHaveText("5/10");
    await expect(admin.getByRole("table").locator("td strong").nth(1)).toHaveText("9/10");
    await capture("compare", admin.getByRole("table"));
    const first = admin.getByTestId("readiness-row").first();
    await first.getByRole("button").first().click();
    await first.getByRole("combobox").selectOption("ai");
    await first.getByRole("textbox").fill(line);
    await first
      .getByRole("button", { name: { en: "Not yet", ru: "Пока нет", es: "Todavía no" }[lang], exact: true })
      .click();
    await expect(admin.getByTestId("given-verdict")).toBeVisible();
    await admin.close();
    await page.goto(path);
    await expect(page.getByText(copy.door + " · " + doorNames[lang][3])).toBeVisible();
    await expect(page.getByText(line)).toBeVisible();
    await capture("verdict", page.locator('[data-verdict="not_yet"]'));
  });
}
