/**
 * Hall of Honor (Зал Чести / Salón de Honor) on /etalon.
 * Sasha 2026-12-30 15:15 MST: «Отсюда я хочу взять этих людей и их вклад в Зал Чести. Сделай пожалуйста,
 * таксономически, и размести на /etalon.» Status: draft, Evolver. One home for the list: docs/02-strategy/hall-of-honor-lineage.md.
 * Names, ideas and «In our village» copy live in src/locales/{en,ru,es}/common.json under etalonHonor.people.<id>.
 * Years are language-neutral and live here. Rule (Sasha 2026-12-30 15:42 MST): the founder is inducted on the same bar as
 * everyone else, only where he is the author of something new and we are highly confident of it; no fake humility.
 */
export type HonorGroupId = "wholes" | "steering" | "people" | "patterns" | "loops" | "evolution" | "meaning";

export type Honoree = { id: string; year: string };

export type HonorGroup = { id: HonorGroupId; people: Honoree[] };

export const HALL_OF_HONOR: HonorGroup[] = [
  { id: "wholes", people: [{ id: "koestler", year: "1967" }, { id: "parnas", year: "1972" }] },
  { id: "steering", people: [{ id: "beer", year: "1972" }] },
  {
    id: "people",
    people: [
      { id: "conway", year: "1968" },
      { id: "brooks", year: "1975" },
      { id: "skeltonPais", year: "2019" },
    ],
  },
  { id: "patterns", people: [{ id: "alexander", year: "1977" }, { id: "huntThomas", year: "1999" }] },
  { id: "loops", people: [{ id: "deming", year: "1950" }, { id: "argyris", year: "1978" }] },
  { id: "evolution", people: [{ id: "lehman", year: "1974–1996" }, { id: "fordParsonsKua", year: "2017" }] },
  {
    id: "meaning",
    people: [
      { id: "wilber", year: "1995" },
      { id: "christensen", year: "2003" },
      { id: "north", year: "2006" },
      { id: "konstantinov", year: "2026" },
    ],
  },
];
