import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MoonNotice from "@/components/game/MoonNotice";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { ZOG_ENTRY_PATH } from "@/lib/shellRoutes";

/**
 * /zone-of-genius/mission, /mission, /discover-mission (issue #270): old and guessed URLs of
 * the mission step used to 404. They show the same closed door as /village/house instead:
 * every closed place waits on the top talent first.
 *
 * Issue #639 (item 7): the door is only closed while the top talent is not saved. A player who
 * has it goes straight to /mission-discovery (the mission step itself); everyone else meets the
 * locked notice. The words are in en/es/ru (`missionLocked.*`).
 */
const MissionLocked = () => {
  const { t } = useTranslation();
  const sheet = useCharacterSheet();

  if (sheet.isLoading) {
    // A moment of nothing is better than a flash of «Locked» for a player who is about to be sent on.
    return <div role="status" aria-busy="true" aria-label={t("missionLocked.loading", { defaultValue: "Opening your mission…" })} style={{ minHeight: "100dvh", background: "#0a0f1a" }} />;
  }
  if (sheet.topTalent) return <Navigate to="/mission-discovery" replace />;

  return (
    <MoonNotice
      eyebrow={t("missionLocked.eyebrow", { defaultValue: "Locked" })}
      title={t("missionLocked.title", { defaultValue: "Find your top talent first" })}
      line={t("missionLocked.line", { defaultValue: "Your mission opens once you know your top talent." })}
      primary={{ to: ZOG_ENTRY_PATH, label: t("missionLocked.primary", { defaultValue: "Find your top talent" }) }}
      secondary={{ to: "/village", label: t("missionLocked.secondary", { defaultValue: "Back to the village" }) }}
    />
  );
};

export default MissionLocked;
