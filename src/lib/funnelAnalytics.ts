/**
 * Funnel Analytics — Lightweight client-side funnel event tracking
 * 
 * Tracks the ZoG → Quiz → /ignite → Booking funnel with:
 * - Page-level events (view, scroll depth, time on page)
 * - CTA interaction events (click, hover duration)
 * - Conversion bridge events (email gate submit, quiz complete, booking click)
 * 
 * Storage: Supabase `funnel_events` table (created if not exists via edge function)
 * Fallback: localStorage queue, flushed on next page load
 * 
 * Privacy: No PII. Anonymous session_id only. Email hashed if present.
 */

import { supabase } from "@/integrations/supabase/client";
import { withTimeout } from "@/lib/withTimeout";

// ─── Types ───────────────────────────────────────────────────────

export type FunnelStep =
  | "zog_entry"         // Landing on /
  | "match_landing_view" // Funnel v2 (Day 77): Landing on /?path=match (or /ns/?path=match)
  | "zog_choice_route"  // Clicked "Reveal" → chose AI or manual
  | "zog_ai_prompt"     // Copied prompt
  | "zog_copy_prompt"   // Actually copied the prompt text
  | "zog_paste"         // Pasted AI response
  | "zog_result"        // Appleseed result displayed
  | "zog_email_save"    // Email gate submitted
  | "quiz_start"        // Started /quiz
  | "quiz_complete"     // Completed quiz, viewing result
  // Transition Quiz (vNext) — Quiz v2.1 (2026-07-29) instrumentation.
  // quiz_result covers every result variant (full read / crossed-peer /
  // not-yet is covered by quiz_q1); the template itself (e.g.
  // "discovery", "crossed_peer") travels as the `source` string passed
  // to trackPageView, since FunnelStep stays a fixed union.
  | "quiz_entry"        // Landed on the Transition Quiz entry screen
  | "quiz_q1"           // Q1 (stage placement) screen mount
  | "quiz_q2"           // Q2 (uniqueness) screen mount
  | "quiz_q3"           // Q3 (emerging-work stage) screen mount
  | "quiz_result"       // Result screen rendered (template travels as `source`)
  | "quiz_means"        // Means question screen mount (post buying-frame, ripe routes only)
  | "quiz_cta_click"    // Any Direction Call / crossed-peer CTA click
  | "quiz_permalink_saved" // "Save my read" tapped
  | "quiz_delta_answered"  // Recognition Delta widget answered
  // Result Experience EXT (Day 142) — ext_change_map.md §4. `source`
  // carries the differentiating value (result version, synthesis family,
  // detour ids, selected option, etc.) per the existing quiz_* convention.
  | "quiz_result_version_viewed"  // EXT/v1 result mounted (source = "ext-a_coherence" etc.)
  | "quiz_detours_displayed"      // Act II detours mounted (source = comma-joined detour ids)
  | "quiz_experiment_displayed"   // Act II experiment mounted (source = experiment id)
  | "quiz_experiment_selected"    // Door A "I'll test this first" clicked
  | "quiz_prep_outcome_selected"  // Preparation-selector option chosen
  | "quiz_save_opened"            // EXT "Keep this result" opened
  | "quiz_disagreement_reason"    // Disagreement control option chosen
  | "quiz_retake"                 // Retake clicked (EXT utility row)
  | "quiz_share"                  // Share/copy-link clicked (EXT utility row)
  | "quiz_saved_result_revisited" // /quiz/r/:id mounted for an EXT saved result
  | "quiz_saved_still_accurate"   // Saved-return "This still feels accurate"
  | "quiz_saved_something_shifted" // Saved-return "Something important has shifted"
  | "ignite_view"       // Landed on /ignite
  | "ignite_video"      // Scrolled to / played video
  | "ignite_pricing"    // Scrolled to pricing section
  | "ignite_cta_click"  // Clicked any CTA (pay/book/clarity)
  | "booking_click"     // Clicked Stripe payment link
  | "clarity_call_click"  // Clicked 15-min clarity call
  | "divine_timing"     // Submitted "not now" email
  | "qol_start"         // Started QoL assessment
  | "qol_complete"      // Completed QoL assessment
  | "evolution_portal_view" // Landed on practitioner Evolution Portal
  | "evolution_portal_karime_view" // Landed on Karime's personalized proposal page
  | "activate_click"            // Clicked Activate ($37) Stripe CTA on AppleseedDisplay
  | "activate_coupon_redeemed"  // Redeemed coupon to bypass Stripe (Day 58)
  | "activate_welcome"          // Landed on /activate/welcome (post-payment or coupon)
  // Return metric v0 (#287): the number to Nov 14 is players who passed the
  // top-talent reveal and came back on another day. See docs/specs/metrics/.
  | "reveal_seen"               // Top-talent reveal card shown (metadata.talent)
  // #605: the moment the sentence landed. metadata: rating (1–10), body (chest | belly | throat
  // | nowhere | skipped), own_words (true once saved, sent as a second event).
  | "revelation_caught"
  | "game_open";                // Game route mounted, at most once per local day per device

export interface FunnelEvent {
  step: FunnelStep;
  source?: string;               // e.g., "quiz_result_cta", "zog_result_cta"
  metadata?: Record<string, unknown>;
}

// ─── Session Management ─────────────────────────────────────────

const SESSION_KEY = "funnel_session_id";
const QUEUE_KEY = "funnel_event_queue";

const getSessionId = (): string => {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    // Storage blocked (private mode): a throwaway id, analytics must not break the page.
    return "no-session-storage";
  }
};

// ─── Stable anonymous player id (#287) ──────────────────────────
// session_id dies with the tab, so a return visit looks like a new person.
// player_id lives in localStorage: one uuid per device, created once. It is
// random, carries no PII, and is cleared with the browser's site data.

export const PLAYER_ID_KEY = "fytt_player_id";

let memoryPlayerId: string | null = null;

export const getPlayerId = (): string => {
  try {
    let id = localStorage.getItem(PLAYER_ID_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(PLAYER_ID_KEY, id);
    }
    return id;
  } catch {
    // Storage blocked: keep one id for this page load so events at least group together.
    if (!memoryPlayerId) memoryPlayerId = crypto.randomUUID();
    return memoryPlayerId;
  }
};

/** The signed-in user's id (a uuid, never the email), or null. getSession reads local storage. */
const getUserId = async (): Promise<string | null> => {
  try {
    const { data } = await withTimeout(supabase.auth.getSession(), 1500, "funnel getSession");
    return data?.session?.user?.id ?? null;
  } catch {
    return null;
  }
};

// ─── Event Queue (Offline Resilience) ───────────────────────────

interface QueuedEvent {
  session_id: string;
  step: FunnelStep;
  source?: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
  page_url: string;
  referrer: string;
  /** Local-only retry counter; stripped before insert. */
  attempts?: number;
}


// The queue is a courtesy for a dropped connection, not an archive. Before
// funnel_events existed every insert failed and the re-enqueue path grew the
// stored array without bound (2026-08-17 audit). Cap it, drop the oldest
// first, and cap the number of flush attempts a single event survives.
const QUEUE_MAX = 50;
const MAX_ATTEMPTS = 3;

const enqueue = (event: QueuedEvent) => {
  try {
    const queue: QueuedEvent[] = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
    queue.push(event);
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queue.slice(-QUEUE_MAX)));
  } catch {
    // Silently fail — analytics should never break UX
  }
};

const flushQueue = async () => {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    if (!raw) return;
    const queue: QueuedEvent[] = JSON.parse(raw);
    if (queue.length === 0) return;

    localStorage.removeItem(QUEUE_KEY);

    const { error } = await (supabase as any)
      .from("funnel_events")
      .insert(queue.map(({ attempts: _attempts, ...row }) => row));

    if (error) {
      // Re-enqueue on failure, but let events age out instead of accumulating.
      const retryable = queue
        .map((e) => ({ ...e, attempts: (e.attempts ?? 0) + 1 }))
        .filter((e) => (e.attempts ?? 0) < MAX_ATTEMPTS);
      const existing = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
      localStorage.setItem(
        QUEUE_KEY,
        JSON.stringify([...retryable, ...existing].slice(-QUEUE_MAX)),
      );
    }
  } catch {
    // Silently fail
  }
};


// ─── Core Tracking Function ─────────────────────────────────────

export const trackFunnelEvent = async (event: FunnelEvent): Promise<void> => {
  let payload: QueuedEvent;
  try {
    const userId = await getUserId();
    payload = {
      session_id: getSessionId(),
      step: event.step,
      source: event.source,
      // Identity keys go last so a caller cannot overwrite them.
      metadata: {
        ...event.metadata,
        player_id: getPlayerId(),
        ...(userId ? { user_id: userId } : {}),
      },
      timestamp: new Date().toISOString(),
      page_url: window.location.pathname + window.location.search,
      referrer: document.referrer || "",
    };
  } catch {
    return; // Analytics never breaks the game.
  }

  try {
    const { error } = await (supabase as any)
      .from("funnel_events")
      .insert(payload);
    
    if (error) {
      // Table might not exist yet — queue for later
      enqueue(payload);
    }
  } catch {
    enqueue(payload);
  }
};

// ─── Convenience Hooks ──────────────────────────────────────────

/** Call on page mount to track page views + flush queued events */
export const trackPageView = (step: FunnelStep, source?: string) => {
  flushQueue(); // Attempt to flush any queued events
  trackFunnelEvent({ step, source });
};

/** Track CTA clicks with metadata */
export const trackCTAClick = (
  step: FunnelStep,
  ctaId: string,
  metadata?: Record<string, unknown>
) => {
  trackFunnelEvent({
    step,
    source: ctaId,
    metadata: { ...metadata, cta_id: ctaId },
  });
};
