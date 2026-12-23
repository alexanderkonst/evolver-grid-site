// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const backend = vi.hoisted(async () => {
  const { mockExcaliburSupabase } = await import("./mockExcaliburSupabase");
  return mockExcaliburSupabase();
});
vi.mock("@/integrations/supabase/client", async () => ({ supabase: (await backend).client }));
vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { language: "ru", resolvedLanguage: "ru" } }) }));

import ExcaliburStoneSection from "../ExcaliburStoneSection";

const phrases = [
  ["В чём твоя уникальность?", "Я помогаю людям услышать себя"],
  ["Во что ты веришь вразрез с общепринятым?", "Тихий голос тоже меняет мир"],
  ["Кто твой идеальный клиент?", "Человек, который ищет своё дело"],
  ["Какой сдвиг ты даёшь человеку?", "Был растерян, стал уверен"],
  ["Какой переход ты сам прошёл?", "Я перешёл от молчания к своему голосу"],
] as const;

beforeEach(async () => {
  const db = await backend;
  db.reset();
  vi.spyOn(Date, "now").mockImplementation(() => Date.parse(db.state.now));
  db.state.tables.excalibur_signals = [
    db.signal("A", "Я помогаю людям услышать себя"),
    db.signal("C", "Один человек попросил встречу"),
    db.signal("B", "Чужой ответ", "other-player"),
  ];
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const open = async (name: string) => {
  const button = await screen.findByRole("button", { name });
  await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
  fireEvent.click(button);
};
const fillFive = (editing = false) => {
  for (const [question, phrase] of phrases) {
    const input = screen.getByRole("textbox", { name: question });
    if (editing) expect((input as HTMLTextAreaElement).value).toBe(phrase);
    else expect((screen.getByRole("button", { name: "Дальше" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(input, { target: { value: editing ? `${phrase} теперь` : phrase } });
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
  }
};

describe("roadmap 4.1 readiness with persisted mocked Supabase rows", () => {
  it("prefills two own signals, sends five phrases, then edits that same readiness after reopening in the same moon", async () => {
    const db = await backend;
    const firstVisit = render(<ExcaliburStoneSection />);
    await open("Я готов вытащить меч");
    fillFive();
    expect((screen.getByLabelText("Моё · Твоё предложение одним дыханием") as HTMLTextAreaElement).value).toBe("Я помогаю людям услышать себя");
    expect((screen.getByLabelText("Нужно · Кто попросил и о чём") as HTMLTextAreaElement).value).toBe("Один человек попросил встречу");
    expect((screen.getByLabelText("Узнали · Кто узнал в этом тебя и что сказал") as HTMLTextAreaElement).value).toBe("");
    expect((screen.getByLabelText("Обмен · Какой обмен уже случился") as HTMLTextAreaElement).value).toBe("");
    fireEvent.change(screen.getByLabelText("Почему ты готов сейчас?"), { target: { value: "Я готов встретиться" } });
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));
    expect(await within(screen.getByRole("dialog")).findByText("Ожидайте ответа.", { exact: true })).toBeTruthy();
    expect(db.state.tables.excalibur_readiness).toHaveLength(1);
    const original = { ...db.state.tables.excalibur_readiness[0] };
    expect(original).toMatchObject({
      user_id: "test-player", uniqueness: phrases[0][1], myth: phrases[1][1], tribe: phrases[2][1],
      shift: phrases[3][1], crossing: phrases[4][1], signal_a: "Я помогаю людям услышать себя",
      signal_b: "", signal_c: "Один человек попросил встречу", signal_d: "", why_now: "Я готов встретиться",
    });
    firstVisit.unmount();

    // A later visit, not just the component's in-memory saved state; still the same lunar cycle.
    db.state.now = "2026-12-23T11:00:00.000Z";
    render(<ExcaliburStoneSection />);
    await open("Изменить ответы");
    fillFive(true);
    expect((screen.getByLabelText("Почему ты готов сейчас?") as HTMLTextAreaElement).value).toBe("Я готов встретиться");
    fireEvent.change(screen.getByLabelText("Нужно · Кто попросил и о чём"), { target: { value: "Теперь двое попросили встречу" } });
    fireEvent.change(screen.getByLabelText("Почему ты готов сейчас?"), { target: { value: "Встреча уже назначена" } });
    fireEvent.click(screen.getByRole("button", { name: "Сохранить изменения" }));
    expect(await within(screen.getByRole("dialog")).findByText("Ожидайте ответа.", { exact: true })).toBeTruthy();
    expect(db.state.tables.excalibur_readiness).toHaveLength(1);
    expect(db.state.tables.excalibur_readiness[0]).toMatchObject({
      id: original.id, cycle_start: original.cycle_start, created_at: original.created_at, edit_count: 1,
      uniqueness: `${phrases[0][1]} теперь`, myth: `${phrases[1][1]} теперь`, tribe: `${phrases[2][1]} теперь`,
      shift: `${phrases[3][1]} теперь`, crossing: `${phrases[4][1]} теперь`,
      signal_a: original.signal_a, signal_c: "Теперь двое попросили встречу", why_now: "Встреча уже назначена",
    });
    // The fake's uniqueness must not hide a wrong client write: both calls explicitly use player + moon.
    expect(db.state.writes.map(({ table, row, onConflict }) => [table, row.user_id, row.cycle_start, onConflict])).toEqual([
      ["excalibur_readiness", "test-player", original.cycle_start, "user_id,cycle_start"],
      ["excalibur_readiness", "test-player", original.cycle_start, "user_id,cycle_start"],
    ]);
    // The notice is mocked, so no server updates notified_edit_count: reopening retries it once.
    expect(db.client.functions.invoke).toHaveBeenCalledTimes(3);
    expect(db.client.functions.invoke).toHaveBeenLastCalledWith("send-excalibur-readiness", {
      body: { cycle_start: original.cycle_start, lang: "ru" },
    });
  });
});