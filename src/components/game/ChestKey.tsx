import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { KeyRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";
import { chestDoor, chestKeyExpired, chestPaths } from "@/lib/chestKey";
import { chestKeyCopy } from "./chestKeyCopy";

type Answers = { self: number; ai: number; answered_at: string };
type Step =
  | { name: "loading" | "failed" | "saving" }
  | { name: "self" }
  | { name: "ai"; self: number }
  | { name: "unsaved"; answers: Answers }
  | { name: "result"; door: keyof typeof chestPaths };

// Like Excalibur readiness, the new table precedes generated database types.
const keys = () => (supabase as any).from("chest_keys");
const action = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-100 px-6 py-3 font-semibold text-slate-950";

export default function ChestKey() {
  const { i18n } = useTranslation();
  const lang = i18n.language.split("-")[0];
  const copy = chestKeyCopy[lang === "ru" || lang === "es" ? lang : "en"];
  const [profile, setProfile] = useState("");
  const [step, setStep] = useState<Step>({ name: "loading" });

  useEffect(() => {
    if (step.name !== "loading") return;
    let active = true;
    async function load() {
      const id = await getOrCreateGameProfileId();
      const { data, error } = await keys().select("self,ai,answered_at").eq("profile_id", id).maybeSingle();
      if (error) throw error;
      if (!active) return;
      setProfile(id);
      setStep(data && !chestKeyExpired(data.answered_at)
        ? { name: "result", door: chestDoor(data.self, data.ai) }
        : { name: "self" });
    }
    load().catch(() => { if (active) setStep({ name: "failed" }); });
    return () => { active = false; };
  }, [step.name]);

  async function save(answers: Answers) {
    setStep({ name: "saving" });
    const { error } = await keys().upsert({ profile_id: profile, ...answers }, { onConflict: "profile_id" });
    setStep(error ? { name: "unsaved", answers } : { name: "result", door: chestDoor(answers.self, answers.ai) });
  }

  function screen() {
    switch (step.name) {
      case "loading":
      case "saving":
        return <span aria-busy="true">…</span>;
      case "failed":
      case "unsaved":
        return <>
          <p role="alert" className="mb-5">{step.name === "failed" ? copy.error : copy.saveError}</p>
          <button className={action} onClick={() => step.name === "unsaved" ? save(step.answers) : setStep({ name: "loading" })}>
            {copy.retry}
          </button>
        </>;
      case "result": {
        const [line, label] = copy[step.door];
        const path = chestPaths[step.door];
        return <>
          <h1 className="mb-7 font-serif text-3xl leading-tight">{line}</h1>
          {path ? <Link className={action} to={path}>{label}</Link>
            : <p className="rounded-full border border-white/20 py-3 text-violet-200">{label}</p>}
          <button className="mt-4 block min-h-[44px] mx-auto px-4 underline underline-offset-4"
            onClick={() => setStep({ name: "self" })}>{copy.edit}</button>
        </>;
      }
      case "self":
      case "ai": {
        const [question, ...choices] = copy[step.name];
        return <>
          <h1 className="mb-5 font-serif text-[1.75rem] leading-tight sm:text-4xl">{question}</h1>
          <div className="grid gap-2">
            {choices.map((choice, i) => (
              <button key={choice}
                className="min-h-[48px] rounded-2xl border border-violet-200/25 bg-white/5 px-4 py-3 text-left text-base leading-5 hover:bg-white/15 focus-visible:outline-amber-200"
                onClick={() => step.name === "self" ? setStep({ name: "ai", self: i + 1 })
                  : save({ self: step.self, ai: i + 1, answered_at: new Date().toISOString() })}>
                {choice}
              </button>
            ))}
          </div>
        </>;
      }
    }
  }

  return (
    <main className="grid min-h-[100dvh] place-items-center px-4 py-6 text-center text-white"
      style={{ background: "radial-gradient(ellipse at 50% 15%, #443764, #191933 60%, #101328)" }}>
      <section aria-live="polite" className="w-full max-w-lg">
        <KeyRound aria-hidden className="mx-auto mb-4 size-8 text-amber-200" />
        {screen()}
      </section>
    </main>
  );
}
