import {doors,doorNames,type Door} from "../_shared/businessDna.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { requireAdmin } from "../_shared/requireAdmin.ts";
import { SITE, corsHeaders, escapeHtml, json, sendMail, shell, verbatim } from "../_shared/excaliburMail.ts";

/**
 * send-excalibur-verdict — roadmap Step 4, 4.1 item 5b (issue #869).
 *
 * Sasha reads a readiness and answers «Да, готов» or «Пока нет» with one optional line. This function
 * (admin only) writes the verdict on the player's row, which is what the game reads, and emails the player.
 *
 * Request (admin JWT): { readiness_id: uuid, verdict: "yes" | "not_yet", line?: string, signal?: "A"|"B"|"C"|"D" }
 *   `signal` is the signal Sasha points to on «Пока нет»; the stone highlights it.
 * One verdict per readiness: a second answer gets 409. If the email fails the verdict still stands, and
 * the response says `emailed: false` so Sasha can send it again (same body, `resend: true`).
 */

type Lang = "ru" | "en" | "es";

const MAIL: Record<Lang, {
  yesSubject: string; yesTitle: string; yesBody: string; yesCta: string;
  noSubject: string; noTitle: string; noBody: string; noCta: string; signal: string; from: string;
}> = {
  ru: {
    yesSubject: "Саша ответил: да, ты готов",
    yesTitle: "Да, готов.",
    yesBody: "Меч вышел из камня. Для тебя открыт контейнер Built | PMF.",
    yesCta: "Открыть камень",
    noSubject: "Саша ответил: пока нет",
    noTitle: "Пока нет.",
    noBody: "Камень остаётся. Попробовать снова можно в новую луну.",
    noCta: "К камню",
    signal: "Саша смотрит на знак",
    from: "Слова Саши",
  },
  en: {
    yesSubject: "Sasha replied: yes, you are ready",
    yesTitle: "Yes, ready.",
    yesBody: "The sword came out of the stone. The Built | PMF container is open for you.",
    yesCta: "Open the stone",
    noSubject: "Sasha replied: not yet",
    noTitle: "Not yet.",
    noBody: "The stone stays. You can try again in the new moon.",
    noCta: "Back to the stone",
    signal: "Sasha is looking at the sign",
    from: "Sasha's words",
  },
  es: {
    yesSubject: "Sasha respondió: sí, estás listo",
    yesTitle: "Sí, listo.",
    yesBody: "La espada salió de la piedra. Para ti se abrió el contenedor Built | PMF.",
    yesCta: "Abrir la piedra",
    noSubject: "Sasha respondió: todavía no",
    noTitle: "Todavía no.",
    noBody: "La piedra se queda. Puedes intentarlo de nuevo en la próxima luna.",
    noCta: "A la piedra",
    signal: "Sasha mira la señal",
    from: "Palabras de Sasha",
  },
};
const SIGNAL_NAMES: Record<Lang, Record<string, string>> = {
  ru: { A: "Моё", B: "Узнали", C: "Нужно", D: "Обмен" },
  en: { A: "Mine", B: "Recognized", C: "Needed", D: "Exchange" },
  es: { A: "Mío", B: "Reconocieron", C: "Necesario", D: "Intercambio" },
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const denied = await requireAdmin(req, corsHeaders);
  if (denied) return denied;

  try {
    const body = await req.json().catch(() => ({}));
    const id = typeof body?.readiness_id === "string" ? body.readiness_id : "";
    const verdict = body?.verdict;
    const line = typeof body?.line === "string" ? body.line.trim() : "";
    const door = body?.door ?? "fmf";
    if (!doors.includes(door)) return json({error:"Invalid door"},400);
    const signal = body?.signal ?? null;
    if (!id) return json({ error: "readiness_id is required" }, 400);
    if (verdict !== "yes" && verdict !== "not_yet") return json({ error: "verdict must be yes or not_yet" }, 400);
    if (line.length > 1000) return json({ error: "The line is longer than 1000 characters" }, 400);
    if (signal !== null && !["A", "B", "C", "D"].includes(signal)) return json({ error: "signal must be A, B, C or D" }, 400);

    const admin = createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "");
    const { data: row, error: rowErr } = await admin
      .from("excalibur_readiness")
      .select("id, user_id, verdict, verdict_line, verdict_signal, door, verdict_emailed_at, player_lang")
      .eq("id", id)
      .maybeSingle();
    if (rowErr) throw rowErr;
    if (!row) return json({ error: "No such readiness" }, 404);

    let decided = row as { door: Door | null; verdict: string; verdict_line: string; verdict_signal: string | null; verdict_emailed_at: string | null; user_id: string; player_lang: Lang };
    if (row.verdict) {
      // Already answered. Only the email may be sent again, with the words already on the row.
      if (!body?.resend || row.verdict_emailed_at) return json({ error: "Already answered" }, 409);
    } else {
      const { data: saved, error: saveErr } = await admin
        .from("excalibur_readiness")
        .update({
          verdict,
          door: verdict === "not_yet" ? door : null,
          verdict_line: line,
          verdict_signal: verdict === "not_yet" ? signal : null,
          verdict_at: new Date().toISOString(),
        })
        .eq("id", id)
        .is("verdict", null)
        .select("verdict, verdict_line, verdict_signal, door, verdict_emailed_at, user_id, player_lang")
        .maybeSingle();
      if (saveErr) throw saveErr;
      if (!saved) return json({ error: "Already answered" }, 409);
      decided = saved;
    }

    const lang: Lang = (["ru", "en", "es"] as const).includes(decided.player_lang) ? decided.player_lang : "ru";
    const t = MAIL[lang];
    const yes = decided.verdict === "yes";
    const { data: who } = await admin.auth.admin.getUserById(decided.user_id);
    const to = who?.user?.email ?? "";
    let emailed = false;
    if (to) {
      const pointed = !yes && decided.verdict_signal ? SIGNAL_NAMES[lang][decided.verdict_signal] : "";
      const html = shell(
        `<h1 style="font-size:22px;font-weight:400;margin:0 0 8px">${escapeHtml(yes ? t.yesTitle : t.noTitle)}</h1>` +
          `<p>${escapeHtml(yes ? t.yesBody : t.noBody)}</p>` +
          (decided.verdict_line
            ? `<p style="margin:18px 0 2px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.55">${escapeHtml(t.from)}</p>${verbatim(decided.verdict_line)}`
            : "") +
          (!yes && decided.door ? verbatim(doorNames[lang][doors.indexOf(decided.door)]) : "") +
          (pointed ? `<p style="margin-top:14px">${escapeHtml(t.signal)}: <strong>${escapeHtml(pointed)}</strong></p>` : "") +
          `<p style="margin-top:24px"><a href="${SITE}/zone-of-genius/excalibur" style="color:#2c3150">${escapeHtml(yes ? t.yesCta : t.noCta)} →</a></p>`,
      );
      emailed = await sendMail(to, yes ? t.yesSubject : t.noSubject, html);
      if (emailed) {
        await admin.from("excalibur_readiness").update({ verdict_emailed_at: new Date().toISOString() }).eq("id", id);
      }
    }
    return json({ verdict: decided.verdict, emailed });
  } catch (err) {
    console.error("[send-excalibur-verdict]", err);
    return json({ error: err instanceof Error ? err.message : "Unknown error" }, 500);
  }
};

serve(handler);
