/**
 * The Return step under a Console result (My AI return loop v0, docs/specs/my-ai/your-ai-architecture.md §10).
 * One mismatch, the fixed version, one proposed lesson; the owner taps Keep or Drop. Nothing is written
 * until Keep. Rendering only: the panel owns the state and the storage.
 */
import { useTranslation } from "react-i18next";
import type { ReturnCard } from "@/lib/console/returnLoop";
import ConsoleMarkdown from "./ConsoleMarkdown";
import { ACCENT, HAIRLINE, INK, MUTED, PANEL, PILL, SUBHEAD } from "./consoleTheme";

export type ReturnView =
  | { status: "checking" }
  | { status: "card"; card: ReturnCard }
  | { status: "aligned" }
  | { status: "kept"; card: ReturnCard }
  | { status: "dropped"; card: ReturnCard };

type Props = { id: number; view: ReturnView; onKeep: () => void; onDrop: () => void };

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1">
    <h5 className="text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: SUBHEAD }}>{label}</h5>
    {children}
  </div>
);

const ConsoleReturn = ({ id, view, onKeep, onDrop }: Props) => {
  const { t } = useTranslation();
  const action = `${PILL} !min-h-11`;
  if (view.status === "checking") {
    return <p role="status" className="text-[13px] italic" style={{ color: MUTED }}>{t("yourAiConsole.return.checking")}</p>;
  }
  if (view.status === "aligned") {
    return <p role="status" className="text-[13px]" style={{ color: INK }} data-testid={`console-return-${id}`}>{t("yourAiConsole.return.aligned")}</p>;
  }
  const { card } = view;
  return (
    <div className="space-y-3 rounded-xl p-3" style={{ border: `1px solid ${HAIRLINE}`, color: INK }} data-testid={`console-return-${id}`} data-state={view.status}>
      <Field label={t("yourAiConsole.return.mismatch")}>
        <div className="text-[14px] leading-relaxed" data-testid="return-mismatch"><ConsoleMarkdown inline>{card.mismatch}</ConsoleMarkdown></div>
      </Field>
      <Field label={t("yourAiConsole.return.fix")}>
        <div className="text-[14px] leading-relaxed" data-testid="return-fix"><ConsoleMarkdown>{card.fix}</ConsoleMarkdown></div>
      </Field>
      <Field label={t("yourAiConsole.return.lesson")}>
        <p className="text-[16px] leading-snug" style={{ color: ACCENT, fontWeight: 600 }} data-testid="return-lesson">{card.lesson}</p>
      </Field>
      {view.status === "card" ? (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onKeep} className={action} style={{ backgroundColor: ACCENT, color: PANEL, fontWeight: 600 }}>
            {t("yourAiConsole.return.keep")}
          </button>
          <button type="button" onClick={onDrop} className={action} style={{ border: `1px solid ${HAIRLINE}`, color: INK }}>
            {t("yourAiConsole.return.drop")}
          </button>
        </div>
      ) : (
        <p role="status" className="text-[13px]" style={{ color: MUTED }}>
          {view.status === "kept" ? t("yourAiConsole.return.kept") : t("yourAiConsole.return.dropped")}
        </p>
      )}
    </div>
  );
};

export default ConsoleReturn;
