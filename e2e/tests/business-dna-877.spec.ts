import { readFileSync } from "node:fs";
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
    const desktop = info.project.name === "desktop";
    if (desktop) await page.setViewportSize({ width: 1280, height: 900 });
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
    const fields = { linkedin: "https://linkedin.com/in/test", page: "https://example.org" };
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
    await page.route("**/functions/v1/generate-business-dna", async (r) => {
      if (complete && capped) return r.fulfill({ json: { state: "cap" } });
      const req = r.request();
      if (req.headers()["content-type"].includes("multipart/form-data")) {
        const data = await new Response(req.postDataBuffer(), { headers: req.headers() }).formData();
        const file = data.get("file") as File;
        expect(data.get("action")).toBe("validate");
        expect(data.get("page")).toBe(fields.page);
        expect(data.get("linkedin")).toBe(file.name === "profile.pdf" ? fields.linkedin : "");
        return r.fulfill({
          json: {
            ...fields,
            linkedin: data.get("linkedin"),
            filename: file.name,
            revision: file.name,
            state: "allowed",
          },
        });
      }
      const body = req.postDataJSON();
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
    await expect(card.locator("textarea")).toHaveCount(0);
    await expect(build).toBeDisabled();
    await expect(card.getByText(copy.open)).toHaveAttribute("href", "https://www.linkedin.com/in/me/");
    const pdf = new URL("../fixtures/profile.pdf", import.meta.url);
    if (desktop) {
      const transfer = await page.evaluateHandle(
        (bytes) => {
          const dt = new DataTransfer();
          dt.items.add(new File([new Uint8Array(bytes)], "profile.pdf", { type: "application/pdf" }));
          return dt;
        },
        [...readFileSync(pdf)],
      );
      await card.getByText(copy.upload, { exact: true }).dispatchEvent("drop", { dataTransfer: transfer });
    } else {
      await card.getByLabel(copy.upload).setInputFiles(pdf.pathname);
    }
    await expect(build).toBeEnabled();
    await capture("pdf", card);
    await card.getByLabel("LinkedIn URL").clear();
    await expect(build).toBeDisabled();
    const chooser = page.waitForEvent("filechooser");
    await card.getByText(copy.resume).click();
    await (await chooser).setFiles(new URL("../fixtures/resume.docx", import.meta.url).pathname);
    await expect(build).toBeEnabled();
    await capture("docx", card);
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
