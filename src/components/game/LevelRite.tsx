import InitiationRite, { type NextDoor } from "@/components/rite/InitiationRite";
import { RITES, type RiteId } from "@/data/initiationRites";
import type { LineLang } from "@/lib/uniquenessLine";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { useInitiationRite } from "@/hooks/useInitiationRite";
import { lineKnownFromSheet } from "@/hooks/useMoonCall";
import { buildLine, LINE, nextShift } from "@/lib/uniquenessLine";

export function LevelRite({ levelId, lang }: { levelId: RiteId; lang: LineLang }) {
  const rite = RITES[levelId];
  const api = useInitiationRite(rite.id);
  const sheet = useCharacterSheet();
  const node = LINE.find((n) => n.id === rite.node)!;

  let nextDoor: NextDoor | null = null;
  if (api.stage === "done" && !sheet.isLoading && !sheet.loadFailed && api.marks.return) {
    const known = lineKnownFromSheet(sheet);
    const line = buildLine({ ...known, shifts: { ...known.shifts, [rite.node]: api.marks.return } }, lang);
    const next = nextShift(line);
    if (next?.to) nextDoor = { title: next.title, to: next.to };
  }

  return (
    <InitiationRite
      rite={rite}
      lang={lang}
      frame={{ when: node.when[lang], now: node.now[lang] }}
      api={api}
      nextDoor={nextDoor}
    />
  );
}
