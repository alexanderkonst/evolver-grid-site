import { Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import InitiationRite, { type NextDoor } from "@/components/rite/InitiationRite";
import { isRiteId, RITES, type RiteDef } from "@/data/initiationRites";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { useInitiationRite } from "@/hooks/useInitiationRite";
import { lineKnownFromSheet } from "@/hooks/useMoonCall";
import { buildLine, LINE, nextShift, toLineLang } from "@/lib/uniquenessLine";

/**
 * /rite/:level — myth and mission walked as a rite: Вход → Порог → Возвращение (roadmap row 4, step 4.2).
 *
 * Signed in (RequireAuth in App.tsx): the beats are the player's own rows. No shell, no rail, no menu: the
 * screen is the door (shellRoutes.ts default). The Uniqueness line's node gives the frame (Когда, Стало), so
 * the door promises what the line will show; once the sentence is kept, the next door is the line's next
 * «here», computed with the new sentence already on it.
 */

const RiteScreen = ({ rite }: { rite: RiteDef }) => {
  const { i18n } = useTranslation();
  const lang = toLineLang(i18n.resolvedLanguage);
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
};

const RitePage = () => {
  const { level } = useParams();
  if (!isRiteId(level)) return <Navigate to="/path" replace />;
  return <RiteScreen key={level} rite={RITES[level]} />;
};

export default RitePage;
