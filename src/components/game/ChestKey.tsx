import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { SupabaseClient } from "@supabase/supabase-js";
import GuidedConfirmDialog from "@/modules/zone-of-genius/GuidedConfirmDialog";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { chestKeyCopy } from "@/data/chestKeyCopy";
import { supabase } from "@/integrations/supabase/client";
import { chestDoor, expired } from "@/lib/chestKey";
import { markSynced, newerThan, readLocal, writeLocal, type ChestAnswers } from "@/lib/chestKeyStore";
import { useFocusMode } from "@/lib/focusMode";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { ChestAIPath, ChestThen, Preparation, useMoonLine } from "./ChestPath";
import "./ChestKey.css";

// Matches 20261224090000_chest_keys.sql until generated types include that table.
// This is the existing client/session, not a new connection.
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
// Row 35 (#960): the questions never wait on the backend longer than this.
const LOAD_CAP_MS = 2500;

async function signedInSession() {
  const { data } = await supabase.auth.getSession();
  return !!data.session;
}

// Sends answers to chest_keys. Resolves to the profile id, or undefined when signed out.
// Throws when the table or request fails; callers keep the answers on the device.
async function send(answers: ChestAnswers) {
  if (!(await signedInSession())) return undefined;
  const id = await getOrCreateGameProfileId();
  const { error } = await chestKeys.from("chest_keys").upsert({ profile_id: id, ...answers });
  if (error) throw error;
  markSynced(answers.answered_at);
  return id;
}

export default function ChestKey() {
  useFocusMode(true);
  const { i18n } = useTranslation();
  const lang = i18n.language.split("-")[0];
  const copy = chestKeyCopy[lang === "ru" || lang === "es" ? lang : "en"];
  const [profile, setProfile] = useState<string>();
  const [self, setSelf] = useState<number>();
  const [door, setDoor] = useState<ReturnType<typeof chestDoor>>();
  // The date of the saved answers: the chest names the day it asks again.
  const [answeredAt, setAnsweredAt] = useState<string>();
  const moonLine = useMoonLine(answeredAt);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const sheet = useCharacterSheet();
  const [params] = useSearchParams();
  const edit = params.has("edit");
  const navigate = useNavigate();
  const [pendingDestination, setPendingDestination] = useState<string>();
  const heading = useRef<HTMLHeadingElement>(null);
  // Set once the player touches the questions, so a late backend answer never overrides them.
  const touched = useRef(false);

  // Sends unsent local answers; keeps them (and says so) when the backend does not answer.
  async function flush(answers: ChestAnswers) {
    try {
      const id = await send(answers);
      if (id) setProfile(id);
      setPending(false);
    } catch {
      setPending(await signedInSession().catch(() => false));
    }
  }

  useEffect(() => {
    let active = true;
    const cap = window.setTimeout(() => { if (active) setReady(true); }, LOAD_CAP_MS);
    const apply = (a: ChestAnswers) => {
      if (!edit && !touched.current && !expired(a.answered_at)) { setAnsweredAt(a.answered_at); setDoor(chestDoor(a.self, a.ai)); }
    };
    async function load() {
      const local = readLocal();
      if (local) { apply(local); setReady(true); }
      if (!(await signedInSession())) return;
      const id = await getOrCreateGameProfileId();
      if (!active) return;
      setProfile(id);
      if (local && !local.synced) { await flush(local); return; }
      const { data, error } = await chestKeys.from("chest_keys").select("*").eq("profile_id", id).returns<ChestKeyRow[]>().maybeSingle();
      if (error || !data || !active) return;
      if (local && !newerThan(data, local)) return;
      const remote = { self: data.self, ai: data.ai, answered_at: data.answered_at };
      writeLocal(remote, true);
      apply(remote);
    }
    // A missing table or a failed request is not an error screen: the questions are already here.
    load().catch(() => {}).finally(() => { if (active) setReady(true); });
    const online = () => { const stored = readLocal(); if (stored && !stored.synced) void flush(stored); };
    window.addEventListener("online", online);
    return () => { active = false; window.clearTimeout(cap); window.removeEventListener("online", online); };
  }, [edit]);

  useEffect(() => { heading.current?.focus(); }, [ready, self, door]);

  async function startAssessment(destination: string) {
    if (busy) return;
    if (!profile) return navigate(destination);
    setBusy(true);
    const { data, error } = await supabase.from("game_profiles")
      .select("last_zog_snapshot_id").eq("id", profile).single();
    setBusy(false);
    // A failed read must never silently bypass the overwrite confirmation.
    if (error || !data || data.last_zog_snapshot_id) setPendingDestination(destination);
    else navigate(destination);
  }

  function choose(value: number) {
    touched.current = true;
    if (!self) return setSelf(value);
    const answers = { self, ai: value, answered_at: new Date().toISOString() };
    writeLocal(answers, false);
    if (edit || params.has("prepare")) navigate("/game/chest", { replace: true });
    setAnsweredAt(answers.answered_at);
    setDoor(chestDoor(self, value));
    void flush(answers);
  }

  const preparing = door === "prep" && params.has("prepare");
  const [title, ...choices] = self ? copy.ai : copy.self;
  return (
    <main className="fixed inset-0 z-50 overflow-y-auto text-white"
      style={{ background: "radial-gradient(ellipse at 50% 0%, #494067, #191b36 60%, #101225)" }}>
      <section className="mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-center gap-3 px-5 py-8 text-center">
        {!ready && !self && !door ? <span role="status">…</span> : preparing ? <Preparation answeredAt={answeredAt} /> : (
          <>
            {door && (
              <div className={`chest-scene${door === "open" ? " chest-scene--open" : ""}`} data-testid="chest-scene">
                <span className="chest-scene__glow" data-testid="chest-glow" aria-hidden="true" />
                <svg aria-hidden="true" viewBox="0 0 120 100" className={`chest-scene__chest mx-auto w-32 text-amber-200 ${door === "open" ? "drop-shadow-[0_0_16px_gold]" : "opacity-65"}`}
                  fill="#342942" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <path d="M16 48h88v38H16z M29 48v38m62-38v38" />
                  <path transform={door === "open" ? "translate(0 -22)" : undefined}
                    d="M16 48V38Q16 24 30 24H90Q104 24 104 38V48Z M29 48V24m62 24V24" />
                  <path fill="currentColor" d="M54 45H66V57L60 61L54 57Z" />
                </svg>
              </div>
            )}
            <h1 ref={heading} tabIndex={-1} className="mb-4 font-serif text-3xl leading-tight text-amber-100 outline-none">
              {door ? copy[door][0] : title}
            </h1>
            {door ? (
              <>
                {door === "prep" && <p className="-mt-2 mb-2">{moonLine}</p>}
                {door === "open"
                  ? <button disabled className={action + " opacity-70"}>{copy.open[1]}</button>
                  : door === "guided" || door === "faster"
                  ? <button className={action} disabled={busy} onClick={() => startAssessment(destinations[door])}>{copy[door][1]}</button>
                  : <Link className={action} to={destinations[door]}>{copy[door][1]}</Link>}
                {(door === "guided" || door === "faster") && (
                  sheet.topTalent ? <ChestAIPath mode={door} talent={sheet.topTalent} /> : <ChestThen />
                )}
                <button disabled={busy} className="min-h-[44px] underline underline-offset-4"
                  onClick={() => { touched.current = true; setSelf(undefined); setDoor(undefined); }}>{copy.change}</button>
              </>
            ) : choices.map((choice, index) => (
              <button key={choice} disabled={busy} onClick={() => choose(index + 1)}
                className="min-h-[48px] rounded-2xl border border-white/25 bg-white/5 px-4 py-3 text-left leading-snug hover:bg-white/15 focus-visible:outline-amber-100">
                {choice}
              </button>
            ))}
            {pending && <p role="status" className="text-sm text-white/70">{copy.pending}</p>}
          </>
        )}
      </section>
      <GuidedConfirmDialog open={!!pendingDestination}
        onOpenChange={open => { if (!open) setPendingDestination(undefined); }}
        onConfirm={() => { if (pendingDestination) navigate(pendingDestination); }} />
    </main>
  );
}
