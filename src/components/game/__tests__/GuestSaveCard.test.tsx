// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { createInstance } from "i18next";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { signInWithOtp: vi.fn() } } }));

import GuestSaveCard from "@/components/game/GuestSaveCard";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

const show = async (lng: "ru" | "es", res: object) => {
  const i18n = createInstance();
  await i18n.use(initReactI18next).init({
    lng,
    resources: { [lng]: { common: res } },
    defaultNS: "common",
    ns: ["common"],
    interpolation: { escapeValue: false },
  });
  render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <GuestSaveCard next="/game/journey/quest/webinar" />
      </MemoryRouter>
    </I18nextProvider>,
  );
};

describe("GuestSaveCard after J8 «Yes» (row 27)", () => {
  afterEach(cleanup);

  it("speaks Russian: title, field, Save and «Not now»", async () => {
    await show("ru", ru);
    expect(screen.getByRole("heading", { name: "Сохрани своего персонажа" })).toBeTruthy();
    expect(screen.getByLabelText("Твоя почта")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Сохранить" })).toBeTruthy();
    expect(screen.getByText("Не сейчас, назад в деревню")).toBeTruthy();
    expect(screen.queryByText("Save your character")).toBeNull();
  });

  it("speaks Spanish: title, field, Save and «Not now»", async () => {
    await show("es", es);
    expect(screen.getByRole("heading", { name: "Guarda tu personaje" })).toBeTruthy();
    expect(screen.getByLabelText("Tu correo")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Guardar" })).toBeTruthy();
    expect(screen.getByText("Ahora no, volver a la aldea")).toBeTruthy();
  });
});
