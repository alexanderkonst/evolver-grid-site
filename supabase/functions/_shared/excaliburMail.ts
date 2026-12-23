// Shared bits of the Excalibur readiness mail (roadmap Step 4, 4.1 items 4 and 5b; issue #869).
// Used by send-excalibur-readiness (player -> Sasha) and send-excalibur-verdict (Sasha -> player).
// One Resend call, the same one every notification function in this folder makes.

import { FROM_NOTIFICATIONS } from "./senders.ts";

export const SASHA_EMAIL = "alexanderkonst@gmail.com";
export const SITE = "https://findyourtoptalent.com";

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

export const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });

export const escapeHtml = (unsafe: string): string =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

/** Player words, word for word: escaped, line breaks kept. */
export const verbatim = (text: string): string =>
  `<div style="white-space:pre-wrap;word-break:break-word">${escapeHtml(text)}</div>`;

export const shell = (inner: string): string => `<!DOCTYPE html>
<html><body style="font-family:Georgia,serif;color:#2c3150;background:#f8f7f4;margin:0;padding:0">
<div style="max-width:560px;margin:32px auto;padding:24px;font-size:15px;line-height:1.6">${inner}</div>
</body></html>`;

/** Sends one email through Resend. Returns true when Resend accepted it. */
export async function sendMail(to: string, subject: string, html: string, idempotencyKey?: string): Promise<boolean> {
  const key = Deno.env.get("RESEND_API_KEY");
  if (!key) {
    console.error("[excalibur-mail] RESEND_API_KEY not configured");
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify({ from: FROM_NOTIFICATIONS, to: [to], subject, html }),
  });
  if (!res.ok) console.error("[excalibur-mail] Resend refused", res.status);
  return res.ok;
}
