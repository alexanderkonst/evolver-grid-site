import { Artifacts } from "@/components/excalibur/BusinessDnaCard";
import { dnaCopy, doors, doorNames, labels, type Door } from "@/data/businessDnaCopy";
import { useCallback, useEffect, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { AdminGate } from "./AdminGate";
import BackButton from "@/components/BackButton";
import { adminCopyFor, type AdminCopy } from "@/data/excaliburAdminCopy";
import { SIGNAL_ORDER, type SignalKey } from "@/data/excaliburSignalsCopy";
import { DNA_KEYS, type Verdict } from "@/lib/excaliburReadiness";
import { VERDICT_LINE_MAX, loadReadinessList, sendVerdict, type ReadinessListItem } from "@/lib/excaliburVerdict";
import { toLineLang } from "@/lib/uniquenessLine";

/**
 * /admin/excalibur-readiness: Sasha's list of «Я готов вытащить меч» (roadmap Step 4, 4.1 items 4 and 5b).
 * Every readiness a player sent, word for word, with a «Ответил» mark once he has answered, and two
 * buttons: «Да, готов» / «Пока нет», with one optional line (and, for «Пока нет», the signal he points
 * to). The answer goes through the edge function that also emails the player. Phone first (390 px),
 * every target at least 44 px. Admin only: the gate checks the admin email, row-level rules do the rest.
 */
const BTN = "min-h-[44px] px-4 rounded-md text-sm font-medium border transition-colors motion-reduce:transition-none";

interface CardProps {
  row: ReadinessListItem;
  copy: AdminCopy;
  dateLocale: string;
  onChanged: () => Promise<void> | void;
}

const Phrase = ({ label, text, empty }: { label: string; text: string; empty: string }) => (
  <div className="mt-3">
    <p className="text-xs uppercase tracking-wide text-[rgba(44,49,80,0.55)]">{label}</p>
    <p className="text-[15px] text-[#2c3150] whitespace-pre-wrap break-words">{text.trim() ? text : empty}</p>
  </div>
);

const ReadinessCard = ({ row, copy, dateLocale, onChanged }: CardProps) => {
  const lang = toLineLang(dateLocale);
  const [door, setDoor] = useState<Door>("fmf");
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState("");
  const [signal, setSignal] = useState<SignalKey | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<"" | "failed" | "conflict" | "email">("");
  const lineId = useId();
  const name = row.player_name.trim() || `${copy.unnamed} ${row.user_id.slice(0, 8)}`;
  const answered = row.verdict !== null;
  const signalText: Record<SignalKey, string> = {
    A: row.signal_a,
    B: row.signal_b,
    C: row.signal_c,
    D: row.signal_d,
  };

  const answer = async (verdict: Verdict, resend = false) => {
    if (busy) return;
    setBusy(true);
    setProblem("");
    try {
      const res = await sendVerdict({ id: row.id, verdict, line, signal, door, resend });
      if (!res.emailed) setProblem("email");
      await onChanged();
    } catch (e) {
      // the edge function answers 409 when the readiness was already answered (another tab, a second press)
      const status = (e as { context?: { status?: number } })?.context?.status;
      setProblem(status === 409 ? "conflict" : "failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <li
      className="rounded-lg border border-[#2c3150]/15 bg-background p-4"
      data-testid="readiness-row"
      data-answered={answered ? "true" : "false"}
      data-verdict={row.verdict ?? undefined}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="text-base font-semibold text-[#2c3150] break-words">{name}</h2>
        {answered ? (
          <span
            data-testid="answered-mark"
            className="inline-flex items-center rounded-full border border-[#2c3150] px-2.5 py-0.5 text-xs font-medium text-[#2c3150]"
          >
            {copy.answered} · {row.verdict === "yes" ? copy.verdictYes : copy.verdictNo}
          </span>
        ) : null}
        {row.edit_count > 0 && !answered ? (
          <span className="text-xs text-[rgba(44,49,80,0.65)]">{copy.updatedNote}</span>
        ) : null}
      </div>
      <p className="text-xs text-[rgba(44,49,80,0.55)] mt-0.5">
        {copy.sentOn(new Date(row.created_at).toLocaleDateString(dateLocale))}
      </p>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`${BTN} mt-2 border-[#2c3150]/40 text-[#2c3150] w-full sm:w-auto`}
      >
        {open ? copy.close : copy.open}
      </button>

      {open ? (
        <div>
          {DNA_KEYS.map((k) => (
            <Phrase key={k} label={copy.dna[k]} text={row[k]} empty={copy.empty_answer} />
          ))}
          <div className="mt-4 border-t border-[#2c3150]/10 pt-1" />
          {SIGNAL_ORDER.map((k) => (
            <Phrase key={k} label={copy.signals[k]} text={signalText[k]} empty={copy.empty_answer} />
          ))}
          <Phrase label={copy.why} text={row.why_now} empty={copy.empty_answer} />

          {row.business_dna_runs?.status === "sent" && <Artifacts lang={lang} dna={row.business_dna_runs} />}
          {row.door && <p>{doorNames[lang][doors.indexOf(row.door)]}</p>}
          {answered ? (
            <div className="mt-4" data-testid="given-verdict">
              {row.verdict_line ? (
                <p className="text-[15px] text-[#2c3150] whitespace-pre-wrap break-words">{row.verdict_line}</p>
              ) : null}
              {row.verdict_signal ? (
                <p className="text-sm text-[rgba(44,49,80,0.75)] mt-1">{copy.signals[row.verdict_signal]}</p>
              ) : null}
              {row.verdict_emailed_at ? (
                <p className="text-xs text-[rgba(44,49,80,0.55)] mt-1">{copy.emailedNote}</p>
              ) : (
                <div role="alert" className="mt-2">
                  <p className="text-sm text-red-700">{copy.emailFailed}</p>
                  <button
                    type="button"
                    onClick={() => answer(row.verdict as Verdict, true)}
                    disabled={busy}
                    className={`${BTN} mt-2 border-[#2c3150]/40 text-[#2c3150] disabled:opacity-40`}
                  >
                    {busy ? copy.sending : copy.emailAgain}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 border-t border-[#2c3150]/10 pt-3">
              <label htmlFor={lineId} className="block text-sm text-[rgba(44,49,80,0.75)] mb-1">
                {copy.lineLabel}
              </label>
              <textarea
                id={lineId}
                value={line}
                onChange={(e) => setLine(e.target.value)}
                maxLength={VERDICT_LINE_MAX}
                rows={3}
                placeholder={copy.linePlaceholder}
                className="w-full rounded-md border border-[#2c3150]/30 bg-white p-3 text-base text-[#2c3150]"
              />
              <label className="block mt-3">
                {copy.verdictNo} · {dnaCopy[lang].door}
                <select
                  className="block min-h-[44px] w-full border rounded-md bg-background text-foreground"
                  value={door}
                  onChange={(e) => setDoor(e.target.value as Door)}
                >
                  {doors.map((key, i) => (
                    <option key={key} value={key}>
                      {doorNames[lang][i]}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset className="mt-3">
                <legend className="text-sm text-[rgba(44,49,80,0.75)] mb-1">{copy.signalLabel}</legend>
                <div className="flex flex-wrap gap-2">
                  {[null, ...SIGNAL_ORDER].map((k) => (
                    <button
                      key={k ?? "none"}
                      type="button"
                      aria-pressed={signal === k}
                      onClick={() => setSignal(k)}
                      className={`${BTN} ${
                        signal === k ? "bg-[#2c3150] text-white border-[#2c3150]" : "border-[#2c3150]/40 text-[#2c3150]"
                      }`}
                    >
                      {k ? copy.signals[k] : copy.noSignal}
                    </button>
                  ))}
                </div>
              </fieldset>
              {problem === "failed" || problem === "conflict" ? (
                <p role="alert" className="text-sm text-red-700 mt-2">
                  {problem === "conflict" ? copy.conflict : copy.sendFailed}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => answer("yes")}
                  disabled={busy}
                  className={`${BTN} flex-1 sm:flex-none bg-[#2c3150] text-white border-[#2c3150] disabled:opacity-40`}
                >
                  {busy ? copy.sending : copy.yes}
                </button>
                <button
                  type="button"
                  onClick={() => answer("not_yet")}
                  disabled={busy}
                  className={`${BTN} flex-1 sm:flex-none border-[#2c3150] text-[#2c3150] disabled:opacity-40`}
                >
                  {copy.no}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </li>
  );
};

const List = () => {
  const { i18n } = useTranslation();
  const language = i18n?.language ?? "ru";
  const copy = adminCopyFor(toLineLang(language.slice(0, 2).toLowerCase()));
  const [rows, setRows] = useState<ReadinessListItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(async () => {
    try {
      setRows(await loadReadinessList());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const lang = toLineLang(language);
  const founders = rows.filter((r) => r.business_dna_runs?.status === "sent");
  return (
    <main className="min-h-dvh bg-background px-4 py-6 max-w-2xl mx-auto" data-testid="excalibur-readiness-admin">
      <BackButton to="/admin" />
      <h1 className="text-2xl font-semibold text-[#2c3150] mt-4">{copy.title}</h1>
      <p className="text-sm text-[rgba(44,49,80,0.75)] mt-1">{copy.lead}</p>
      {new Set(founders.map((r) => r.user_id)).size >= 2 && (
        <details className="mt-4">
          <summary className="min-h-[44px] cursor-pointer">{dnaCopy[lang].compare}</summary>
          <div className="overflow-x-auto">
            <table className="text-sm">
              <thead>
                <tr>
                  <th />
                  {founders.map((r) => (
                    <th key={r.id} className="min-w-48">
                      {r.player_name || r.user_id.slice(0, 8)} · {new Date(r.cycle_start).toLocaleDateString(language)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {labels[lang].map((label, i) => (
                  <tr key={label}>
                    <th scope="row" className="border p-2">
                      {label}
                    </th>
                    {founders.map((r) => (
                      <td key={r.id} className="align-top p-2 border break-words max-w-64">
                        <strong>{r.business_dna_runs!.scores[i]}/10</strong> {r.business_dna_runs!.artifacts[i]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
      {status === "loading" ? <p className="mt-6 text-sm">{copy.loading}</p> : null}
      {status === "error" ? (
        <div role="alert" className="mt-6">
          <p className="text-sm">{copy.loadFailed}</p>
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              void load();
            }}
            className={`${BTN} mt-2 border-[#2c3150]/40 text-[#2c3150]`}
          >
            {copy.retry}
          </button>
        </div>
      ) : null}
      {status === "ready" && rows.length === 0 ? <p className="mt-6 text-sm">{copy.empty}</p> : null}
      {status === "ready" && rows.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {rows.map((r) => (
            <ReadinessCard key={r.id} row={r} copy={copy} dateLocale={language} onChanged={load} />
          ))}
        </ul>
      ) : null}
    </main>
  );
};

const ExcaliburReadinessAdmin = () => (
  <AdminGate>
    <List />
  </AdminGate>
);

export default ExcaliburReadinessAdmin;
