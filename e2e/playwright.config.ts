import { defineConfig, devices } from "@playwright/test";
import { BYPASS_STATE } from "./global-setup";

/**
 * QA as code (docs/templates/qa-pass.md).
 *
 * The suite checks a deployed URL: the PR's Vercel preview in CI, or a local dev server.
 *   PREVIEW_URL=https://<preview>.vercel.app npx playwright test
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test --project=phone
 *
 * Fixed viewports (qa-pass §2): desktop 1440x900, tablet 768x1024, phone 390x844, plus the same
 * desktop with `prefers-reduced-motion: reduce`. Guest view only: no sign-in, no submits.
 *
 * A Vercel preview behind Deployment Protection needs the "Protection Bypass for Automation"
 * secret in VERCEL_AUTOMATION_BYPASS_SECRET; without it the preview answers 401 and the run says so.
 */
const baseURL = (process.env.PREVIEW_URL ?? process.env.E2E_BASE_URL ?? "http://127.0.0.1:8080").replace(/\/$/, "");
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export default defineConfig({
  testDir: "./tests",
  outputDir: "./artifacts/test-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // One retry in CI for network jitter only; a layout assertion that fails twice is a real finding.
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [
    ["list"],
    ["json", { outputFile: "artifacts/report.json" }],
    ["html", { outputFolder: "artifacts/html-report", open: "never" }],
  ],
  // Preflight (global-setup.ts): fails the whole run once, naming the cause, if the preview sits behind
  // Vercel login; with the bypass secret it stores the bypass cookie that every spec then uses.
  globalSetup: "./global-setup.ts",
  use: {
    baseURL,
    trace: "retain-on-failure",
    // The cookie, not a header on every request: a header would also reach Supabase and other third parties.
    storageState: bypass ? BYPASS_STATE : undefined,
  },
  // crawl.spec.ts is ~600 page loads: it runs only as its own project (CRAWL=1), never in the four viewports.
  testIgnore: process.env.CRAWL === "1" ? undefined : /crawl\.spec\.ts/,
  projects: process.env.CRAWL === "1"
    ? [
        {
          name: "crawl",
          testMatch: /crawl\.spec\.ts/,
          timeout: 45_000,
          use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
        },
      ]
    : [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    {
      name: "tablet",
      use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 }, hasTouch: true },
    },
    {
      name: "phone",
      use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true },
    },
    {
      name: "reduced-motion",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" },
    },
    // #1022 (R34): measured village motion. The spec lives in ../tests and sets its own viewport (1280x800, 390x844)
    // and light; each test attaches a "motion" JSON row that scripts/village-motion-report.mjs turns into
    // docs/02-strategy/qa-layer-3/village-motion-measure.md. Chromium only.
    {
      name: "village-motion",
      testDir: "../tests",
      testMatch: /village-motion-measure\.spec\.ts/,
      timeout: 120_000,
      use: { ...devices["Desktop Chrome"] },
    },
    // #639: WebKit on an iPhone 15 for the Mission Discovery fixes (clipboard and layout differ there).
    // Scoped to its own spec so the rest of the suite keeps its four Chromium viewports.
    {
      name: "iphone15-webkit",
      testMatch: /mission-discovery-639\.spec\.ts/,
      use: { ...devices["iPhone 15"] },
    },
    // #656 (redo of #652): the biologic clock on iPads, WebKit, both orientations. Scoped to its own spec. The iPad (gen 7) descriptor is the 810×1080
    // screen of the iPad (gen 9) (this Playwright has no gen 9 descriptor).
    // #688: the Nature course page (videos only) runs on the same iPads. Same projects, one more spec.
    ...(["iPad Pro 11", "iPad Pro 11 landscape", "iPad (gen 7)", "iPad (gen 7) landscape"] as const).map((device) => ({
      name: `ipad-webkit: ${device}`,
      testMatch: /(clock-redo-656|nature-688)\.spec\.ts/,
      use: { ...devices[device] },
    })),
  ],
});
