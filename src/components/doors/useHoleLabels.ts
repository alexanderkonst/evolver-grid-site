import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { EN_LABELS, type HoleLabels } from "./RabbitHole";

/** Rabbit-hole chrome in the visitor's language (en / es / ru); English is the fallback. */
export function useHoleLabels(): HoleLabels {
  const { t, i18n } = useTranslation();
  return useMemo(
    () => ({
      tapToOpen: t("doors.hole.tapToOpen", { defaultValue: EN_LABELS.tapToOpen }),
      cardOf: (i, n) => t("doors.hole.cardOf", { defaultValue: "Card {{i}} of {{n}}", i, n }),
      deeper: t("doors.hole.deeper", { defaultValue: EN_LABELS.deeper }),
      openedCount: (o, n) => t("doors.hole.openedCount", { defaultValue: "{{o}} of {{n}} opened", o, n }),
      nextHint: (i, n) => t("doors.hole.nextHint", { defaultValue: "Tap the card for the next one · {{i}} of {{n}}", i, n }),
      lastHint: t("doors.hole.lastHint", { defaultValue: EN_LABELS.lastHint }),
      back: t("doors.hole.back", { defaultValue: EN_LABELS.back }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, i18n.resolvedLanguage],
  );
}
