import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { SupabaseClient } from "@supabase/supabase-js";
import GuidedConfirmDialog from "@/modules/zone-of-genius/GuidedConfirmDialog";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { chestKeyCopy } from "@/data/chestKeyCopy";
import { supabase } from "@/integrations/supabase/client";
import { chestDoor, expired } from "@/lib/chestKey";
import { useFocusMode } from "@/lib/focusMode";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";
import { Preparation } from "./ChestPath";

// Matches 20261224090000_chest_keys.sql until generated types include that table.
// This is the existing client/session, not a new connection or a runtime fallback.
type ChestKeyRow = { profile_id: string; self: number; ai: number; answered_at: string };
const chestKeys = supabase as unknown as SupabaseClient<{
  public: {
    Tables: {
      chest_keys: {
        Row: ChestKeyRow;
        Insert: Omit<ChestKeyRow, "answered_at"> & { answered_at?: string };
        Update: Partial<ChestKeyRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}>;

const destinations = {
  prep: "/game/chest?prepare=1",
  guided: "/zone-of-genius/assessment?chest=1",
  faster: "/zone-of-genius/entry?mode=faster&chest=1",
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
  const [params] = useSearchParams();
  const edit = params.has("edit");
  const navigate = useNavigate();
  const [pendingDestination, setPendingDestination] = useState<string>();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const id = await getOrCreateGameProfileId();
      const { data, error } = await chestKeys.from("chest_keys").select("*").eq("profile_id", id).returns<ChestKeyRow[]>().maybeSingle();
      if (error) throw error;
      if (!active) return;
      if (!edit && data && !expired(data.answered_at)) setDoor(chestDoor(data.self, data.ai));
      setProfile(id);
    }
    load().catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt, edit]);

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
      const { error } = await chestKeys.from("chest_keys").upsert({
        profile_id: profile, self, ai: value, answered_at: new Date().toISOString(),
      });
      if (error) throw error;
      if (edit || params.has("prepare")) navigate("/game/chest", { replace: true });
      setDoor(chestDoor(self, value));
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const preparing = door === "prep" && params.has("prepare");
  const [title, ...choices] = self ? copy.ai : copy.self;
  return (
    <main className="fixed inset-0 z-50 overflow-y-auto text-white"
      style={{ background: "radial-gradient(ellipse at 50% 0%, #494067, #191b36 60%, #101225)" }}>
      <section className="mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-center gap-3 px-5 py-8 text-center">
        {!profile ? failed ? (
          <button className={action} onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>{copy.retry}</button>
        ) : <span role="status">…</span> : preparing ? <Preparation /> : (
          <>
            {door && (
              <svg aria-hidden="true" viewBox="0 0 120 100" className={`mx-auto w-32 text-amber-200 ${door === "open" ? "drop-shadow-[0_0_16px_gold]" : "opacity-65"}`}
                fill="#342942" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <path d="M16 48h88v38H16z M29 48v38m62-38v38" />
                <path transform={door === "open" ? "translate(0 -22)" : undefined}
                  d="M16 48V38Q16 24 30 24H90Q104 24 104 38V48Z M29 48V24m62 24V24" />
                <path fill="currentColor" d="M54 45H66V57L60 61L54 57Z" />
              </svg>
            )}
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
