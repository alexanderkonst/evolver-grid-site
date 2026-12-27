// @vitest-environment jsdom
/**
 * Row 12, layer 3 (judge FAIL #1, issue #974): the findings layer 2 left open, one check each.
 * Written red before the fixes (docs/templates/qa-pass.md rule 2).
 */
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";
import { getPageTitle } from "@/lib/pageTitles";
import { cafeCopy } from "@/data/circlesCopy";
import { playerLabel } from "@/components/SoundCloudMinimalPlayer";
import { ElementShortcut } from "@/components/game/ElementShortcut";

const LOCALES = { en, ru, es } as const;
type Lang = keyof typeof LOCALES;
const tFor = (lang: Lang) => (key: string, opts?: Record<string, unknown>) => {
  let node: unknown = LOCALES[lang];
  for (const part of key.split(".")) node = (node as Record<string, unknown> | undefined)?.[part];
  const raw = typeof node === "string" ? node : typeof opts?.defaultValue === "string" ? (opts.defaultValue as string) : key;
  return raw.replace(/\{\{(\w+)\}\}/g, (_, k) => String(opts?.[k] ?? ""));
};

afterEach(cleanup);

describe("tab titles read in the reader's language and are never bare (finding: generic / English tab titles)", () => {
  it("/game/meet is the Café place name in RU and ES", () => {
    expect(getPageTitle("/game/meet", tFor("ru"))).toBe("Кафе");
    expect(getPageTitle("/game/meet", tFor("es"))).toBe("Café");
    expect(getPageTitle("/game/meet")).toBe("Café");
  });
  it("other place tabs use the village's own place names", () => {
    expect(getPageTitle("/game/journey", tFor("ru"))).toBe("Доска квестов");
    expect(getPageTitle("/game/coop", tFor("es"))).toBe("Ayuntamiento");
    expect(getPageTitle("/game/journey")).toBe("Quest Board");
  });
  it("/game/stone and /equilibrium wear a section name in every language (they were bare «Find Your Top Talent»)", () => {
    for (const lang of ["en", "ru", "es"] as const) {
      for (const path of ["/game/stone", "/equilibrium"]) {
        const title = getPageTitle(path, tFor(lang));
        expect(title, `${lang} ${path}`).not.toBe("");
        expect(title, `${lang} ${path}`).not.toMatch(/^pageTitles\./);
      }
    }
    expect(getPageTitle("/game/stone", tFor("es"))).toBe("La piedra");
    expect(getPageTitle("/equilibrium", tFor("ru"))).toBe("Эквилибриум");
    expect(getPageTitle("/equilibrium", tFor("es"))).toBe("Equilibrio");
  });
});

describe("the Café page speaks the reader's language (finding: untranslated body on /es/game/meet)", () => {
  it("RU and ES carry every Café line; none equals the English one except the proper name", () => {
    const enCopy = cafeCopy(tFor("en"));
    for (const lang of ["ru", "es"] as const) {
      const c = cafeCopy(tFor(lang));
      for (const k of ["subtitle", "host", "upcoming", "past", "empty", "manage", "periodAria", "online"] as const) {
        expect(c[k], `${lang}.${k}`).not.toBe(enCopy[k]);
        expect(c[k], `${lang}.${k}`).not.toMatch(/^eventsSpace\./);
      }
      expect(c.going(3)).toContain("3");
      expect(c.going(3)).not.toBe(enCopy.going(3));
      for (const kind of Object.keys(enCopy.kinds)) {
        if (lang === "es" && kind === "mastermind") continue; // the same loanword in Spanish
        expect(c.kinds[kind as keyof typeof c.kinds], `${lang}.kind.${kind}`).not.toBe(enCopy.kinds[kind as keyof typeof enCopy.kinds]);
      }
    }
  });
  it("the empty line no longer says «No circles yet» above the listed event (finding: contradiction)", () => {
    for (const lang of ["en", "ru", "es"] as const) {
      const empty = cafeCopy(tFor(lang)).empty;
      expect(empty).not.toMatch(/^No circles yet this week/);
    }
    // It points at the event listed below it, in all three languages.
    expect(cafeCopy(tFor("en")).empty).toMatch(/below/i);
    expect(cafeCopy(tFor("ru")).empty).toMatch(/ниже/);
    expect(cafeCopy(tFor("es")).empty).toMatch(/abajo/);
  });
});

describe("the moon-dial door names Equilibrium in the reader's script (finding: «Equilibrium» in Latin in RU/ES)", () => {
  it("RU: Эквилибриум in the dial label, the beat door and the set-up line", () => {
    for (const k of ["aria", "beatAnswer", "setUp"] as const) {
      expect(ru.village.dial[k], k).toContain("Эквилибриум");
      expect(ru.village.dial[k], k).not.toContain("Equilibrium");
    }
  });
  it("ES: Equilibrio, as «Abrir Equilibrio» already reads", () => {
    for (const k of ["aria", "beatAnswer", "setUp"] as const) {
      expect(es.village.dial[k], k).toContain("Equilibrio");
      expect(es.village.dial[k], k).not.toContain("Equilibrium");
    }
  });
});

describe("the rail's playlist never sits on «loading…» for good (finding: sidebar playlist stuck)", () => {
  const base = { ready: false, trackTitle: "", trackArtist: "" };
  it("says loading in the reader's language at first", () => {
    expect(playerLabel({ ...base, stalled: false }, tFor("en"))).toBe("loading…");
    expect(playerLabel({ ...base, stalled: false }, tFor("ru"))).toBe("загрузка…");
    expect(playerLabel({ ...base, stalled: false }, tFor("es"))).toBe("cargando…");
  });
  it("after the wait it offers the playlist on SoundCloud instead", () => {
    for (const lang of ["en", "ru", "es"] as const) {
      const label = playerLabel({ ...base, stalled: true }, tFor(lang));
      expect(label).toBe(LOCALES[lang].musicPlayer.listen);
      expect(label).not.toMatch(/loading|загрузка|cargando/i);
    }
  });
  it("a ready player shows the track, or «playlist» translated", () => {
    expect(playerLabel({ ready: true, trackTitle: "Umza", trackArtist: "Montoya", stalled: false }, tFor("en"))).toBe("Umza · Montoya");
    expect(playerLabel({ ready: true, trackTitle: "", trackArtist: "", stalled: false }, tFor("ru"))).toBe(ru.musicPlayer.playlist);
  });
});

describe("the collapsed rail's element sign does not sit as a link on the place chip (finding: overlapping glyph links)", () => {
  it("an inert sign is a span with no link, hidden from the accessibility tree", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/equilibrium"]}>
        <ElementShortcut element="ether" lit={false} size={14} hit={24} showName={false} inert />
      </MemoryRouter>,
    );
    expect(container.querySelector("a")).toBeNull();
    const sign = container.querySelector("[data-element-shortcut-inert]");
    expect(sign).not.toBeNull();
    expect(sign?.getAttribute("aria-hidden")).toBe("true");
    expect(sign?.className).toContain("pointer-events-none");
  });
  it("without inert it stays the link it was", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/equilibrium"]}>
        <ElementShortcut element="ether" lit={false} />
      </MemoryRouter>,
    );
    expect(container.querySelector("a[data-element-shortcut='ether']")).not.toBeNull();
  });
});
