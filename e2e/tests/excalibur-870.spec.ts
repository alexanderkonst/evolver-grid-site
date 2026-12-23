import { expect, test, type Locator } from "@playwright/test";
import { openGuest } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

// Check the painted surface near the top, where the sticky shell header can overlap.
async function expectUncovered(dialog: Locator) {
  await expect(dialog).toBeVisible();
  await expect.poll(() => dialog.evaluate((el) => {
    const { left, top, width } = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(left + width / 2, top + 16));
  })).toBe(true);
}

test("guest opens the closed Village hall and returns to its door", async ({ page, hasTouch }) => {
  await openGuest(page, "/ru/village");
  await expect(page.getByTestId("hall-pin")).toHaveAttribute("data-place-state", "closed");
  const rowDoor = page.getByTestId("hall-row").getByRole("button");
  const inRow = await rowDoor.isVisible();
  const door = inRow ? rowDoor : page.getByTestId("hall-door");
  await expect(door).toBeVisible();
  await expect(door).toContainText("Круг Экскалибура");
  if (inRow) {
    if (hasTouch) await door.tap();
    else await door.click();
  } else {
    // The map drifts continuously. Click the visible pin at its current position.
    const box = (await door.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    if (hasTouch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  }

  const hall = page.getByTestId("hall-dialog");
  await expectUncovered(hall);
  await expect(hall.getByText("Открывается, когда меч вынут")).toBeVisible();
  const signs = hall.locator('.vl-hall__sign[data-logged="false"]');
  await expect(signs).toHaveCount(4);
  for (const name of ["Моё", "Узнали", "Нужно", "Обмен"]) {
    await expect(signs.filter({ hasText: name })).toBeVisible();
  }
  await hall.getByRole("button", { name: "Закрыть" }).click();
  await expect(hall).toBeHidden();
  await expect(door).toBeFocused();
});

test("player sends five phrases with two saved signals", async ({ page }) => {
  await signInAsMock(page);
  const profile = { id: "profile", last_zog_snapshot_id: "snapshot", zone_of_genius_completed: true };
  const snapshot = { id: "snapshot", profile_id: profile.id, excalibur_data: {
    businessIdentity: { name: "Студия" }, essenceAnchor: { geniusAppleSeed: "Голос" },
    offer: { statement: "Помогаю говорить" }, idealClient: { profile: "Авторы" },
    transformationalPromise: { fromState: "Молчание", toState: "Голос" },
    channels: { primary: "Беседы" }, biggerArc: { vision: "Каждый услышан" },
  } };
  const signals = [
    { signal: "A", evidence: "Помогаю авторам найти голос" },
    { signal: "C", evidence: "Читатель спросил о занятиях" },
  ];
  await page.route("**/rest/v1/game_profiles?*", r => r.fulfill({ json: profile }));
  await page.route("**/rest/v1/zog_snapshots?*", r => r.fulfill({ json: snapshot }));
  await page.route("**/rest/v1/excalibur_signals?*", r => r.fulfill({ json: signals }));
  await page.route("**/rest/v1/excalibur_readiness?*", r =>
    r.fulfill({ json: r.request().method() === "GET" ? [] : r.request().postDataJSON() }));
  await page.route("**/functions/v1/send-excalibur-readiness", r => r.fulfill({ json: { sent: "first" } }));

  await page.goto("/ru/zone-of-genius/excalibur");
  await page.getByRole("button", { name: "Я готов вытащить меч" }).click();
  const rite = page.getByRole("dialog");
  for (const phrase of ["Слышу главное", "Голос внутри", "Пишущие люди", "От тишины к речи", "Я начал читать вслух"]) {
    await expectUncovered(rite);
    const field = rite.getByRole("textbox");
    await expect(field).toHaveCount(1);
    await expect(field).toHaveValue("");
    await field.fill(phrase);
    await rite.getByRole("button", { name: "Дальше" }).click();
  }
  await expectUncovered(rite);
  for (const key of ["A", "B", "C", "D"]) {
    const value = signals.find(s => s.signal === key)?.evidence ?? "";
    await expect(rite.locator(`[data-signal="${key}"] textarea`)).toHaveValue(value);
  }
  await rite.getByRole("button", { name: "Отправить" }).click();
  await expect(rite.getByRole("heading", { name: "Ожидайте ответа." })).toBeVisible();
});
