import { validInputs, type Inputs } from "../../../supabase/functions/_shared/businessDna";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { dnaCopy, labels, type DnaResult } from "@/data/businessDnaCopy";
import type { LineLang } from "@/lib/uniquenessLine";

type Reply = Partial<DnaResult> & { state: string; link?: string; revision?: string; pasted?: string; step?: number };
async function request(action: string, lang: LineLang, fields: object = {}): Promise<Reply> {
  const session = new URLSearchParams(location.search).get("dna_session");
  const { data, error } = await supabase.functions.invoke("generate-business-dna", {
    body: { action, lang, session, ...fields },
  });
  if (error || !data?.state) throw Error("DNA unavailable");
  return data;
}
export function Artifacts({
  lang,
  dna,
}: {
  lang: LineLang;
  dna: Pick<DnaResult, "artifacts" | "scores" | "sources" | "page" | "linkedin">;
}) {
  return (
    <div className="grid gap-2 my-3">
      {[dna.linkedin, dna.page].map(
        (href, i) =>
          href && (
            <a key={i} className="underline break-all" href={href} target="_blank" rel="noreferrer">
              {href}
            </a>
          ),
      )}
      {dna.artifacts.map((text, i) => (
        <article key={i} className="rounded-lg border p-3 break-words bg-current/[0.04]">
          <h4 className="font-semibold mb-1">
            {labels[lang][i]} · {dna.scores[i]}/10
          </h4>
          <p className="whitespace-pre-wrap">{text}</p>
          <small>
            {dna.sources?.[i]
              ?.map((k) => (k === "page" ? dnaCopy[lang].page : k === "linkedin" ? "LinkedIn" : dnaCopy[lang].profile))
              .join(" · ")}
          </small>
        </article>
      ))}
    </div>
  );
}
export default function BusinessDnaCard({
  lang,
  cycle,
  answered,
}: {
  lang: LineLang;
  cycle?: string;
  answered: boolean;
}) {
  const [reply, setReply] = useState<Reply>();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inputs, setInputs] = useState<Inputs>({ linkedin: "", page: "", pasted: "" });
  const [invalid, setInvalid] = useState(false);
  const editing = reply?.state === "allowed" || reply?.state === "payment";
  const verified =
    !!reply?.revision &&
    inputs.linkedin === reply.linkedin &&
    inputs.page === reply.page &&
    inputs.pasted.trim() === reply.pasted;
  useEffect(() => {
    if (!editing || verified || !validInputs(inputs)) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const r = await request("validate", lang, inputs);
        if (!active) return;
        if (r.state === "invalid") setInvalid(true);
        else setReply(r);
      } catch {
        if (active) setInvalid(true);
      }
    }, 600);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [editing, verified, inputs, lang]);
  const c = dnaCopy[lang];
  useEffect(() => {
    let active = true;
    request("status", lang)
      .then((r) => {
        if (active) {
          if (r.revision) setInputs({ linkedin: r.linkedin!, page: r.page!, pasted: r.pasted! });
          setReply(r);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [lang]);
  useEffect(() => {
    if (reply?.state !== "sending") return;
    let active = true;
    let timer = window.setTimeout(refresh, 15_000);
    async function refresh() {
      try {
        const next = await request("status", lang);
        if (!active) return;
        setReply(next);
        if (next.state !== "sending") return;
      } catch {
        // A missed status check says nothing about delivery. Try again next tick.
      }
      if (active) timer = window.setTimeout(refresh, 15_000);
    }
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [lang, reply?.state]);
  async function act() {
    setBusy(true);
    setFailed(false);
    try {
      if (reply?.state === "ready" && cycle) {
        const { error, data } = await supabase.functions.invoke("send-excalibur-readiness", {
          body: { lang, cycle_start: cycle, dna: true },
        });
        if (error || data.sent !== "dna") throw Error("Delivery failed");
        setReply({ ...reply, state: "sent" });
      } else {
        let next: Reply;
        do {
          next = await request("step", lang, { revision: reply?.revision });
          setReply(next);
        } while (next.state === "drafting");
      }
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  const state = reply?.state;
  if (!state || state === "hidden" || (answered && state !== "sent")) return null;
  const button =
    "min-h-[44px] inline-flex items-center mt-3 bg-[#2c3150] text-white rounded-md px-4 disabled:opacity-60";
  return (
    <section data-testid="business-dna" className="mt-5 rounded-xl border p-4 text-sm text-foreground">
      <h3 className="font-semibold text-base">{c.title}</h3>
      {reply?.scores && reply.artifacts ? (
        <Artifacts lang={lang} dna={{ ...reply, scores: reply.scores, artifacts: reply.artifacts }} />
      ) : (
        <p>{c.sub}</p>
      )}
      {editing && (
        <fieldset disabled={busy} className="grid gap-3 mt-3 min-w-0">
          {(["linkedin", "page", "pasted"] as const).map((key) => {
            const Field = key === "pasted" ? "textarea" : "input";
            return (
              <label key={key}>
                {key === "linkedin" ? "LinkedIn URL" : c[key]}
                <Field
                  required
                  type={key === "pasted" ? undefined : "url"}
                  maxLength={key === "pasted" ? 20000 : 2048}
                  placeholder={key === "pasted" ? undefined : "https://"}
                  className="block w-full min-h-[44px] rounded border p-2 bg-background"
                  value={inputs[key]}
                  onChange={(e) => {
                    setInvalid(false);
                    setInputs({ ...inputs, [key]: e.target.value });
                  }}
                />
              </label>
            );
          })}
          {invalid && <p role="alert">{c.invalid}</p>}
        </fieldset>
      )}
      {failed && <p role="alert">{c.error}</p>}
      <div aria-live="polite">
        {state === "cap" || state === "soon" ? (
          <button disabled className={button}>
            {c[state]}
          </button>
        ) : state === "sent" || state === "sending" ? (
          !answered && c.waiting
        ) : state === "payment" && verified ? (
          <a className={button} href={reply.link}>
            {c.build}
          </a>
        ) : state === "ready" && !cycle ? (
          <p>{c.answers}</p>
        ) : busy && state !== "ready" ? (
          <p>
            {c.time} ·{" "}
            {labels[lang].map((label, i) => (
              <span key={i} className={i === (reply?.step ?? 0) ? "font-bold" : ""}>
                {label}…{" "}
              </span>
            ))}
            {reply?.step === 6 && c.finish}
          </p>
        ) : (
          <button className={button} disabled={busy || (editing && !verified)} onClick={act}>
            {failed ? c.retry : state === "ready" ? c.send : c.build}
          </button>
        )}
      </div>
    </section>
  );
}
