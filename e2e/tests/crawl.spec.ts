import { expect, test, type Page } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";
import { concretise, hasRoute, readRoutes, readSrcLinks } from "../helpers/routes";

/**
 * Issue #606 Part B1: the broken-links crawler.
 *   1. Source check: every internal link written in src/ resolves to a route in App.tsx (nesting read, :params and
 *      ${...} handled). No browser.
 *   2. Browser crawl: every route in App.tsx, as a guest and as a signed-in player (mocked session, backend stubbed:
 *      qa-pass §3, no writes, no paid calls). Fails on the 404 page, an uncaught error, a console error.
 *   3. Every `<a href>` a page renders resolves to a route.
 *
 *   CRAWL=1 PREVIEW_URL=http://127.0.0.1:8080 npx playwright test --project=crawl
 * The `crawl` project exists only with CRAWL=1: it is ~600 page loads and runs in its own CI job (workflow/qa-crawl.yml).
 */

const routes = readRoutes();

test("B1.1 · every internal link in src/ has a route", () => {
  const bad = new Map<string, string[]>();
  for (const l of readSrcLinks()) {
    if (!hasRoute(routes, l.href)) bad.set(l.href, [...(bad.get(l.href) ?? []), `${l.file}:${l.line}`]);
  }
  const report = [...bad].map(([href, at]) => `${href}  ←  ${at.join(", ")}`);
  expect(report, "internal links with no matching route in src/App.tsx (they land on the 404 page)").toEqual([]);
});

// The 404 page is the one MoonNotice with the eyebrow «404» (src/pages/NotFound.tsx).
const NOT_FOUND = /This page is not in the village/;

// A failed request is the backend refusing the stub or the host being offline, not a bug in the page.
const NOISE = [
  /Failed to load resource/i,
  /net::ERR_/i,
  /\bCORS\b|Access-Control/i,
  /supabase\.co/i,
  /Failed to fetch|NetworkError|Load failed/i,
  /fonts\.(googleapis|gstatic)\.com/i,
  /ResizeObserver loop/i,
  /AuthSessionMissingError|Auth session missing/i,
];

// Sample values stand in for :params; such a route may honestly answer «no such item», so only a crash counts there.
const targets = [...new Set(routes.filter((r) => r.pattern !== "*" && r.hasElement && !r.redirectTo).map((r) => r.pattern))]
  .filter((p) => !/karime\/bluelotus/.test(p))
  .sort();

for (const view of ["guest", "signed in"] as const) {
  test.describe(`B1.2 · crawl, ${view}`, () => {
    for (const pattern of targets) {
      test(`${pattern}`, async ({ page }) => {
        const url = concretise(pattern);
        const hasParam = /:/.test(pattern);
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(`uncaught: ${e.message}`));
        page.on("console", (m) => {
          if (m.type() !== "error") return;
          const text = m.text();
          if (!NOISE.some((n) => n.test(text) || n.test(m.location().url ?? ""))) errors.push(`console.error: ${text.slice(0, 300)}`);
        });
        // Nothing leaves the machine: an edge function or a write is refused (a guest has no session to write with).
        if (view === "signed in") await signInAsMock(page);
        else {
          await page.route(/\/functions\/v1\//, (r) => r.abort("blockedbyclient"));
          await page.route(/\.supabase\.co\/rest\/v1\//, (r) =>
            ["GET", "HEAD"].includes(r.request().method()) ? r.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "*/0" }, body: "[]" }) : r.abort("blockedbyclient"),
          );
        }
        const res = await page.goto(url, { waitUntil: "domcontentloaded" });
        expect.soft(res?.status(), `${url} should answer 200`).toBeLessThan(400);
        // Let lazy chunks, the session read and one redirect settle.
        await page.waitForLoadState("load").catch(() => {});
        await page.waitForTimeout(1200);

        if (!hasParam) {
          expect.soft(await page.getByText(NOT_FOUND).count(), `${url} (${view}) shows the 404 page; landed on ${new URL(page.url()).pathname}`).toBe(0);
        }
        expect.soft(errors, `${url} (${view}): uncaught or console errors`).toEqual([]);

        // B1.3: every link this page renders goes somewhere.
        const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") ?? ""));
        const dead = [...new Set(hrefs)]
          .filter((h) => h.startsWith("/") && !h.startsWith("//"))
          .map((h) => h.split(/[?#]/)[0].replace(/\/$/, ""))
          .filter((h) => h && !/\.[a-z0-9]{2,5}$/i.test(h) && !/^\/(karime|equilibrium|ignite|api|assets|images)\b/.test(h))
          .filter((h) => !hasRoute(routes, h));
        expect.soft(dead, `${url} (${view}) renders links with no route`).toEqual([]);
      });
    }
  });
}
