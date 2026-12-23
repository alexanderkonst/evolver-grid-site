import { labels } from "../_shared/businessDna.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import {
  SASHA_EMAIL,
  SITE,
  corsHeaders,
  escapeHtml,
  json,
  sendMail,
  shell,
  verbatim,
} from "../_shared/excaliburMail.ts";

/**
 * send-excalibur-readiness — roadmap Step 4, 4.1 item 4 (issue #869).
 *
 * The player pressed «Я готов вытащить меч». Sasha gets one email to alexanderkonst@gmail.com with the
 * player's name, the five phrases and the four signals word for word, read from the database (never from
 * the request, so nothing is retold). A second press in the same moon sends «обновил ответы» only.
 *
 * Request (player's own JWT): { cycle_start: ISO string, lang?: "ru" | "en" | "es" }
 * Idempotent: `notified_edit_count` marks the edit the last email covered, so a retry sends nothing twice.
 * Response: { sent: "first" | "update" | "none" } or { error }.
 */

const LABELS: [string, string][] = [
  ["uniqueness", "Уникальность"],
  ["myth", "Миф"],
  ["tribe", "Племя"],
  ["shift", "Сдвиг"],
  ["crossing", "Переход"],
];
const SIGNALS: [string, string][] = [
  ["signal_a", "А Моё"],
  ["signal_b", "Б Узнали"],
  ["signal_c", "В Нужно"],
  ["signal_d", "Г Обмен"],
];

const block = (label: string, text: string) =>
  `<p style="margin:14px 0 2px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.55">${escapeHtml(label)}</p>${
    text.trim() ? verbatim(text) : `<div style="opacity:.4">—</div>`
  }`;

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const url = Deno.env.get("SUPABASE_URL") ?? "";
    const authHeader = req.headers.get("Authorization") ?? "";
    if (!authHeader.startsWith("Bearer ")) return json({ error: "Missing Authorization bearer token" }, 401);

    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY") ?? "", {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData, error: userErr } = await userClient.auth.getUser();
    const user = userData?.user;
    if (userErr || !user) return json({ error: "Invalid or expired session" }, 401);

    const body = await req.json().catch(() => ({}));
    const cycleStart = typeof body?.cycle_start === "string" ? body.cycle_start : "";
    if (!cycleStart || Number.isNaN(Date.parse(cycleStart))) return json({ error: "cycle_start is required" }, 400);
    const lang = ["ru", "en", "es"].includes(body?.lang) ? body.lang : "ru";

    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "");
    // Only the caller's own row for that moon: the caller can never trigger mail about someone else.
    const { data: row, error: rowErr } = await admin
      .from("excalibur_readiness")
      .select("*")
      .eq("user_id", user.id)
      .eq("cycle_start", cycleStart)
      .maybeSingle();
    if (rowErr) throw rowErr;
    if (!row) return json({ error: "No readiness for this moon" }, 404);

    const sendingDna = body.dna === true;
    if (sendingDna && row.verdict) return json({ error: "Already reviewed" }, 409);
    const first = row.notified_edit_count === null || row.notified_edit_count === undefined;
    if (!sendingDna && !first && row.edit_count <= row.notified_edit_count) return json({ sent: "none" });

    // The name: the game profile, else the sign-up metadata, else the part of the address before the @.
    const { data: profile } = await admin
      .from("game_profiles")
      .select("first_name, last_name")
      .eq("user_id", user.id)
      .maybeSingle();
    const meta = (user.user_metadata ?? {}) as Record<string, string | undefined>;
    const name =
      [profile?.first_name ?? meta.first_name, profile?.last_name ?? meta.last_name].filter(Boolean).join(" ").trim() ||
      (user.email ?? "").split("@")[0] ||
      "Игрок";

    // Claim this edit before sending, so two presses at once cannot send two emails. A failed send gives the claim back.
    let dna;
    if (sendingDna) {
      const now = Date.now();
      const lease = new Date(now + 120_000).toISOString();
      const { data, error } = await admin
        .from("business_dna_runs")
        .update({ status: "sending", readiness_id: row.id, lease_until: lease })
        .eq("user_id", user.id)
        .eq("cycle_start", cycleStart)
        .or(
          `status.eq.ready,and(status.eq.sending,or(lease_until.is.null,lease_until.lte.${new Date(now).toISOString()}))`,
        )
        .select("id,artifacts,scores,linkedin,page,lease_until")
        .maybeSingle();
      if (error) throw error;
      if (!data) return json({ error: "DNA unavailable" }, 409);
      dna = data;
    } else {
      let claim = admin
        .from("excalibur_readiness")
        .update({ notified_edit_count: row.edit_count, player_name: name, player_lang: lang })
        .eq("id", row.id);
      claim = first ? claim.is("notified_edit_count", null) : claim.lt("notified_edit_count", row.edit_count);
      const { data: claimed, error: claimErr } = await claim.select("id");
      if (claimErr) throw claimErr;
      if (!claimed || claimed.length === 0) return json({ sent: "none" });
    }

    const link = `${SITE}/admin/excalibur-readiness`;
    const open = `<p style="margin-top:24px"><a href="${link}" style="color:#2c3150">Открыть список и ответить →</a></p>`;
    const subject = dna
      ? `Экскалибур: ${name} · ДНК бизнеса`
      : first
        ? `Экскалибур: ${name} готов вытащить меч`
        : `Экскалибур: ${name} обновил ответы`;
    const html =
      first || dna
        ? shell(
            `<h1 style="font-size:20px;font-weight:400;margin:0 0 4px">${escapeHtml(name)} готов вытащить меч</h1>` +
              LABELS.map(([k, l]) => block(l, String(row[k] ?? ""))).join("") +
              `<p style="margin:22px 0 0;font-size:13px;opacity:.6">Знаки, как их записал игрок</p>` +
              SIGNALS.map(([k, l]) => block(l, String(row[k] ?? ""))).join("") +
              block("Почему готов сейчас", String(row.why_now ?? "")) +
              (dna
                ? [dna.linkedin, dna.page]
                    .filter(Boolean)
                    .map((url) => `<p><a href="${escapeHtml(url)}">${escapeHtml(url)}</a></p>`)
                    .join("") +
                  labels.ru.map((label, i) => block(label + " · " + dna.scores[i] + "/10", dna.artifacts[i])).join("")
                : "") +
              open,
          )
        : shell(
            `<h1 style="font-size:20px;font-weight:400;margin:0 0 4px">${escapeHtml(name)} обновил ответы</h1>${open}`,
          );

    // A refusal and a thrown network or TLS failure both give the claim back, so the next open retries.
    let ok = false;
    try {
      ok = await sendMail(SASHA_EMAIL, subject, html, dna ? `business-dna/${dna.id}` : undefined);
    } catch (sendErr) {
      console.error("[send-excalibur-readiness] send failed", sendErr);
    }
    if (dna) {
      await admin
        .from("business_dna_runs")
        .update({
          lease_until: null,
          ...(ok ? { status: "sent", sent_at: new Date().toISOString() } : { status: "ready", readiness_id: null }),
        })
        .eq("id", dna.id)
        .eq("status", "sending")
        .eq("lease_until", dna.lease_until)
        .select("id")
        .single()
        .throwOnError();
      if (!ok) return json({ error: "Email was not sent" }, 502);
      await admin
        .from("excalibur_readiness")
        .update({ player_name: name, player_lang: lang, notified_edit_count: row.edit_count })
        .eq("id", row.id)
        .eq("edit_count", row.edit_count)
        .throwOnError();
      return json({ sent: "dna" });
    }
    if (!ok) {
      await admin
        .from("excalibur_readiness")
        .update({ notified_edit_count: first ? null : row.notified_edit_count })
        .eq("id", row.id);
      return json({ error: "Email was not sent" }, 502);
    }
    return json({ sent: first ? "first" : "update" });
  } catch (err) {
    console.error("[send-excalibur-readiness]", err);
    return json({ error: err instanceof Error ? err.message : "Unknown error" }, 500);
  }
};

serve(handler);
