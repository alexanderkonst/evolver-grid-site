import { supabase } from "@/integrations/supabase/client";
import { awardXp } from "@/lib/xpSystem";
import { awardFirstTimeBonus } from "@/lib/xpService";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";
import { withRetry } from "@/lib/withRetry";
import { fetchTopTalentSnapshot } from "@/lib/topTalentSnapshot";
import { AppleseedData } from "./appleseedGenerator";
import { ExcaliburData } from "./excaliburGenerator";
import { SNAPSHOT_PENDING_SENTINEL } from "./snapshotSentinel";
import i18n from "@/i18n/config";
// Day 62 (Sasha 2026-05-05): cache invalidation on every successful
// snapshot write. The zogSnapshotCache (in-memory + sessionStorage,
// see src/lib/zogSnapshotCache.ts) was added Day 60 to make
// /game/me/zone-of-genius surfaces paint instantly. But saveAppleseed
// + saveExcalibur weren't clearing the cache after writing fresh
// data — so the deeper-view tab kept rendering the pre-save snapshot
// from sessionStorage even though Supabase had the new data. Sasha's
// friend's "two different appleseeds" bug. Clearing the cache here
// makes the next read on any surface miss the cache, hit Supabase,
// and pick up the just-written row.
import { clearCachedZogSnapshot } from "@/lib/zogSnapshotCache";
// Issue #45 (Sasha 2026-10-14): surface the real PostgrestError instead of
// collapsing every DB failure into a generic "Failed to save" toast.
import { formatSupabaseError, supabaseErrorFields } from "./formatSupabaseError";

// LocalStorage keys for guest data
const GUEST_APPLESEED_KEY = "guest_appleseed_data";
const GUEST_AI_RESPONSE_KEY = "guest_ai_response";
const GUEST_EXCALIBUR_KEY = "guest_excalibur_data";

/**
 * Save Appleseed data to localStorage (for guests before signup)
 */
export const saveAppleseedToLocalStorage = (appleseed: AppleseedData, aiResponse?: string): void => {
  try {
    localStorage.setItem(GUEST_APPLESEED_KEY, JSON.stringify(appleseed));
    if (aiResponse) {
      localStorage.setItem(GUEST_AI_RESPONSE_KEY, aiResponse);
    }
  } catch (e) {
    console.error("Failed to save appleseed to localStorage:", e);
  }
};

/**
 * Load Appleseed data from localStorage (for guests)
 */
export const loadAppleseedFromLocalStorage = (): { appleseed: AppleseedData | null; aiResponse: string | null } => {
  try {
    const appleseedStr = localStorage.getItem(GUEST_APPLESEED_KEY);
    const aiResponse = localStorage.getItem(GUEST_AI_RESPONSE_KEY);
    return {
      appleseed: appleseedStr ? JSON.parse(appleseedStr) : null,
      aiResponse,
    };
  } catch {
    return { appleseed: null, aiResponse: null };
  }
};

/**
 * Save Excalibur data to localStorage (for guests)
 */
export const saveExcaliburToLocalStorage = (excalibur: ExcaliburData): void => {
  try {
    localStorage.setItem(GUEST_EXCALIBUR_KEY, JSON.stringify(excalibur));
  } catch (e) {
    console.error("Failed to save excalibur to localStorage:", e);
  }
};

/**
 * Load Excalibur data from localStorage
 */
export const loadExcaliburFromLocalStorage = (): ExcaliburData | null => {
  try {
    const str = localStorage.getItem(GUEST_EXCALIBUR_KEY);
    return str ? JSON.parse(str) : null;
  } catch {
    return null;
  }
};

/**
 * Clear all guest data from localStorage (after successful migration)
 */
export const clearGuestData = (): void => {
  localStorage.removeItem(GUEST_APPLESEED_KEY);
  localStorage.removeItem(GUEST_AI_RESPONSE_KEY);
  localStorage.removeItem(GUEST_EXCALIBUR_KEY);
  localStorage.removeItem("inviter_id");
};

/**
 * Migrate guest data from localStorage to database after signup
 * Returns true if migration was successful
 */
export const migrateGuestDataToProfile = async (): Promise<{
  success: boolean;
  migratedAppleseed: boolean;
  migratedExcalibur: boolean;
  error?: string
}> => {
  try {
    const { appleseed, aiResponse } = loadAppleseedFromLocalStorage();
    const excalibur = loadExcaliburFromLocalStorage();

    // Nothing buffered — nothing to migrate.
    if (!appleseed && !excalibur) {
      return { success: true, migratedAppleseed: false, migratedExcalibur: false };
    }

    // Issue #48 P0 #3: if the signed-in user ALREADY has a saved snapshot,
    // the guest buffer is stale (e.g. an old result left in localStorage on
    // a shared browser, or this user's own recovery buffer that's already
    // persisted in the DB). Re-saving it on every SIGNED_IN was raising a
    // spurious "Failed to save Appleseed" toast on load. Clear the buffer
    // and skip the write — the DB snapshot is the source of truth.
    const existing = await loadSavedData();
    if (existing.snapshotId) {
      clearGuestData();
      return { success: true, migratedAppleseed: false, migratedExcalibur: false };
    }

    let migratedAppleseed = false;
    let migratedExcalibur = false;
    let sawFailure = false;

    if (appleseed) {
      const result = await saveAppleseed(appleseed, aiResponse || undefined);
      if (result.success) {
        migratedAppleseed = true;
      } else {
        sawFailure = true;
      }
    }

    if (excalibur) {
      const result = await saveExcalibur(excalibur);
      if (result.success) {
        migratedExcalibur = true;
      } else {
        sawFailure = true;
      }
    }

    if (migratedAppleseed || migratedExcalibur) {
      // Clear guest data after successful migration.
      clearGuestData();
    } else if (sawFailure) {
      // Issue #48 P0 #3: a failed migrate must NOT retry on every page
      // load. Report once and clear the stale buffer so the loop stops.
      // The data is not silently lost for a legitimate user — a real
      // first-time signup with no existing snapshot that genuinely fails
      // to save is rare (transient blips are already retried inside
      // saveAppleseed via withRetry), and the alternative (toast on every
      // reload forever) is worse.
      console.error(
        "[saveToDatabase] migrateGuestDataToProfile: migrate failed; clearing stale guest buffer to stop the retry loop.",
      );
      clearGuestData();
    }

    return { success: true, migratedAppleseed, migratedExcalibur };
  } catch (err) {
    // On an unexpected error, still clear the buffer so we don't re-enter
    // this path (and its failure) on every subsequent SIGNED_IN.
    clearGuestData();
    return {
      success: false,
      migratedAppleseed: false,
      migratedExcalibur: false,
      error: err instanceof Error ? err.message : "Migration failed"
    };
  }
};

/**
 * Get the user's game profile ID (supports both authenticated and guest users)
 */
const getProfileId = async (): Promise<string | null> => {
  try {
    const profileId = await getOrCreateGameProfileId();
    console.log("[saveToDatabase] getProfileId result:", profileId ? "found" : "null");
    return profileId;
  } catch (err) {
    console.error("[saveToDatabase] getProfileId error:", err);
    return null;
  }
};

/**
 * Get or create a ZoG snapshot for the user.
 *
 * Day 119 (Profile Space D1, Sasha 2026-07-09): history requires
 * retakes to APPEND a new row instead of silently overwriting the
 * latest one. The rule: if the latest existing row is COMPLETE (has
 * non-null excalibur_data — the full assessment ran to completion),
 * a fresh call here means a NEW assessment run has started, so we
 * insert a brand-new row. If the latest row is INCOMPLETE (a partial
 * run — e.g. Appleseed saved but Excalibur hasn't generated yet), we
 * keep reusing it so within-run saves (saveAppleseed → saveExcalibur)
 * land on the same row instead of fragmenting one run into two.
 *
 * Returns the snapshot ID.
 */
const getOrCreateSnapshot = async (
  profileId: string
): Promise<{ id: string; xp_awarded: boolean | null; excalibur_generated_at: string | null }> => {
  // Check if snapshot exists
  const { data: existing } = await supabase
    .from("zog_snapshots")
    .select("id, xp_awarded, excalibur_generated_at, excalibur_data")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existing && existing.excalibur_data == null) {
    // Latest row is a partial run (no Excalibur yet) — keep reusing it.
    return {
      id: existing.id,
      xp_awarded: existing.xp_awarded,
      excalibur_generated_at: existing.excalibur_generated_at,
    };
  }

  // Either no snapshot exists yet, or the latest one is COMPLETE
  // (excalibur_data present) — insert a fresh row so history is
  // preserved. Create minimal snapshot (will be filled by Appleseed)
  const { data: newSnapshot, error } = await supabase
    .from("zog_snapshots")
    .insert({
      profile_id: profileId,
      archetype_title: SNAPSHOT_PENDING_SENTINEL,
      core_pattern: SNAPSHOT_PENDING_SENTINEL,
      top_ten_talents: [],
      top_three_talents: [],
      xp_awarded: false,
    })
    .select("id, xp_awarded, excalibur_generated_at")
    .single();

  if (error) throw error;
  return {
    id: newSnapshot.id,
    xp_awarded: newSnapshot.xp_awarded,
    excalibur_generated_at: newSnapshot.excalibur_generated_at,
  };
};

/**
 * Save Appleseed data to the user's ZoG snapshot
 * For guests: saves to localStorage only
 * For authenticated users: saves to database
 */
export const saveAppleseed = async (
  appleseed: AppleseedData,
  aiResponseRaw?: string
): Promise<{ success: boolean; snapshotId?: string; xpAwarded?: number; firstTimeBonus?: number; error?: string }> => {
  try {
    // Check if user is authenticated
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Guest user - save to localStorage only
      saveAppleseedToLocalStorage(appleseed, aiResponseRaw);
      console.log("[saveToDatabase] Guest save to localStorage successful");
      return { success: true };
    }

    // Authenticated user - save to database
    const profileId = await getProfileId();
    if (!profileId) {
      // Day 66 (Sasha 2026-05-16) — Wave A1 fix. Was: silently fall back
      // to localStorage and return success=true. Authed users seeing
      // "saved" toast while DB was empty was the smoking gun behind the
      // "two different appleseeds in two tabs" class of bugs. Now we
      // still buffer to localStorage (defensive recovery in case the
      // user retries), but return success=false with a specific error
      // so the caller's catch surfaces a destructive toast.
      console.warn("[saveToDatabase] Profile not found for authenticated user");
      saveAppleseedToLocalStorage(appleseed, aiResponseRaw);
      return {
        success: false,
        error: "Profile not found — your data is buffered locally; please retry.",
      };
    }

    const snapshot = await getOrCreateSnapshot(profileId);

    // Update snapshot with Appleseed data. Day 66 wave C2 (Sasha
    // 2026-05-16): wrapped in withRetry — transient network blips
    // mid-save now retry up to 3 times before surfacing failure.
    // Issue #45 (Sasha 2026-10-14): `.select("id")` so the update
    // RETURNS the affected rows. An RLS UPDATE denial does NOT raise an
    // error — PostgREST silently filters the row and the update hits 0
    // rows. Without the select we'd happily report success while the old
    // snapshot stayed. Now we fail loudly when the row isn't returned.
    const { data: updatedRows, error } = await withRetry(() =>
      supabase
        .from("zog_snapshots")
        .update({
          appleseed_data: JSON.parse(JSON.stringify(appleseed)),
          appleseed_generated_at: new Date().toISOString(),
          ai_response_raw: aiResponseRaw || null,
          // Also update archetype from Appleseed
          archetype_title: appleseed.vibrationalKey.name,
          core_pattern: appleseed.bullseyeSentence,
          top_three_talents: appleseed.threeLenses.actions.slice(0, 3),
          // i18n: stamp the UI language the AI generated this appleseed in.
          output_language: i18n.resolvedLanguage,
        })
        .eq("id", snapshot.id)
        .select("id"),
    );

    if (error) throw error;
    if (!updatedRows || updatedRows.length === 0) {
      throw new Error(
        `ZoG snapshot Appleseed update affected 0 rows (snapshot ${snapshot.id}). ` +
          "The row exists but the UPDATE was silently filtered — most likely a " +
          'missing/denied RLS UPDATE policy ("Users can update own ZoG snapshots") ' +
          "on zog_snapshots. Your retake could not overwrite the existing snapshot.",
      );
    }

    // Day 66 (Sasha 2026-05-16) — Wave A2 fix. Pointer UPDATE now captures
    // its error and throws — was silently swallowed (the Supabase client
    // resolves with `{ data, error }`, doesn't throw on its own). Before
    // this, a failed pointer write left the snapshot row in place but
    // `last_zog_snapshot_id` null, and the user saw "saved" — exactly the
    // same class of bug we fixed in the QoL save flow in wave 8.
    // Wave C2 (Day 66): also wrapped in withRetry.
    const { error: pointerError } = await withRetry(() =>
      supabase
        .from("game_profiles")
        .update({
          last_zog_snapshot_id: snapshot.id,
          zone_of_genius_completed: true,
          onboarding_stage: "zog_complete",
          updated_at: new Date().toISOString(),
        })
        .eq("id", profileId),
    );
    if (pointerError) throw pointerError;

    let xpAwarded = 0;
    let firstTimeBonus = 0;
    if (!snapshot.xp_awarded) {
      const xpResult = await awardXp(profileId, 100, "uniqueness");
      if (xpResult.success) {
        xpAwarded = 100;
        await supabase.from("zog_snapshots").update({ xp_awarded: true }).eq("id", snapshot.id);
        const bonusResult = await awardFirstTimeBonus(profileId, "first_zog_complete", 100, 2, "uniqueness");
        if (bonusResult.awarded) {
          firstTimeBonus = bonusResult.xp;
        }
      }
    }

    // Day 62 (Sasha 2026-05-05): cache invalidation. Without this,
    // tabs that already loaded /game/me/zone-of-genius would keep
    // rendering the pre-save snapshot from sessionStorage. Next read
    // on any surface now misses the cache → hits Supabase → picks up
    // the row we just wrote. See import comment for the full bug
    // story.
    clearCachedZogSnapshot();

    return { success: true, snapshotId: snapshot.id, xpAwarded, firstTimeBonus };
  } catch (err) {
    // Issue #45 (Sasha 2026-10-14): log the structured PostgrestError fields
    // and surface the real message instead of the generic fallback.
    console.error("[saveToDatabase] saveAppleseed error:", supabaseErrorFields(err), err);
    return {
      success: false,
      error: formatSupabaseError(err, "Failed to save Appleseed"),
    };
  }
};

/**
 * Save Excalibur data to the user's existing ZoG snapshot
 * Falls back to localStorage if profile not found
 */
export const saveExcalibur = async (
  excalibur: ExcaliburData
): Promise<{ success: boolean; xpAwarded?: number; firstTimeBonus?: number; error?: string }> => {
  try {
    // Check if user is authenticated first
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Guest user - save to localStorage only
      saveExcaliburToLocalStorage(excalibur);
      console.log("[saveToDatabase] Guest Excalibur save to localStorage successful");
      return { success: true };
    }

    const profileId = await getProfileId();
    if (!profileId) {
      // Day 66 (Sasha 2026-05-16) — same fix as saveAppleseed. Buffer to
      // localStorage but return success=false so the caller surfaces a
      // destructive toast instead of pretending all is well.
      console.warn("[saveToDatabase] Profile not found for authenticated user (Excalibur)");
      saveExcaliburToLocalStorage(excalibur);
      return {
        success: false,
        error: "Profile not found — your data is buffered locally; please retry.",
      };
    }

    // Get latest snapshot
    const { data: snapshot } = await supabase
      .from("zog_snapshots")
      .select("id, excalibur_generated_at")
      .eq("profile_id", profileId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!snapshot) {
      // No snapshot yet - create one first
      console.log("[saveToDatabase] No snapshot found, creating one for Excalibur save");
      const newSnapshot = await getOrCreateSnapshot(profileId);

      // Update with Excalibur data. Wave C2 (Day 66): withRetry wrap.
      // Issue #45: `.select()` + 0-row guard (see saveAppleseed rationale).
      const { data: updatedRows, error } = await withRetry(() =>
        supabase
          .from("zog_snapshots")
          .update({
            excalibur_data: JSON.parse(JSON.stringify(excalibur)),
            excalibur_generated_at: new Date().toISOString(),
          })
          .eq("id", newSnapshot.id)
          .select("id"),
      );

      if (error) throw error;
      if (!updatedRows || updatedRows.length === 0) {
        throw new Error(
          `ZoG snapshot Excalibur update affected 0 rows (snapshot ${newSnapshot.id}). ` +
            "The row exists but the UPDATE was silently filtered — most likely a " +
            "missing/denied RLS UPDATE policy on zog_snapshots.",
        );
      }

      // Day 66 (Sasha 2026-05-16) — capture pointer-write error + retry.
      const { error: pointerError } = await withRetry(() =>
        supabase
          .from("game_profiles")
          .update({
            onboarding_stage: "offer_complete",
            excalibur_data: JSON.parse(JSON.stringify(excalibur)),
            updated_at: new Date().toISOString(),
          })
          .eq("id", profileId),
      );
      if (pointerError) throw pointerError;

      // Day 62 (Sasha 2026-05-05): cache invalidation. See top-of-
      // file import comment for the full bug story.
      clearCachedZogSnapshot();

      return { success: true, xpAwarded: 0, firstTimeBonus: 0 };
    }

    // Update snapshot with Excalibur data. Wave C2 (Day 66): withRetry.
    // Issue #45: `.select()` + 0-row guard (see saveAppleseed rationale).
    const { data: updatedRows, error } = await withRetry(() =>
      supabase
        .from("zog_snapshots")
        .update({
          excalibur_data: JSON.parse(JSON.stringify(excalibur)),
          excalibur_generated_at: new Date().toISOString(),
        })
        .eq("id", snapshot.id)
        .select("id"),
    );

    if (error) throw error;
    if (!updatedRows || updatedRows.length === 0) {
      throw new Error(
        `ZoG snapshot Excalibur update affected 0 rows (snapshot ${snapshot.id}). ` +
          "The row exists but the UPDATE was silently filtered — most likely a " +
          "missing/denied RLS UPDATE policy on zog_snapshots.",
      );
    }

    // Day 66 (Sasha 2026-05-16) — capture pointer-write error so a failed
    // game_profiles update raises the destructive toast instead of being
    // silently swallowed by the .update() resolution. Wave C2: retry wrap.
    const { error: pointerError } = await withRetry(() =>
      supabase
        .from("game_profiles")
        .update({
          onboarding_stage: "offer_complete",
          excalibur_data: JSON.parse(JSON.stringify(excalibur)),
          updated_at: new Date().toISOString(),
        })
        .eq("id", profileId),
    );
    if (pointerError) throw pointerError;

    let xpAwarded = 0;
    let firstTimeBonus = 0;
    if (!snapshot.excalibur_generated_at) {
      const xpResult = await awardXp(profileId, 200, "uniqueness");
      if (xpResult.success) {
        xpAwarded = 200;
        const bonusResult = await awardFirstTimeBonus(profileId, "first_genius_offer", 200, 2, "uniqueness");
        if (bonusResult.awarded) {
          firstTimeBonus = bonusResult.xp;
        }
      }
    }

    // Day 62 (Sasha 2026-05-05): cache invalidation. See top-of-file
    // import comment for the full bug story.
    clearCachedZogSnapshot();

    return { success: true, xpAwarded, firstTimeBonus };
  } catch (err) {
    // Day 66 (Sasha 2026-05-16) — Wave A1 + A3 fix. Was: silently fall
    // back to localStorage and return success=true ("so user doesn't
    // see error"). That comment was the bug — it hid every DB failure
    // (RLS denial, network drop, schema mismatch, pointer-write
    // error) from the user. They'd see the saved toast, navigate, and
    // on next device sign-in find their Excalibur gone. Now: still
    // buffer to localStorage as a defensive recovery (so the data
    // isn't lost in the user's session), but return success=false
    // with the actual error so the caller raises a destructive toast.
    // Issue #45 (Sasha 2026-10-14): log the structured PostgrestError fields
    // and surface the real message instead of the generic fallback.
    console.error("[saveToDatabase] saveExcalibur error:", supabaseErrorFields(err), err);
    saveExcaliburToLocalStorage(excalibur);
    return {
      success: false,
      error: formatSupabaseError(err, "Failed to save Excalibur"),
    };
  }
};

/**
 * A4: «Accept the quest». Marks the reveal's micro-quest as accepted inside the saved reveal
 * JSON (`topTalentProfile.micro_quest_accepted_at`), so the Quest Board can list it. No quest
 * table holds a not-yet-done quest, and this change adds no table or column.
 *
 * Guests: the localStorage copy. Signed in: the current snapshot's `appleseed_data` only
 * (nothing else on the row is touched).
 */
export const acceptMicroQuest = async (appleseed: AppleseedData): Promise<{ success: boolean; appleseed?: AppleseedData }> => {
  const profile = appleseed.topTalentProfile;
  if (!profile?.micro_quest) return { success: false };
  const accepted: AppleseedData = {
    ...appleseed,
    topTalentProfile: { ...profile, micro_quest_accepted_at: new Date().toISOString() },
  };
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      saveAppleseedToLocalStorage(accepted);
      return { success: true, appleseed: accepted };
    }
    const profileId = await getProfileId();
    if (!profileId) return { success: false };
    const snapshot = await fetchTopTalentSnapshot<{ id: string }>(profileId, "id");
    if (!snapshot) return { success: false };
    const { data: rows, error } = await withRetry(() =>
      supabase
        .from("zog_snapshots")
        .update({ appleseed_data: JSON.parse(JSON.stringify(accepted)) })
        .eq("id", snapshot.id)
        .select("id"),
    );
    if (error || !rows || rows.length === 0) throw error ?? new Error("micro-quest update affected 0 rows");
    clearCachedZogSnapshot();
    return { success: true, appleseed: accepted };
  } catch (err) {
    console.error("[saveToDatabase] acceptMicroQuest error:", supabaseErrorFields(err), err);
    return { success: false };
  }
};

/**
 * #605 A6: save the player's own words for their top talent as version 1.1 of the reveal.
 * Same storage as `acceptMicroQuest`: guests, the localStorage copy; signed in, the current
 * snapshot's `appleseed_data` only. The AI's first version is kept as it was.
 */
export const saveOwnWords = async (appleseed: AppleseedData, words: string): Promise<{ success: boolean; appleseed?: AppleseedData }> => {
  const profile = appleseed.topTalentProfile;
  const text = words.trim();
  if (!profile || !text) return { success: false };
  const next: AppleseedData = {
    ...appleseed,
    topTalentProfile: { ...profile, own_words: text, own_words_version: "1.1" },
  };
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      saveAppleseedToLocalStorage(next);
      return { success: true, appleseed: next };
    }
    const profileId = await getProfileId();
    if (!profileId) return { success: false };
    const snapshot = await fetchTopTalentSnapshot<{ id: string }>(profileId, "id");
    if (!snapshot) return { success: false };
    const { data: rows, error } = await withRetry(() =>
      supabase
        .from("zog_snapshots")
        .update({ appleseed_data: JSON.parse(JSON.stringify(next)) })
        .eq("id", snapshot.id)
        .select("id"),
    );
    if (error || !rows || rows.length === 0) throw error ?? new Error("own-words update affected 0 rows");
    clearCachedZogSnapshot();
    return { success: true, appleseed: next };
  } catch (err) {
    console.error("[saveToDatabase] saveOwnWords error:", supabaseErrorFields(err), err);
    return { success: false };
  }
};

/**
 * Load saved Appleseed and Excalibur data for the current user
 */
export const loadSavedData = async (): Promise<{
  appleseed: AppleseedData | null;
  excalibur: ExcaliburData | null;
  snapshotId: string | null;
}> => {
  try {
    // First check localStorage for guest data
    const localAppleseed = loadAppleseedFromLocalStorage();
    const localExcalibur = loadExcaliburFromLocalStorage();

    // Check if user is authenticated
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Guest user - return localStorage data
      return {
        appleseed: localAppleseed.appleseed,
        excalibur: localExcalibur,
        snapshotId: null
      };
    }

    const profileId = await getProfileId();
    if (!profileId) {
      // Return localStorage fallback if no profile
      return {
        appleseed: localAppleseed.appleseed,
        excalibur: localExcalibur,
        snapshotId: null
      };
    }

    // The profile's CURRENT Top Talent: pointer first, newest as fallback
    // (shared with Home, see lib/topTalentSnapshot.ts).
    const snapshot = await fetchTopTalentSnapshot<{
      id: string;
      appleseed_data: unknown;
      excalibur_data: unknown;
    }>(profileId, "id, appleseed_data, excalibur_data");

    if (!snapshot) {
      // IMPORTANT: For authenticated users with no snapshot, return empty.
      // Do NOT fallback to localStorage - it may contain another user's data!
      // localStorage is ONLY for guests who haven't signed up yet.
      console.log("[loadSavedData] Auth user with no snapshot - returning empty (no localStorage fallback)");
      return {
        appleseed: null,
        excalibur: null,
        snapshotId: null
      };
    }

    return {
      appleseed: snapshot.appleseed_data as unknown as AppleseedData | null,
      excalibur: snapshot.excalibur_data as unknown as ExcaliburData | null,
      snapshotId: snapshot.id,
    };
  } catch (err) {
    console.error("[loadSavedData] Error:", err);
    // On error, return empty to avoid risk of cross-profile data leakage
    // The user can redo the ZoG process if needed
    return {
      appleseed: null,
      excalibur: null,
      snapshotId: null
    };
  }
};
