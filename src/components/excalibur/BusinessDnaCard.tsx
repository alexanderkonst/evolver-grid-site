import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { dnaCopy, labels, type DnaResult } from "@/data/businessDnaCopy";
import type { LineLang } from "@/lib/uniquenessLine";

type Reply = Partial<DnaResult> & { state: string; link?: string; step?: number };
async function request(action: string, lang: LineLang): Promise<Reply> {
  const session = new URLSearchParams(location.search).get("dna_session");
  const { data, error } = await supabase.functions.invoke("generate-business-dna", { body: { action, lang, session } });
  if (error || !data?.state) throw Error("DNA unavailable");
  return data;
}
export function Artifacts({ lang, dna }: { lang: LineLang; dna: Pick<DnaResult, "artifacts" | "scores"> }) {
  return (
    <div className="grid gap-2 my-3">
      {dna.artifacts.map((text, i) => (
        <article key={i} className="rounded-lg border p-3 break-words bg-current/[0.04]">
          <h4 className="font-semibold mb-1">
            {labels[lang][i]} · {dna.scores[i]}/10
          </h4>
          <p className="whitespace-pre-wrap">{text}</p>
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
  const c = dnaCopy[lang];
  useEffect(() => {
    let active = true;
    request("status", lang)
      .then((r) => {
        if (active) setReply(r);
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
          next = await request("step", lang);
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
        <Artifacts lang={lang} dna={{ scores: reply.scores, artifacts: reply.artifacts }} />
      ) : (
        <p>{c.sub}</p>
      )}
      {failed && <p role="alert">{c.error}</p>}
      <div aria-live="polite">
        {state === "cap" || state === "soon" ? (
          <button disabled className={button}>
            {c[state]}
          </button>
        ) : state === "sent" || state === "sending" ? (
          !answered && c.waiting
        ) : state === "payment" ? (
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
          <button className={button} disabled={busy} onClick={act}>
            {failed ? c.retry : state === "ready" ? c.send : c.build}
          </button>
        )}
      </div>
    </section>
  );
}
