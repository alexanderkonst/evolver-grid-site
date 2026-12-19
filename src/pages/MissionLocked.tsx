import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MoonNotice from "@/components/game/MoonNotice";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { readGuestTalentName } from "@/lib/firstVisit";
import { ZOG_ENTRY_PATH } from "@/lib/shellRoutes";
import { tr } from "@/lib/villageCopy";

/**
 * /zone-of-genius/mission, /mission, /discover-mission (issue #270): old and guessed URLs of
 * the mission step used to 404. They show the same closed door as /village/house instead:
 * every closed place waits on the top talent first.
 *
 * #639: a player whose top talent is already saved is not shown a lock they have passed. They go
 * straight to /mission-discovery (a guest with a talent on this browser too: that route asks them
 * to sign in and brings them back). Without a top talent, the locked notice, in the reader's language.
 */
const MissionLocked = () => {
  const { t } = useTranslation();
  const sheet = useCharacterSheet();

  const hasTalent = !!sheet.topTalent || readGuestTalentName() !== null;
  if (hasTalent) return <Navigate to="/mission-discovery" replace />;

  // The sheet is still being read: do not flash the lock at someone who may be past it.
  if (sheet.isLoading) {
    return (
      <main
        data-testid="moon-notice-loading"
        role="status"
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 0%, #14213a 0%, #0a0f1a 62%)",
          color: "#e6ebf2",
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontStyle: "italic",
          fontSize: 20,
        }}
      >
        {tr(t, "missionLocked.loading", "Checking your top talent…")}
      </main>
    );
  }

  return (
    <MoonNotice
      eyebrow={tr(t, "missionLocked.eyebrow", "Locked")}
      title={tr(t, "missionLocked.title", "Find your top talent first")}
      line={tr(t, "missionLocked.line", "Your mission opens once you know your top talent.")}
      primary={{ to: ZOG_ENTRY_PATH, label: tr(t, "missionLocked.primary", "Find your top talent") }}
      secondary={{ to: "/village", label: tr(t, "missionLocked.secondary", "Back to the village") }}
    />
  );
};

export default MissionLocked;
