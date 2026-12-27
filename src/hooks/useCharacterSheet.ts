import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useJourneyCompletion } from "@/hooks/useJourneyCompletion";
import {
    JOURNEY_ITEM_COMPLETED_EVENT,
    JOURNEY_LAST_SEEN_KEY,
    JOURNEY_MAIN,
    JOURNEY_SEQUENCE,
    stepOpen,
    type JourneyItemId,
} from "@/data/journeySequence";
import { computeQolLevel, type QolLevel } from "@/lib/qolLevel";
import { fetchTopTalentSnapshot } from "@/lib/topTalentSnapshot";
import { slicePhrase } from "@/modules/unique-business-builder/journeySlices";
import { LOAD_TIMEOUT_MS, withTimeout } from "@/lib/withTimeout";
import { awaitGuestResultSync } from "@/lib/postAuthSideEffects";
import { lineShiftsFrom, RITE_RETURN_STEP_IDS, type LineShifts } from "@/lib/initiationRite";
import { swordDrawn } from "@/lib/excaliburReadiness";

/**
 * Sasha's «Да, готов» on any readiness row (roadmap 4.1): the sword is out. The stone reads the same rule, so the
 * Uniqueness line on /path and /game/stone never disagree (judge FAIL #4). Unreadable reads as «not yet».
 */
async function readSwordDrawn(userId: string): Promise<boolean> {
    try {
        // excalibur_readiness is not in the generated types (same cast as src/lib/excaliburReadiness.ts).
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data, error } = await (supabase as any)
            .from("excalibur_readiness")
            .select("verdict")
            .eq("user_id", userId)
            .eq("verdict", "yes")
            .limit(1);
        return !error && Array.isArray(data) && swordDrawn(data);
    } catch {
        return false;
    }
}

/**
 * useCharacterSheet — read-only data layer for the Character Sheet
 * (/game/me/overview). The sheet is the save file made visible
 * (docs/02-strategy/game_of_being_you.md §13): every module already writes its
 * data, this hook only reads it. No new tables, no writes.
 *
 * Presentation-free on purpose: the layout consumes this and decides how to
 * show it.
 *
 * PRIVACY: `qol` is private to the player (§13.2). Do not pass it to any public
 * profile, matchmaking or marketplace surface.
 */

export type CharacterSheetAsset = { id: string; title: string };

export type CharacterSheetSlot = {
    id: JourneyItemId;
    label: string;
    path: string;
    done: boolean;
    /** True while a required earlier step is not done: faded, not enterable (§14.3). */
    locked: boolean;
    /** «Opens when <real event>. Inside: <result>.» Set only while `locked`. */
    lockedHint?: string;
    /** True once, right after this slot flips to done. Drives the one-time glow. */
    justCompleted: boolean;
};

export type CharacterSheetData = {
    userId: string | null;
    profileId: string | null;
    firstName: string | null;
    avatarUrl: string | null;
    /** Hex colors of the soul crystal; null until generated. */
    soulColors: string[] | null;
    /** Archetype of the current zog_snapshot (pointer first, newest as fallback); null = not discovered yet. */
    topTalent: string | null;
    missionTitle: string | null;
    /** Weakest-domain level + 8 domain scores; null = no QoL snapshot yet. */
    qol: QolLevel | null;
    assets: { count: number; top: CharacterSheetAsset[] };
    /** An offer / tagline artifact is saved in the UBB (opens Market and Co-working, §14.3). */
    offerSaved: boolean;
    /** The uniqueness phrase (J6, the stall's name) from the newest `uniqueness` artifact; null until saved. */
    uniquenessPhrase: string | null;
    /** The tagline (J7, the stall's signboard) from the newest `promise` artifact; null until saved. */
    tagline: string | null;
    /**
     * `journey_victories.step_id` of every victory the player has recorded (own rows only, RLS).
     * The real-world ones (J10–J12) open Town Hall and light the house (placeState, WP-11).
     * Empty while the table is missing or unreadable.
     */
    victories: string[];
    /**
     * The player's «Теперь я могу…» sentences from the rites of myth and mission (roadmap 4.2),
     * keyed by the Uniqueness line node they land on. Empty while `module_choices` is unreadable.
     */
    riteShifts: LineShifts;
    /** Sasha answered «Да, готов»: the sword is out (excaliburReadiness `swordDrawn`). False while unreadable. */
    swordDrawn: boolean;
};

const EMPTY: CharacterSheetData = {
    userId: null,
    profileId: null,
    firstName: null,
    avatarUrl: null,
    soulColors: null,
    topTalent: null,
    missionTitle: null,
    qol: null,
    assets: { count: 0, top: [] },
    offerSaved: false,
    uniquenessPhrase: null,
    tagline: null,
    victories: [],
    riteShifts: {},
    swordDrawn: false,
};

const TOP_ASSETS = 3;

/**
 * UBB artifacts that count as «offer / tagline saved» (§14.3, J7). The tagline step is
 * not its own artifact yet (WP-9); the promise and the value ladder are the nearest
 * saved forms of the offer. Narrow this list when WP-9 lands.
 */
const OFFER_ARTIFACT_KEYS = ["promise", "value_ladder"];

/** The J6 / J7 phrases the stall shows (journeySlices.ts maps each key to its content field). */
const PHRASE_ARTIFACT_KEYS = ["uniqueness", "promise"] as const;

const readLastSeen = (): Partial<Record<JourneyItemId, boolean>> | null => {
    try {
        const raw = window.localStorage.getItem(JOURNEY_LAST_SEEN_KEY);
        return raw ? (JSON.parse(raw) as Partial<Record<JourneyItemId, boolean>>) : null;
    } catch {
        return null;
    }
};

const writeLastSeen = (state: Record<string, boolean>) => {
    try {
        window.localStorage.setItem(JOURNEY_LAST_SEEN_KEY, JSON.stringify(state));
    } catch {
        // Private mode / quota: the glow is cosmetic, ignore.
    }
};

async function loadSheet(): Promise<CharacterSheetData> {
    // From the stored session: `auth.getUser()` is a network call that can stall and keep Home
    // on «Loading profile...» for good (#263). RLS still checks the token on every read below.
    const {
        data: { session },
    } = await supabase.auth.getSession();
    const user = session?.user ?? null;
    if (!user) return EMPTY;

    // Issue #370: read the save only after the guest Top Talent result is synced into the
    // account. Shares the one memoised run with useJourneyCompletion (the late re-read is
    // fired from there, so it is not duplicated here).
    await awaitGuestResultSync(user.id);

    // Five of the reads below are keyed by the user id, not the profile id. Start them now,
    // beside the profile lookup, so they do not wait for it (#263: in series, Home paid for
    // the profile read plus the slowest of the rest).
    const sword = readSwordDrawn(user.id);
    const userReads = Promise.all([
        supabase
            .from("user_assets")
            .select("id, title", { count: "exact" })
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(TOP_ASSETS),
        supabase
            .from("mission_participants")
            .select("mission_title")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle(),
        supabase
            .from("user_business_artifacts")
            .select("id", { count: "exact", head: true })
            .eq("user_id", user.id)
            .in("artifact_key", OFFER_ARTIFACT_KEYS),
        // Versions are append-only: the newest row of each key is the current phrase.
        supabase
            .from("user_business_artifacts")
            .select("artifact_key, content_json")
            .eq("user_id", user.id)
            .in("artifact_key", [...PHRASE_ARTIFACT_KEYS])
            .order("created_at", { ascending: false })
            .limit(20),
        supabase.from("journey_victories").select("step_id").eq("user_id", user.id),
        // Roadmap 4.2: the return sentence of each rite (own rows only, RLS).
        supabase
            .from("module_choices")
            .select("step_id, choice_text, created_at")
            .eq("user_id", user.id)
            .in("step_id", [...RITE_RETURN_STEP_IDS]),
    ]);
    // If the profile read throws below, this promise is abandoned: keep its rejection quiet.
    userReads.catch(() => {});

    // Read-only lookup; the sheet never creates a profile.
    const { data: profile, error: profileError } = await supabase
        .from("game_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();
    // A failed profile read must not pass for «no profile»: the rest of the sheet would read empty.
    if (profileError) throw profileError;

    const profileId = profile?.id ?? null;
    // soul_colors is not in the generated types (CharacterHub casts the same way).
    const row = (profile ?? {}) as {
        first_name?: string | null;
        avatar_url?: string | null;
        soul_colors?: string[] | null;
        last_zog_snapshot_id?: string | null;
        mission_statement?: string | null;
    };

    const [zog, qol, [assets, mission, offer, phrases, victories, rites]] = await Promise.all([
        // Same read as Reception: the pointer's snapshot, newest only as fallback. The pointer
        // is already on the profile row above, so it is not read a second time.
        profileId
            ? fetchTopTalentSnapshot<{ id: string; archetype_title: string | null }>(
                  profileId,
                  "id, archetype_title",
                  row.last_zog_snapshot_id ?? null,
              )
            : null,
        profileId
            ? supabase
                  .from("qol_snapshots")
                  .select("*")
                  .eq("profile_id", profileId)
                  .order("created_at", { ascending: false })
                  .limit(1)
                  .maybeSingle()
            : null,
        userReads,
    ]);

    const newestPhrase = (key: (typeof PHRASE_ARTIFACT_KEYS)[number]): string | null => {
        const rows = phrases.error ? [] : (phrases.data ?? []);
        for (const r of rows) {
            if (r.artifact_key !== key) continue;
            const phrase = slicePhrase(key, r.content_json);
            if (phrase) return phrase;
        }
        return null;
    };

    return {
        userId: user.id,
        profileId,
        firstName: row.first_name ?? null,
        avatarUrl: row.avatar_url ?? null,
        soulColors: row.soul_colors && row.soul_colors.length > 0 ? row.soul_colors : null,
        topTalent: zog?.archetype_title ?? null,
        // The mission step saves its sentence to game_profiles.mission_statement
        // (MissionDiscoveryLanding); mission_participants is the legacy wizard's row.
        // Read both, or a saved mission leaves Home and the Assets door closed (Eva, 2026-11-10).
        missionTitle: row.mission_statement?.trim() || mission.data?.mission_title || null,
        qol: computeQolLevel(qol?.data),
        assets: {
            count: assets.count ?? assets.data?.length ?? 0,
            top: (assets.data ?? []).map((a) => ({ id: a.id, title: a.title })),
        },
        offerSaved: !offer.error && (offer.count ?? 0) > 0,
        uniquenessPhrase: newestPhrase("uniqueness"),
        tagline: newestPhrase("promise"),
        victories: victories.error ? [] : (victories.data ?? []).map((v) => v.step_id),
        riteShifts: rites.error ? {} : lineShiftsFrom(rites.data ?? []),
        swordDrawn: await sword,
    };
}

export function useCharacterSheet() {
    const [data, setData] = useState<CharacterSheetData>(EMPTY);
    const [isLoading, setIsLoading] = useState(true);
    const [loadFailed, setLoadFailed] = useState(false);
    const [justCompleted, setJustCompleted] = useState<Set<JourneyItemId>>(new Set());
    const { completion, isLoading: chainLoading, loadFailed: chainFailed, recheck } = useJourneyCompletion();
    // Completion state we have already shown; seeded from the cross-visit cache.
    const seen = useRef<Partial<Record<JourneyItemId, boolean>> | null>(null);

    const refresh = useCallback(async () => {
        try {
            // Bounded: a request that never settles ends as a failed load, not as endless loading.
            setData(await withTimeout(loadSheet(), LOAD_TIMEOUT_MS, "character sheet"));
            setLoadFailed(false);
        } catch {
            // Silent fail, as ProfileOverview always did: an empty sheet is a valid sheet.
            // `loadFailed` tells a consumer that «empty» here means «unread», not «nothing done».
            setLoadFailed(true);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        refresh();
    }, [refresh]);

    // «Try again» after a failed or timed-out load: back to loading, re-read both halves.
    const retry = useCallback(() => {
        setIsLoading(true);
        recheck();
        refresh();
    }, [recheck, refresh]);

    // The seam: a completed item re-evaluates the chain and re-reads the save.
    useEffect(() => {
        const onCompleted = () => {
            recheck();
            refresh();
        };
        window.addEventListener(JOURNEY_ITEM_COMPLETED_EVENT, onCompleted);
        return () => window.removeEventListener(JOURNEY_ITEM_COMPLETED_EVENT, onCompleted);
    }, [recheck, refresh]);

    // Diff against what the player last saw: false→true lights once. With no
    // cache (first ever visit) nothing glows; the chain just appears as it is.
    useEffect(() => {
        if (chainLoading) return;
        const previous = seen.current ?? readLastSeen();
        if (previous) {
            const fresh = JOURNEY_SEQUENCE.filter((i) => completion[i.id] && previous[i.id] === false).map((i) => i.id);
            if (fresh.length > 0) setJustCompleted((s) => new Set([...s, ...fresh]));
        }
        seen.current = { ...completion };
        writeLastSeen(completion);
    }, [completion, chainLoading]);

    // Same order as the JOURNEY pane: the main sequence only (§14.2). Extras stay out.
    const isDone = (id: JourneyItemId) =>
        // "Discover your mission" has no predicate in journeySequence; a committed
        // mission is the artifact that satisfies it.
        completion[id] || (id === "discover-mission" && !!data.missionTitle);
    const chain: CharacterSheetSlot[] = JOURNEY_MAIN.map((item) => {
        const done = isDone(item.id);
        // Closed = a required step is not done yet (§14.3). Reads the sequence, not a flag.
        // R4g: the myth rite (its return sentence saved) opens «Discover your mission» ahead of the top talent.
        const locked =
            !done &&
            !stepOpen(item, (id) => (id === "myth-rite" ? !!data.riteShifts?.myth : isDone(id as JourneyItemId)));
        return {
            id: item.id,
            label: item.label,
            path: item.path,
            done,
            locked,
            lockedHint: locked ? item.lockedHint : undefined,
            justCompleted: justCompleted.has(item.id),
        };
    });

    return {
        ...data,
        chain,
        isLoading: isLoading || chainLoading,
        // Either half unread: «empty» means «unread», not «nothing done».
        loadFailed: loadFailed || chainFailed,
        refresh,
        retry,
    };
}
