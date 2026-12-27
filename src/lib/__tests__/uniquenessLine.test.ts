import { describe, expect, it } from "vitest";
import {
  buildLine,
  EMPTY_LINE_KNOWN,
  LINE,
  nextShift,
  SEGMENTS,
  toLineLang,
  type LineKnown,
  type LineLang,
} from "@/lib/uniquenessLine";

/**
 * Roadmap 4.4. Accept: a player with reveal, myth and mission done sees those three lit, stands at
 * «first offer», and reads its «Стало: могу…». No points, no XP, no comparison.
 */

const known = (over: Partial<LineKnown> = {}): LineKnown => ({ ...EMPTY_LINE_KNOWN, ...over });
const states = (k: LineKnown) => Object.fromEntries(buildLine(k, "ru").map((n) => [n.id, n.state]));

describe("the Uniqueness line", () => {
  it("lights reveal, myth and mission and stands at the first offer", () => {
    const line = buildLine(
      known({ topTalent: "Alchemist", uniquenessPhrase: "I light the first spark", missionTitle: "Founders who wait" }),
      "ru",
    );
    const lit = line.filter((n) => n.state === "shown").map((n) => n.id);
    expect(lit).toEqual(["reveal", "myth", "mission"]);
    const here = nextShift(line);
    expect(here?.id).toBe("offer");
    expect(here?.now).toBe("сказать одним дыханием, кому, какой сдвиг и в какой форме, и почувствовать «это моё»");
    expect(line.filter((n) => n.state === "here")).toHaveLength(1);
  });

  it("carries the player's own words on a shown node", () => {
    const line = buildLine(known({ topTalent: "Alchemist", uniquenessPhrase: "  I light the first spark  " }), "en");
    expect(line.find((n) => n.id === "reveal")?.own).toBe("Alchemist");
    expect(line.find((n) => n.id === "myth")?.own).toBe("I light the first spark");
    expect(line.find((n) => n.id === "mission")?.own).toBeNull();
  });

  it("stands at the reveal for a visitor with nothing saved", () => {
    expect(nextShift(buildLine(EMPTY_LINE_KNOWN, "ru"))?.id).toBe("reveal");
    expect(states(EMPTY_LINE_KNOWN).myth).toBe("ahead");
  });

  it("treats blank saved text as not done", () => {
    expect(states(known({ topTalent: "   ", missionTitle: "" })).reveal).toBe("here");
  });

  it("stands at the first gap in line order, even when a later node is saved", () => {
    const s = states(known({ topTalent: "A", missionTitle: "M" }));
    expect(s.reveal).toBe("shown");
    expect(s.myth).toBe("here");
    expect(s.mission).toBe("shown");
  });

  it("does not let cleansing and harmonisation block the line or claim a state the save cannot prove", () => {
    const s = states(known({ topTalent: "A", uniquenessPhrase: "B", missionTitle: "C" }));
    expect(s.cleansing).toBe("ahead");
    expect(s.harmonisation).toBe("ahead");
  });

  it("stands at Excalibur once the offer is saved, and keeps the container ahead", () => {
    const line = buildLine(
      known({ topTalent: "A", uniquenessPhrase: "B", missionTitle: "C", offerSaved: true }),
      "ru",
    );
    expect(nextShift(line)?.id).toBe("excalibur");
    expect(line.find((n) => n.id === "pmf")?.state).toBe("ahead");
    expect(line.find((n) => n.id === "offer")?.state).toBe("shown");
  });

  it("holds exactly one «here» at most and every node has a plain-words sentence in all three languages", () => {
    const langs: LineLang[] = ["ru", "en", "es"];
    for (const k of [EMPTY_LINE_KNOWN, known({ topTalent: "A" }), known({ topTalent: "A", offerSaved: true })]) {
      expect(buildLine(k, "ru").filter((n) => n.state === "here").length).toBeLessThanOrEqual(1);
    }
    for (const n of LINE) {
      for (const l of langs) {
        expect(n.title[l].trim().length).toBeGreaterThan(0);
        expect(n.when[l].trim().length).toBeGreaterThan(0);
        expect(n.now[l].trim().length).toBeGreaterThan(0);
      }
    }
    for (const s of SEGMENTS) for (const l of langs) expect(s.label[l].trim().length).toBeGreaterThan(0);
  });

  it("names every milestone of the contract: cleansing, harmonisation, structure, first offer, Excalibur, Built | PMF", () => {
    expect(LINE.map((n) => n.id)).toEqual([
      "reveal",
      "cleansing",
      "harmonisation",
      "myth",
      "mission",
      "offer",
      "excalibur",
      "pmf",
    ]);
    expect(SEGMENTS.map((s) => s.id)).toEqual(["see", "cleanse", "offer", "excalibur", "build"]);
  });

  it("never says the hidden initiation or counts anything (the lint list of player-path-v1 §2)", () => {
    const banned = /инициаци|посвящени|обряд|ритуал|уровень|level|xp\b|ранг|очки|серия дней|initiation|ritual|nivel|iniciaci|rango|puntos/i;
    const text = LINE.flatMap((n) => [...Object.values(n.title), ...Object.values(n.when), ...Object.values(n.now)]);
    for (const t of text) expect(t).not.toMatch(banned);
    for (const s of SEGMENTS) for (const t of Object.values(s.label)) expect(t).not.toMatch(banned);
  });

  it("maps the resolved i18n language to a line language", () => {
    expect(toLineLang("ru")).toBe("ru");
    expect(toLineLang("es")).toBe("es");
    expect(toLineLang("en")).toBe("en");
    expect(toLineLang(undefined)).toBe("en");
  });
});

/**
 * Judge FAIL #4 (row 4, 2026-12-26 12:45 MST): the stone said «The stone is whole» while /path read «Excalibur drawn».
 * One rule for both: the sword is out only when Sasha answered «Да, готов» (excaliburReadiness `swordDrawn`, the
 * stone's own rule). Until then the node names the act ahead, never the act done.
 */
describe("the Excalibur node agrees with the stone", () => {
  const all = { topTalent: "a", uniquenessPhrase: "b", missionTitle: "c", offerSaved: true };
  const LANGS: [LineLang, string, string][] = [
    ["en", "Draw Excalibur", "Excalibur drawn"],
    ["ru", "Вытащить Excalibur", "Excalibur вытащен"],
    ["es", "Sacar Excalibur", "Excalibur extraída"],
  ];

  it.each(LANGS)("names the act ahead while the stone is whole, and the act done only once the sword is out (%s)", (lang, ahead, drawn) => {
    const standing = buildLine(known(all), lang).find((n) => n.id === "excalibur")!;
    expect(standing.state).toBe("here");
    expect(standing.title).toBe(ahead);
    expect(buildLine(known(), lang).find((n) => n.id === "excalibur")!.title).toBe(ahead);

    const out = buildLine(known({ ...all, swordDrawn: true }), lang).find((n) => n.id === "excalibur")!;
    expect(out.state).toBe("shown");
    expect(out.title).toBe(drawn);
  });

  it("never lights the sword without Sasha's «Да»", () => {
    expect(states(known(all)).excalibur).toBe("here");
    expect(states(known({ ...all, swordDrawn: false })).excalibur).toBe("here");
  });
});
