---
protocol: etalon/v1
id: after-session
button: "The session becomes its products by itself"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: session-script
etalon: "After a session its whole trace arrives ready for one yes, with nothing forwarded by hand"
calibration: "For a Fathom-recorded session, the package is in Sasha's chat with no file sent by him, and nothing reached the client before his yes"
attunement: "Run the chain from the finished session: mirror, Book cards, canvas, client PDF and message draft, testimony candidates"
input: "A finished session: Fathom recording, client chat thread, notebook or board photos, the client's CRM row and canvas"
output: "One package in Sasha's chat: mirror, Book cards, updated canvas, client PDF with message draft, testimony candidates"
examples: []
feeds: [session-reflection, infographic, unique-business-canvas, testimonial-clips]
shift: "Craft (nearest 125)"
summary: "After the Session: everything that follows a client session, gathered and chained (reflection, Book cards, canvas, client PDF and message, testimony), released on one «да»"
status: "draft v0.1 · 2026-12-14"
when:
  - task: "Everything after a client session: gather (Fathom, Telegram/WhatsApp, Mac photos) → mirror, Book cards, canvas, client package, testimony → one «да» → sent (combo conductor)"
    at: "draft v0.1 (session-reflection + infographic Session series + unique-business-canvas + testimonial-clips)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# After the Session: the session becomes its products by itself

*Born 2026-12-14 19:01 MST from Sasha's word (chat): «И правда мы можешь сделать значит эталон того, что происходит после моей сессии - делается и рассылается инфографика, и так далее… да, ну это эталон просто новый, так? можно прямо сейчас сделать. Используй эталон создания эталонов.» Written by [template-creation.md](./template-creation.md) W1–W5, combo first (§2a).*

## Meta-description
- Level / parent: L2 · Business development (client work) · parent: [session-script.md](./session-script.md) (the script runs the session; this etalon carries everything that follows it)
- Lens(es): Causal (session → trace → products → client) + Ideal Forms (one package, one «да»)
- Shift carried: **was:** after a session Sasha forwards the recording and the chats by hand, and the reflection, cards, canvas and client PDF come late, partly, or not at all · **now:** the session ends, and its whole trace arrives ready for one «да», with nothing forwarded by him · **check:** for a session recorded in Fathom, the package (A2–A6) is in Sasha's chat with no file or link sent by him, and nothing reached the client before his «да»
- What emerges: every session leaves five things at once: a mirror for Sasha, cards in the Book, an updated canvas, a private package for the client, and candidate testimony.
- As a part of the whole: client work feeding itself: one session leaves its mirror, its cards, its canvas and its gift to the client in one movement.
- Siblings / repeats: [session-reflection.md](./session-reflection.md), [infographic.md → Session series](./infographic.md#session-series-client-work--the-book--v25-2026-12-07), [unique-business-canvas.md](./unique-business-canvas.md), [testimonial-clips.md](./testimonial-clips.md), session-script same-day reflection. This file adds only the intake (A1), the order of the chain, and the release (A7); every product step lives in its own etalon.
- Status · applied in · last reviewed: draft v0.1 · 1 session · 2026-12-18

### Awakened holon: four fields (§6a)
- **Input:** a finished session: its Fathom recording (Sasha's account, or Karime's for her sessions), the client's Telegram or WhatsApp thread since the previous session, notebook or board photos in Sasha's Mac Downloads, the client's CRM row and canvas.
- **Output:** one package in Sasha's chat: the mirror (A2), new or reused Book cards (A3), the canvas updated (A4), the client PDF and a message draft in the client's language and channel (A5), testimony candidates (A6); after his «да», the message and PDF sent and the CRM updated (A7).
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 Business development, after [session-script.md](./session-script.md). A combo conductor: session-reflection + infographic Session series + unique-business-canvas + testimonial-clips, joined by intake and release.

## 0. Wizard
At most one question to Sasha before the run (which session, default: the newest Fathom recording). Everything else comes from the sources.

| Step | Do | Input | Output | Gate |
|---|---|---|---|---|
| A1 Gather | Pull the full transcript from Fathom; the client's thread from Telegram or WhatsApp since the last session; photos from Mac Downloads dated that day; the CRM row and canvas | the session (who, when) | a source list with paths, all private | the transcript is whole (never a summary); each source is named or marked «none» |
| A2 Mirror | Run [session-reflection.md](./session-reflection.md) | A1 | the reflection to Sasha, support first, one move | its quality gate passes |
| A3 Book | Run Session series S1–S4 ([infographic.md](./infographic.md#session-series-client-work--the-book--v25-2026-12-07)) | A1 | reuse map, new cards as draft | lint and `book_build.py --check` pass; no client data on any card |
| A4 Canvas | Update the client's working canvas by [unique-business-canvas.md §12](./unique-business-canvas.md#12-canvas-update-after-sessions-the-working-canvas-catches-up--etalon-v10-2026-12-18) (U1–U6); if it changed, the clean edition (§10) | A1, A2 | canvas new version | every change carries a timestamp from the transcript |
| A5 Client package | Session PDF (S5) + a message draft in Sasha's voice, in the client's language and channel: the same-day reflection of [session-script.md](./session-script.md) with the PDF attached | A3, A4 | PDF + draft message | every PDF page looked at; the draft names one next step for the client |
| A6 Testimony | Mark verbatim lines worth a clip in the quote bank ([testimonial-clips.md](./testimonial-clips.md)) | A1 | candidates, consent «not asked» | verbatim only; nothing public |
| A7 Release | Show Sasha the package in one message. On his «да»: send the A5 message and PDF from his account in the client's channel; write the CRM pulse; run S6 (one lesson back) and the growth check ([meta-template.md](./meta-template.md) §6b) | A2–A6 | sent message, CRM line, lesson line, trace line | nothing reaches the client before his «да»; the trace line is on the package |

Short form for the button: `Session → gather → mirror · Book · canvas · client package · testimony → one «да» → sent, kept, learned`.

## Rules
1. **Send only on his «да».** One «да» covers that package's message and PDF to that client, nothing else.
2. **Private by default.** Client names, quotes, canvas and money live in the private repo and workspace only; only generic Book cards enter the public repo.
3. **No step is rewritten here.** If a product step needs a change, change its own etalon and note it in this file's trace.
4. **Trigger.** For now the run starts on Sasha's word («сессия с X была»). An automatic trigger on a new Fathom recording waits for his yes (open question 1).

## Six lines (template-creation §3)
| # | Line | This etalon |
|---|---|---|
| 1 | Name | After the Session · После сессии · Después de la sesión (function lives in all three: what happens after; name check light, W3) |
| 2 | Place | L2 Business development; parent session-script; neighbours session-reflection, infographic Session series, unique-business-canvas, testimonial-clips |
| 3 | Shift | was: Sasha forwards, products come late or never · now: the package arrives by itself for one «да» |
| 4 | Steps | Wizard A1–A7 |
| 5 | Check | a Fathom-recorded session yields the package with nothing forwarded by Sasha; nothing sent before «да». **Not yet run** |
| 6 | Version and trace | draft v0.1; parent: none (new); `Template: after-session draft v0.1 · Version: v0.1 · Shift check: unknown` |

## Open questions for Sasha
1. Automatic start when a new Fathom recording appears, or only on your word?
2. Karime's sessions: same chain, with her as the voice in A5 and A7?

## Library of results
- Run 1 · 2026-12-18 · a mentorship client's session of 2026-12-17 (on Sasha's word): A1 Fathom transcript whole; A3 three new Book cards (3.6 P09–P11), six reuses; A4 canvas Session Notes; A5 client PDF in her theme, sent from Sasha's Telegram on his ask (his ask = the «да»); A6 two testimony lines, consent not asked; A2 mirror given in the brief. Shift check: pass (nothing forwarded by Sasha; nothing sent before his word).
