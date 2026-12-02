import { useState } from "react";
import type { FormEvent } from "react";
import type { BookWizardTree, WizardNode } from "@/lib/bookWizardTree";
import { buildIssueLink, buildPlan, requestProblems } from "@/lib/bookWizardPlan";
import { kindsFor, targetOf } from "@/lib/bookWizardChangeKinds";
import type { BookData, ChangeEntry, ChangeKind, ChangeRequest, Plan } from "@/lib/bookWizardPlan";

/**
 * The propose path of the Book navigator (issue #648, Wizard W4 of epic #580).
 *
 * "Change this" on a node: a short form (what changes, in plain words) -> the plan (the impact set, the same rules as
 * `book_change.py --plan`, computed here from the reader data) -> "Approve" opens a prefilled GitHub new-issue link for @claude
 * with the `book/changes/YYYY-MM-DD-<slug>.yaml` request. Nothing is written from the browser and no AI is called: the only
 * outward act is a person pressing Submit on GitHub.
 */

const INK = "#0a1628";
const MUTED = "rgba(26,30,58,0.7)";
const FIELD = "block w-full rounded-md border border-black/20 bg-white px-3 py-2 text-sm";

const KIND_LABEL: Record<ChangeKind, string> = {
  "edit-claim": "Reword the claim (the shift this says)",
  "edit-title": "Reword the title",
  "edit-caption": "Reword the caption",
  "move-card": "Move the card to another place",
  "rename-term": "Replace a word everywhere it is used",
};

interface Props {
  node: WizardNode;
  tree: BookWizardTree;
  data: Omit<BookData, "courseFiles">;
  /** Loads the course data files (lazily, once) so the plan can list where the cards are used. */
  loadCourseFiles?: () => Promise<Record<string, string>>;
  onClose: () => void;
}

const Field = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-sm font-semibold">{label}</span>
    {hint && (
      <span className="block text-xs mb-1" style={{ color: MUTED }}>
        {hint}
      </span>
    )}
    {children}
  </label>
);

const List = ({ title, items, empty, testId }: { title: string; items: string[]; empty?: string; testId?: string }) => (
  <div data-testid={testId}>
    <h4 className="text-sm font-semibold">{title}</h4>
    {items.length === 0 ? (
      <p className="text-sm" style={{ color: MUTED }}>
        {empty ?? "none"}
      </p>
    ) : (
      <ul className="list-disc pl-5 text-sm">
        {items.map((x) => (
          <li key={x} className="break-words">
            {x}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export const PlanView = ({ plan, req }: { plan: Plan; req: ChangeRequest }) => {
  const blocked = plan.blockers.length > 0;
  const link = blocked ? undefined : buildIssueLink(req, plan);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link.yaml);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section aria-label="The plan" className="mt-6 rounded-xl bg-white/70 p-5 grid gap-4" style={{ boxShadow: "0 0 0 1px rgba(212,175,55,0.3)" }} data-testid="wizard-plan">
      <div>
        <h3 className="text-lg font-semibold">The plan</h3>
        <p className="text-xs" style={{ color: MUTED }}>
          {plan.id}.yaml · a preview computed here from the Book&apos;s data, nothing is written. The engine&apos;s own plan runs when @claude takes the request.
        </p>
      </div>
      {plan.changes.length > 0 && (
        <ol className="list-decimal pl-5 text-sm grid gap-1">
          {plan.changes.map((c, i) => (
            <li key={i} className="break-words">
              <strong>{c.kind}</strong>: {c.summary}
              {[...c.detail, ...c.ideas, ...c.notes].map((x) => (
                <span key={x} className="block text-xs" style={{ color: MUTED }}>
                  {x}
                </span>
              ))}
            </li>
          ))}
        </ol>
      )}
      {blocked && <List title="Blocked: nothing can be approved until this is fixed" items={plan.blockers} testId="wizard-plan-blocked" />}
      {plan.warnings.length > 0 && <List title="Warnings" items={plan.warnings} testId="wizard-plan-warnings" />}
      {!blocked && (
        <>
          <List title={`Cards to re-render (${plan.rerender.length})`} items={plan.rerender} testId="wizard-plan-rerender" />
          <div data-testid="wizard-plan-languages">
            <h4 className="text-sm font-semibold">Languages</h4>
            {plan.staleVariants.length === 0 && plan.rerenderVariants.length === 0 ? (
              <p className="text-sm" style={{ color: MUTED }}>
                no language variant is affected
              </p>
            ) : (
              <ul className="list-disc pl-5 text-sm">
                {plan.rerenderVariants.map((v) => (
                  <li key={v}>
                    {v}: this request writes its wording; it is rendered with the change
                  </li>
                ))}
                {plan.staleVariants.map((v) => (
                  <li key={v.variant} className="break-words">
                    <strong>{v.variant}</strong> is now STALE. Step: {v.step}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <List
            title="Sections whose order changes"
            items={plan.reshuffle.map((r) => `${r.section}: ${r.before.join(", ") || "-"}  ->  ${r.after.join(", ") || "-"}`)}
            testId="wizard-plan-order"
          />
          <List
            title="Other surfaces that use the affected cards"
            items={plan.surfaces.map((s) => `${s.card}: ${s.where}`)}
            empty="none found in the course data"
            testId="wizard-plan-surfaces"
          />
          <div>
            <h4 className="text-sm font-semibold">Versions</h4>
            <p className="text-sm" data-testid="wizard-plan-versions">
              {plan.versions.book ? `Book ${plan.versions.book[0]} -> ${plan.versions.book[1]}` : "Book unchanged"}
              {Object.entries(plan.versions.cards).map(([k, [a, b]]) => `; ${k} ${a} -> ${b}`)}
            </p>
          </div>
        </>
      )}
      <div>
        <h4 className="text-sm font-semibold">Not checked here</h4>
        <ul className="list-disc pl-5 text-xs" style={{ color: MUTED }}>
          {plan.notChecked.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      {link && (
        <div className="grid gap-2">
          <h4 className="text-sm font-semibold">The request</h4>
          <pre className="whitespace-pre-wrap break-words rounded-md bg-black/5 p-3 text-xs" data-testid="wizard-yaml">
            {link.yaml}
          </pre>
          <p className="text-xs" style={{ color: MUTED }}>
            Approve opens a new GitHub issue for @claude with this request ({link.filePath}). You press Submit there; nothing is written before that.
          </p>
          {link.tooLong && (
            <p className="text-xs font-semibold" data-testid="wizard-too-long">
              The request is too long for a link: use Copy request and paste it into the issue.
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-4 py-2 text-sm font-semibold text-white"
              style={{ background: INK }}
              data-testid="wizard-approve"
            >
              Approve: open the GitHub issue
            </a>
            <button type="button" onClick={copy} className="rounded-md border border-black/30 px-4 py-2 text-sm" data-testid="wizard-copy">
              {copied ? "Copied" : "Copy request"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export const ChangePanel = ({ node, tree, data, loadCourseFiles, onClose }: Props) => {
  const target = targetOf(node);
  const kinds = kindsFor(node);
  const variants = target.cardId ? data.variants.filter((v) => v.base === target.cardId) : [];
  const [kind, setKind] = useState<ChangeKind>(kinds[0]);
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [moveTo, setMoveTo] = useState("");
  const [place, setPlace] = useState("");
  const [variantTo, setVariantTo] = useState<Record<string, string>>({});
  const [ask, setAsk] = useState("");
  const [why, setWhy] = useState("");
  const [who, setWho] = useState("Sasha");
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<{ plan: Plan; req: ChangeRequest }>();
  const [busy, setBusy] = useState(false);

  // A section a card can go to: it holds cards itself, not other sections.
  const sections = Array.from(tree.byId.values()).filter(
    (n) => (n.level === "chapter" || n.level === "section") && n.number && !n.children.some((c) => c.level === "section"),
  );
  const neighbours = (tree.byId.get(`ch:${moveTo}`)?.cardIds ?? []).filter((c) => c !== target.cardId);

  const entries = (): ChangeEntry[] => {
    switch (kind) {
      case "edit-claim":
        return [{ kind, node: target.claimNode, to: to.trim() }];
      case "edit-title":
      case "edit-caption": {
        const own: ChangeEntry[] = [{ kind, card: target.cardId, to: to.trim() }];
        for (const v of variants) {
          const t = (variantTo[v.id] ?? "").trim();
          if (t) own.push({ kind, card: v.id, to: t });
        }
        return own;
      }
      case "rename-term":
        return [{ kind, from: from.trim(), to: to.trim() }];
      case "move-card": {
        const [where, id] = place.split(":");
        return [{ kind, card: target.cardId, to: moveTo, ...(where === "before" && id ? { before: id } : {}), ...(where === "after" && id ? { after: id } : {}) }];
      }
    }
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const req: ChangeRequest = { who: who.trim(), why: why.trim(), ask: ask.trim(), changes: entries() };
    const bad = requestProblems(req);
    if (bad.length) {
      setError(bad.join(" · "));
      return;
    }
    setError(undefined);
    setBusy(true);
    let courseFiles: Record<string, string> | undefined;
    try {
      courseFiles = await loadCourseFiles?.();
    } catch {
      courseFiles = undefined;
    }
    setResult({ plan: buildPlan(req, { ...data, courseFiles }), req });
    setBusy(false);
  };

  const wordKind = kind === "edit-title" || kind === "edit-caption";
  return (
    <section aria-label="Change this" className="mt-6 rounded-xl bg-white/70 p-5" style={{ boxShadow: "0 0 0 1px rgba(10,22,40,0.25)" }} data-testid="wizard-change">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Change this</h3>
          <p className="text-xs" style={{ color: MUTED }}>
            Say what changes in plain words. You will see everything it reaches before anything is asked of anyone.
          </p>
        </div>
        <button type="button" onClick={onClose} className="text-sm underline">
          Close
        </button>
      </div>
      <form onSubmit={submit} className="mt-4 grid gap-4" data-testid="wizard-form">
        <Field label="What kind of change?">
          <select className={FIELD} value={kind} onChange={(e) => setKind(e.target.value as ChangeKind)} data-testid="wizard-kind">
            {kinds.map((k) => (
              <option key={k} value={k}>
                {KIND_LABEL[k]}
              </option>
            ))}
          </select>
        </Field>

        {kind === "rename-term" && (
          <Field label="The word now" hint="Whole word, capital letters count. Titles, captions and claims are checked here; the engine also checks the text inside the cards.">
            <input className={FIELD} value={from} onChange={(e) => setFrom(e.target.value)} data-testid="wizard-from" />
          </Field>
        )}

        {kind === "move-card" ? (
          <>
            <Field label="Move to which section?">
              <select className={FIELD} value={moveTo} onChange={(e) => { setMoveTo(e.target.value); setPlace(""); }} data-testid="wizard-move-to">
                <option value="">Choose a section</option>
                {sections.map((s) => (
                  <option key={s.id} value={s.number}>
                    {s.number} {s.title}
                    {s.coming ? " (coming)" : ""}
                  </option>
                ))}
              </select>
            </Field>
            {moveTo && (
              <Field label="Where in it?">
                <select className={FIELD} value={place} onChange={(e) => setPlace(e.target.value)}>
                  <option value="">At the end</option>
                  {neighbours.map((c) => (
                    <option key={`b${c}`} value={`before:${c}`}>
                      Before {c}
                    </option>
                  ))}
                  {neighbours.map((c) => (
                    <option key={`a${c}`} value={`after:${c}`}>
                      After {c}
                    </option>
                  ))}
                </select>
              </Field>
            )}
          </>
        ) : (
          <Field
            label={kind === "rename-term" ? "The word instead" : "The new wording"}
            hint={kind === "edit-claim" ? "A reworded claim stays a draft until Sasha signs it." : undefined}
          >
            <textarea className={FIELD} rows={kind === "rename-term" ? 1 : 3} value={to} onChange={(e) => setTo(e.target.value)} data-testid="wizard-to" />
          </Field>
        )}

        {wordKind && variants.length > 0 && (
          <fieldset className="grid gap-2 rounded-md border border-black/10 p-3" data-testid="wizard-variants">
            <legend className="px-1 text-sm font-semibold">Languages of this card</legend>
            <p className="text-xs" style={{ color: MUTED }}>
              {variants.map((v) => v.id).join(", ")} {variants.length === 1 ? "is" : "are"} one card with {target.cardId}. A new {kind === "edit-title" ? "title" : "caption"} here
              marks {variants.length === 1 ? "it" : "them"} stale in the plan. To write {variants.length === 1 ? "it" : "them"} in the same request, fill the wording below;
              left empty, translating stays a step of the plan.
            </p>
            {variants.map((v) => (
              <Field key={v.id} label={`${v.id} (${v.lang}), optional`}>
                <textarea className={FIELD} rows={2} value={variantTo[v.id] ?? ""} onChange={(e) => setVariantTo({ ...variantTo, [v.id]: e.target.value })} />
              </Field>
            ))}
          </fieldset>
        )}

        <Field label="In your words: what changes?" hint="Kept as the ask, verbatim, in the request.">
          <textarea className={FIELD} rows={2} value={ask} onChange={(e) => setAsk(e.target.value)} data-testid="wizard-ask" />
        </Field>
        <Field label="Why? (one line)">
          <input className={FIELD} value={why} onChange={(e) => setWhy(e.target.value)} data-testid="wizard-why" />
        </Field>
        <Field label="Asked by">
          <input className={FIELD} value={who} onChange={(e) => setWho(e.target.value)} />
        </Field>

        {error && (
          <p role="alert" className="text-sm font-semibold" data-testid="wizard-error">
            {error}
          </p>
        )}
        <div>
          <button type="submit" disabled={busy} className="rounded-md px-4 py-2 text-sm font-semibold text-white" style={{ background: INK }} data-testid="wizard-show-plan">
            {busy ? "Planning…" : "Show the plan"}
          </button>
        </div>
      </form>
      {result && <PlanView plan={result.plan} req={result.req} />}
    </section>
  );
};
