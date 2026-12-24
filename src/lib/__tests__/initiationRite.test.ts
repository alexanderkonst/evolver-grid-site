import { describe, expect, it } from "vitest";
import { isRiteId, isRiteStepId, RITE_COPY, RITE_IDS, RITES, riteForNode, ritePath, riteStepId } from "@/data/initiationRites";
import {
  cleanRiteText,
  lineShiftsFrom,
  marksFrom,
  RITE_RETURN_STEP_IDS,
  RITE_TEXT_MAX,
  returnSentence,
  riteStage,
  type RiteRow,
} from "@/lib/initiationRite";
import { buildLine, EMPTY_LINE_KNOWN, LINE } from "@/lib/uniquenessLine";

/**
 * Roadmap 4.2: every level is an initiation. Three beats, in order: Вход (one question, one field,
 * empty allowed) → Порог (one act in life, «Сделано» with its date) → Возвращение (one sentence
 * «Теперь я могу…», saved as the shift on the Uniqueness line).
 */

const row = (step_id: string, choice_text = "x", created_at = "2026-12-22T10:00:00.000Z"): RiteRow => ({
  step_id,
  choice_text,
  created_at,
});

describe("the three beats, in order", () => {
  it("starts at the door", () => {
    expect(riteStage({})).toBe("door");
  });

  it("a door answer, or an empty step through the door, leads to the crossing", () => {
    expect(riteStage(marksFrom("myth", [row("rite-myth-door")]))).toBe("threshold");
    expect(riteStage({}, true)).toBe("threshold");
  });

  it("a saved plan resumes at the threshold without dating a completed act or lighting the line", () => {
    const rows = [row("rite-mission-plan-2", "Ask a neighbour"), row("rite-mission-plan-1", "Ask a friend")];
    expect(marksFrom("mission", rows).plan?.text).toBe("Ask a neighbour");
    expect(riteStage(marksFrom("mission", rows))).toBe("threshold");
    expect(lineShiftsFrom(rows)).toEqual({});
  });

  it("the act marked done leads to the return, even without a door answer", () => {
    expect(riteStage(marksFrom("myth", [row("rite-myth-act")]))).toBe("return");
  });

  it("the kept sentence closes the rite", () => {
    const marks = marksFrom("mission", [row("rite-mission-door"), row("rite-mission-act"), row("rite-mission-return", "говорить")]);
    expect(riteStage(marks)).toBe("done");
    expect(marks.return).toEqual({ text: "говорить", at: "2026-12-22T10:00:00.000Z" });
  });

  it("one rite never reads another's rows", () => {
    expect(riteStage(marksFrom("myth", [row("rite-mission-act"), row("rite-mission-return")]))).toBe("door");
    expect(riteStage(marksFrom("myth", [row("tagline")]))).toBe("door");
  });
});

describe("what is saved", () => {
  it("folds spaces, trims, keeps ≤ 280 characters, and says nothing for an empty answer", () => {
    expect(cleanRiteText("  одна   фраза \n ")).toBe("одна фраза");
    expect(cleanRiteText("   ")).toBeNull();
    expect(cleanRiteText("а".repeat(400))).toHaveLength(RITE_TEXT_MAX);
  });

  it("the return keeps only what follows «Теперь я могу…», in every language", () => {
    expect(returnSentence("Теперь я могу… говорить вслух")).toBe("говорить вслух");
    expect(returnSentence("теперь я могу, сказать")).toBe("сказать");
    expect(returnSentence("Now I can say it")).toBe("say it");
    expect(returnSentence("Ahora puedo decirlo")).toBe("decirlo");
    expect(returnSentence("сказать это одному человеку")).toBe("сказать это одному человеку");
    expect(returnSentence("Теперь я могу…")).toBeNull();
    expect(returnSentence("")).toBeNull();
  });

  it("each beat is one `module_choices` row with a step id the table accepts (≤ 40) and the follow-up skips", () => {
    for (const id of RITE_IDS) {
      for (const beat of ["door", "plan", "act", "return"] as const) {
        const step = riteStepId(id, beat);
        expect(step.length).toBeLessThanOrEqual(40);
        expect(isRiteStepId(step)).toBe(true);
      }
    }
    expect(isRiteStepId("webinar")).toBe(false);
    expect(RITE_RETURN_STEP_IDS).toEqual(["rite-myth-return", "rite-mission-return"]);
  });
});

describe("the sentence lands on the Uniqueness line", () => {
  it("keys every return sentence by its node", () => {
    const shifts = lineShiftsFrom([row("rite-myth-return", "сказать, ради чего"), row("rite-mission-act"), row("other")]);
    expect(shifts).toEqual({ myth: { text: "сказать, ради чего", at: "2026-12-22T10:00:00.000Z" } });
  });

  it("a passed rite lights its node with the sentence, and the player stands at the next one", () => {
    const shifts = lineShiftsFrom([row("rite-myth-return", "сказать, ради чего")]);
    const line = buildLine({ ...EMPTY_LINE_KNOWN, topTalent: "Мост", shifts }, "ru");
    const myth = line.find((n) => n.id === "myth")!;
    expect(myth.state).toBe("shown");
    expect(myth.shift?.text).toBe("сказать, ради чего");
    expect(line.find((n) => n.state === "here")?.id).toBe("mission");
  });

  it("the line's doors for myth and mission open the rite", () => {
    expect(LINE.find((n) => n.id === "myth")?.to).toBe(ritePath("myth"));
    expect(LINE.find((n) => n.id === "mission")?.to).toBe(ritePath("mission"));
    expect(riteForNode("mission")?.id).toBe("mission");
    expect(riteForNode("offer")).toBeUndefined();
  });

  it("only myth and mission are rites for now; the reveal keeps its own flow", () => {
    expect([...RITE_IDS]).toEqual(["myth", "mission"]);
    expect(isRiteId("reveal")).toBe(false);
    expect(isRiteId("myth")).toBe(true);
  });
});

describe("the copy: plain words, three languages", () => {
  const all = [
    ...Object.values(RITE_COPY),
    ...RITE_IDS.flatMap((id) => {
      const r = RITES[id];
      return [r.was, r.question, r.placeholder, r.act];
    }),
  ];

  it("every line speaks RU, EN and ES", () => {
    for (const w of all) for (const l of ["ru", "en", "es"] as const) expect(w[l], JSON.stringify(w)).toBeTruthy();
  });

  it("the door asks one question of at most 12 words", () => {
    for (const id of RITE_IDS) {
      for (const l of ["ru", "en", "es"] as const) {
        const q = RITES[id].question[l];
        expect(q.trim().endsWith("?"), q).toBe(true);
        expect(q.split(/\s+/).length, q).toBeLessThanOrEqual(12);
      }
    }
  });

  it("never names the hidden initiation, never counts, never cheers", () => {
    const text = all.flatMap((w) => Object.values(w)).join(" ");
    expect(text).not.toMatch(/инициаци|посвящени|обряд|ритуал|initiation|ritual|ritu|iniciaci/i);
    expect(text).not.toMatch(/%|\bXP\b|streak|серия|очк|уровень|\blevel|nivel|confetti|молодец|congrat|felicidades|!/i);
  });
});
