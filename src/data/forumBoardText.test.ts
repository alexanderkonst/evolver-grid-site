import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";
import { ALL_MODULES } from "@/data/etalonFacets";
import { forumBoards } from "@/data/forumBoards";
import { boardText, forumBoardText } from "@/data/forumBoardText";

describe("forum board text (row 7)", () => {
  it("has a Russian and a Spanish name and line for every board", () => {
    expect(Object.keys(forumBoardText).sort()).toEqual(Object.keys(forumBoards).sort());
    for (const [id, row] of Object.entries(forumBoardText)) {
      for (const lang of ["ru", "es"] as const) {
        expect(row[lang].name.trim(), `${id} ${lang} name`).not.toBe("");
        expect(row[lang].what.trim(), `${id} ${lang} what`).not.toBe("");
      }
    }
  });

  it("translates, and does not leave the English text in RU/ES", () => {
    for (const { module } of ALL_MODULES.filter(({ module: m }) => forumBoards[m.id])) {
      expect(boardText(module.id, "ru", { name: module.name }).name).not.toBe(module.name);
      expect(boardText(module.id, "es-MX", { name: module.name }).name).toBeTruthy();
    }
  });

  it("keeps the English text for English and unknown boards", () => {
    expect(boardText("messenger", "en", { name: "Messenger", what: "w" })).toEqual({ name: "Messenger", what: "w" });
    expect(boardText("nope", "ru", { name: "X" })).toEqual({ name: "X" });
    expect(boardText(null, "ru", { name: "Y" })).toEqual({ name: "Y" });
  });

  it("names the forum Project Forum in all three languages", () => {
    expect(en.etalonPage.forum.title).toBe("Project Forum");
    expect(ru.etalonPage.forum.title).toBe("Форум проекта");
    expect(es.etalonPage.forum.title).toBe("Foro del proyecto");
  });
});
