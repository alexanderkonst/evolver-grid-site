import { useState } from "react";
// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

/**
 * Roadmap 4.5: one closed hall on the Village map. A new player (guest or signed in) sees it closed on day one;
 * its door says «Открывается, когда меч вынут» and shows the four signals with the player's own state; once D is
 * logged the door opens onto the same booking as 4.1. Plain words, no points, no confetti.
 */

const LOCALES = { en, ru, es } as const;
let lang: keyof typeof LOCALES = "en";
const lookup = (key: string): string | undefined => {
  let node: unknown = LOCALES[lang];
  for (const part of key.split(".")) node = (node as Record<string, unknown> | undefined)?.[part];
  return typeof node === "string" ? node : undefined;
};
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: { defaultValue?: string }) => lookup(key) ?? opts?.defaultValue ?? key,
    i18n: { language: lang, resolvedLanguage: lang },
  }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import { EXCALIBUR_BOOKING_HREF } from "@/data/excaliburBooking";
import { ExcaliburHallDoor, ExcaliburHallPin, ExcaliburHallRow, type HallState } from "@/components/game/ExcaliburHall";
import { hallView } from "@/lib/excaliburHall";

afterEach(() => {
  cleanup();
  lang = "en";
});

const hall = (signals: string[], over: Partial<HallState> = {}): HallState => ({
  status: "ready",
  view: hallView(signals.map((signal) => ({ signal })) as never),
  signedIn: true,
  reload: () => {},
  ...over,
});

const renderDoor = (state: HallState) =>
  render(
    <MemoryRouter>
      <ExcaliburHallDoor hall={state} open onOpenChange={() => {}} />
    </MemoryRouter>,
  );

const signalRows = () => within(screen.getByRole("list", { name: /signal|сигнал|señal/i })).getAllByRole("listitem");

describe("the hall on the map", () => {
  it("reads closed for a guest on day one, and its door is still a button that opens a dialog (judge FAIL #4)", () => {
    const onOpen = vi.fn();
    render(
      <ul>
        <ExcaliburHallPin hall={hall([], { signedIn: false })} mobile={false} onOpen={onOpen} />
      </ul>,
    );
    const pin = screen.getByTestId("hall-pin");
    expect(pin.getAttribute("data-place-state")).toBe("closed");
    const door = screen.getByRole("button", { name: /Excalibur circle/ });
    expect(door.getAttribute("aria-haspopup")).toBe("dialog");
    expect(door.textContent).toContain("Closed");
    expect(door.textContent).not.toMatch(/\bOpen\b/);
    fireEvent.click(door);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["en", "Closed", /\bOpen\b/],
    ["ru", "Закрыто", /Открыто/],
    ["es", "Cerrado", /Abierto/],
  ] as const)("the chip never says open while the door says «opens when the sword is drawn» (%s)", (l, closedWord, openWord) => {
    lang = l;
    for (const signals of [[], ["A"], ["A", "B", "C"]]) {
      const { unmount } = render(
        <ul>
          <ExcaliburHallPin hall={hall(signals)} mobile={false} onOpen={() => {}} />
          <ExcaliburHallRow hall={hall(signals)} onOpen={() => {}} />
        </ul>,
      );
      for (const id of ["hall-pin", "hall-row"]) {
        const el = screen.getByTestId(id);
        expect(el.getAttribute("data-place-state")).toBe("closed");
        expect(el.textContent).toContain(closedWord);
        expect(el.textContent).not.toMatch(openWord);
      }
      unmount();
    }
  });

  it("keeps the closed chip when the signals could not be read, so the label never vanishes on a revisit", () => {
    render(
      <ul>
        <ExcaliburHallPin hall={hall([], { status: "error" })} mobile={false} onOpen={() => {}} />
        <ExcaliburHallRow hall={hall([], { status: "error" })} onOpen={() => {}} />
      </ul>,
    );
    expect(screen.getByTestId("hall-pin").getAttribute("data-place-state")).toBe("closed");
    expect(screen.getByTestId("hall-pin").textContent).toContain("Closed");
    expect(screen.getByTestId("hall-row").textContent).toContain("Closed");
  });

  it("is a dot only on a phone (the list below is the menu there)", () => {
    render(
      <ul>
        <ExcaliburHallPin hall={hall([])} mobile onOpen={() => {}} />
      </ul>,
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByTestId("hall-pin").getAttribute("data-place-state")).toBe("closed");
  });

  it("is a row in the phone list with its closed line, and the row opens the door", () => {
    const onOpen = vi.fn();
    render(
      <ul>
        <ExcaliburHallRow hall={hall([])} onOpen={onOpen} />
      </ul>,
    );
    const row = screen.getByRole("button", { name: /Excalibur circle/ });
    expect(row.textContent).toContain("Opens when the sword is drawn");
    fireEvent.click(row);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("reads open once D is logged, on the map and in the list", () => {
    render(
      <ul>
        <ExcaliburHallPin hall={hall(["A", "D"])} mobile={false} onOpen={() => {}} />
        <ExcaliburHallRow hall={hall(["A", "D"])} onOpen={() => {}} />
      </ul>,
    );
    expect(screen.getByTestId("hall-pin").getAttribute("data-place-state")).toBe("open");
    expect(screen.getByTestId("hall-pin").textContent).toContain("Door open");
    expect(screen.getByTestId("hall-row").textContent).toContain("The door is open.");
  });

  it("says nothing about its state before the signals are read", () => {
    render(
      <ul>
        <ExcaliburHallPin hall={hall([], { status: "loading" })} mobile={false} onOpen={() => {}} />
      </ul>,
    );
    expect(screen.getByTestId("hall-pin").textContent).not.toContain("Not open yet");
  });

  it("carries no place state while loading, on the pin or the row (WP8-5)", () => {
    render(
      <ul>
        <ExcaliburHallPin hall={hall([], { status: "loading" })} mobile={false} onOpen={() => {}} />
        <ExcaliburHallRow hall={hall([], { status: "loading" })} onOpen={() => {}} />
      </ul>,
    );
    expect(screen.getByTestId("hall-pin").hasAttribute("data-place-state")).toBe(false);
    expect(screen.getByTestId("hall-row").hasAttribute("data-place-state")).toBe(false);
    expect(screen.getByTestId("hall-row").textContent).not.toContain("Opens when the sword is drawn");
  });

  it("hands the pressed button to onOpen", () => {
    const onOpen = vi.fn();
    render(
      <ul>
        <ExcaliburHallRow hall={hall([])} onOpen={onOpen} />
      </ul>,
    );
    const row = screen.getByRole("button", { name: /Excalibur circle/ });
    fireEvent.click(row);
    expect(onOpen).toHaveBeenCalledWith(row);
  });
});

describe("focus on close", () => {
  it("returns to the opener when the door closes", async () => {
    const opener = document.createElement("button");
    document.body.appendChild(opener);
    const Harness = () => {
      const [open, setOpen] = useState(true);
      return (
        <MemoryRouter>
          <ExcaliburHallDoor hall={hall([])} open={open} onOpenChange={setOpen} returnFocusTo={{ current: opener }} />
        </MemoryRouter>
      );
    };
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(document.activeElement).toBe(opener));
    opener.remove();
  });
});

describe("the door", () => {
  it("guest: «Opens when the sword is drawn», four signals not yet, and sign in to mark them", () => {
    renderDoor(hall([], { signedIn: false }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "Excalibur circle" })).toBeTruthy();
    expect(dialog.textContent).toContain("Opens when the sword is drawn");
    const rows = signalRows();
    expect(rows).toHaveLength(4);
    expect(rows.map((r) => r.getAttribute("data-logged"))).toEqual(["false", "false", "false", "false"]);
    for (const [i, name] of ["Mine", "Recognized", "Needed", "Exchange"].entries()) {
      expect(rows[i].textContent).toContain(name);
      expect(rows[i].textContent).toContain("Not yet");
    }
    expect(screen.getByRole("link", { name: "Sign in to mark them" }).getAttribute("href")).toBe(
      "/auth?redirect=%2Fzone-of-genius%2Fexcalibur",
    );
    expect(screen.queryByRole("link", { name: "Book the session" })).toBeNull();
  });

  it("signed in with A and B: those two are marked, the door stays closed and leads to the Excalibur page", () => {
    renderDoor(hall(["A", "B"]));
    const rows = signalRows();
    expect(rows.map((r) => r.getAttribute("data-logged"))).toEqual(["true", "true", "false", "false"]);
    expect(rows[0].textContent).toContain("Marked");
    expect(rows[2].textContent).toContain("Not yet");
    expect(screen.getByRole("dialog").textContent).toContain("Opens when the sword is drawn");
    expect(screen.getByRole("link", { name: "Mark them on the Excalibur page" }).getAttribute("href")).toBe(
      "/zone-of-genius/excalibur",
    );
    expect(screen.queryByRole("link", { name: "Book the session" })).toBeNull();
  });

  it("with D logged the door opens onto the booking shared with 4.1", () => {
    renderDoor(hall(["A", "B", "C", "D"]));
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("The door is open. Book your session with Sasha.");
    expect(dialog.textContent).not.toContain("Opens when the sword is drawn");
    const book = screen.getByRole("link", { name: "Book the session" });
    expect(book.getAttribute("href")).toBe(EXCALIBUR_BOOKING_HREF);
    expect(book.getAttribute("target")).toBe("_blank");
    expect(book.getAttribute("rel")).toContain("noopener");
  });

  it("speaks Russian: «Открывается, когда меч вынут», А Б В Г, Моё Узнали Нужно Обмен", () => {
    lang = "ru";
    renderDoor(hall(["A"]));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "Круг Экскалибура" })).toBeTruthy();
    expect(dialog.textContent).toContain("Открывается, когда меч вынут");
    const rows = signalRows();
    for (const [i, [letter, name]] of [["А", "Моё"], ["Б", "Узнали"], ["В", "Нужно"], ["Г", "Обмен"]].entries()) {
      expect(rows[i].textContent).toContain(letter);
      expect(rows[i].textContent).toContain(name);
    }
    expect(rows[0].textContent).toContain("Отмечен");
    expect(rows[1].textContent).toContain("Пока нет");
  });

  it("speaks Spanish: «Se abre cuando se saca la espada», Mío Reconocido Pedido Intercambio", () => {
    lang = "es";
    renderDoor(hall([], { signedIn: false }));
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("Se abre cuando se saca la espada");
    const rows = signalRows();
    for (const [i, name] of ["Mío", "Reconocido", "Pedido", "Intercambio"].entries()) expect(rows[i].textContent).toContain(name);
    expect(rows[0].textContent).toContain("Aún no");
    expect(screen.getByRole("link", { name: "Entra para marcarlas" })).toBeTruthy();
  });

  it("says so in plain words and offers a retry when the signals cannot be read", () => {
    const reload = vi.fn();
    renderDoor(hall([], { status: "error", reload }));
    expect(screen.getByRole("dialog").textContent).toContain("Could not read your signals just now.");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("has a named close button, and never speaks of points, levels or streaks", () => {
    renderDoor(hall(["A", "B", "C", "D"]));
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
    const text = screen.getByRole("dialog").textContent!.toLowerCase();
    for (const word of ["xp", "level", "streak", "points", "rank", "%", "!"]) expect(text).not.toContain(word);
  });
});
