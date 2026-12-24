import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import GuidedConfirmDialog from "@/modules/zone-of-genius/GuidedConfirmDialog";
import { Link, useNavigate } from "react-router-dom";
import { chestKeyCopy } from "@/data/chestKeyCopy";
import { supabase } from "@/integrations/supabase/client";
import { chestDoor, expired } from "@/lib/chestKey";
import { useFocusMode } from "@/lib/focusMode";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";

const destinations = {
  prep: "/grow/activate-your-dormant-potential",
  guided: "/zone-of-genius/assessment",
  faster: "/zone-of-genius/entry?mode=faster",
};
const action = "inline-flex items-center justify-center min-h-[48px] rounded-full bg-amber-100 px-6 py-3 text-slate-950";

export default function ChestKey() {
  useFocusMode(true);
  const { i18n } = useTranslation();
  const lang = i18n.language.split("-")[0];
  const copy = chestKeyCopy[lang === "ru" || lang === "es" ? lang : "en"];
  const [profile, setProfile] = useState<string>();
  const [self, setSelf] = useState<number>();
  const [door, setDoor] = useState<ReturnType<typeof chestDoor>>();
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const navigate = useNavigate();
  const [pendingDestination, setPendingDestination] = useState<string>();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const id = await getOrCreateGameProfileId();
      const { data, error } = await supabase.from("chest_keys").select("*").eq("profile_id", id).maybeSingle();
      if (error) throw error;
      if (!active) return;
      if (data && !expired(data.answered_at)) setDoor(chestDoor(data.self, data.ai));
      setProfile(id);
    }
    load().catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);

  useEffect(() => { heading.current?.focus(); }, [profile, self, door]);

  async function startAssessment(destination: string) {
    if (!profile || busy) return;
    setBusy(true);
    const { data, error } = await supabase.from("game_profiles")
      .select("last_zog_snapshot_id").eq("id", profile).single();
    setBusy(false);
    // A failed read must never silently bypass the overwrite confirmation.
    if (error || !data || data.last_zog_snapshot_id) setPendingDestination(destination);
    else navigate(destination);
  }

  async function choose(value: number) {
    if (!profile || busy) return;
    if (!self) return setSelf(value);
    setBusy(true);
    setFailed(false);
    try {
      const { error } = await supabase.from("chest_keys").upsert({
        profile_id: profile, self, ai: value, answered_at: new Date().toISOString(),
      });
      if (error) throw error;
      setDoor(chestDoor(self, value));
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const [title, ...choices] = self ? copy.ai : copy.self;
  return (
    <main className="fixed inset-0 z-50 overflow-y-auto text-white"
      style={{ background: "radial-gradient(ellipse at 50% 0%, #494067, #191b36 60%, #101225)" }}>
      <section className="mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-center gap-3 px-5 py-8 text-center">
        {!profile ? failed ? (
          <button className={action} onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>{copy.retry}</button>
        ) : <span role="status">…</span> : (
          <>
            <h1 ref={heading} tabIndex={-1} className="mb-4 font-serif text-3xl leading-tight text-amber-100 outline-none">
              {door ? copy[door][0] : title}
            </h1>
            {door ? (
              <>
                {door === "open"
                  ? <button disabled className={action + " opacity-70"}>{copy.open[1]}</button>
                  : door === "guided" || door === "faster"
                  ? <button className={action} disabled={busy} onClick={() => startAssessment(destinations[door])}>{copy[door][1]}</button>
                  : <Link className={action} to={destinations[door]}>{copy[door][1]}</Link>}
                <button disabled={busy} className="min-h-[44px] underline underline-offset-4"
                  onClick={() => { setSelf(undefined); setDoor(undefined); }}>{copy.change}</button>
              </>
            ) : choices.map((choice, index) => (
              <button key={choice} disabled={busy} onClick={() => choose(index + 1)}
                className="min-h-[48px] rounded-2xl border border-white/25 bg-white/5 px-4 py-3 text-left leading-snug hover:bg-white/15 focus-visible:outline-amber-100">
                {choice}
              </button>
            ))}
            {failed && <p role="alert">{copy.failed}</p>}
          </>
        )}
      </section>
      <GuidedConfirmDialog open={!!pendingDestination}
        onOpenChange={open => { if (!open) setPendingDestination(undefined); }}
        onConfirm={() => { if (pendingDestination) navigate(pendingDestination); }} />
    </main>
  );
}
