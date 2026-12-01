/**
 * MISSION_DISCOVERY_PROMPT — given by the user to their own AI
 * (ChatGPT / Claude / Gemini / etc.) to surface their life mission.
 *
 * Day 66 wave M (Sasha 2026-05-16): rewritten for the streamlined
 * Mission Discovery flow. The previous version asked the AI to
 * organize the mission into a holonic structure for matching
 * against a 583-mission taxonomy — that whole layer is now removed.
 *
 * Day 67 (Sasha 2026-05-16 evening): definitional anchor added to
 * the prompt body. "Mission" carries allergic connotations (corporate
 * mission statements, military missions, missionary work) AND gets
 * routinely collapsed with purpose. Without naming what we MEAN
 * by mission, the AI defaults to one of the baggage-laden readings
 * and the synthesis lands generic. The definition lifted verbatim
 * from docs/specs/equilibrium/equilibrium_v2_spec.md §11.1 ("Why
 * 'Lifelong Dedication' (not 'Mission')"), which is Sasha's own
 * 2026-05-16 round-6 locked phrasing.
 *
 * Day 80 Wave 2.16 (Sasha 2026-05-22): output flipped to a JSON
 * object, matching the ZoneOfGenius + AssetMapping prompts' shape.
 * Two fields:
 *   - mission_analysis     — the multi-paragraph deep read (for the
 *                            user to read; not currently saved).
 *   - mission_one_sentence — the single synthesis sentence; this is
 *                            what saves to game_profiles.mission_statement.
 * The extraction layer (missionSynthesis.ts) parses JSON first and falls
 * back to the legacy "1 sentence synthesis:" regex for old pastes.
 *
 * Mission Discovery as an initiation (#640, concept v0 MD6; Sasha's
 * decisions 2026-11-30):
 *   - The prompt is now BUILT per player (`buildMissionDiscoveryPrompt`).
 *     It carries the player's saved top talent sentence + shadow (step 1)
 *     and their three answers (MD5), so the outside AI no longer has to
 *     know them from memory alone.
 *   - It asks to build the sentence on the CONTRAST of the gift and its
 *     shadow (the mechanics of Sasha's live «myth» rite) and to answer in
 *     the player's language (the JSON keys stay in English for the parser).
 *   - The single few-shot example of Sasha's own mission is REMOVED (no
 *     example): it anchored every player on his register and his topic.
 *     The docs copy stays in docs/02-strategy/unique-businesses/
 *     alexanders_unique_business.md; it is no longer mirrored here.
 *   - `MISSION_DISCOVERY_PROMPT` stays exported (the bare prompt: no
 *     step-1 block, no answers, English) for any caller that has no player.
 */

export type MissionPromptInput = {
  /** The player's saved top talent: the one sentence (and name), from step 1. */
  topTalent?: string | null;
  /** The player's saved top shadow, one sentence, first person. */
  shadow?: string | null;
  /** The three answers, in order: stand for / why it matters / what the world gets wrong. Blank = skipped. */
  answers?: readonly (string | null | undefined)[];
  /** The player's language code (en / es / ru); the AI answers in it. */
  language?: string;
};

/** Longest single answer carried into the prompt (the field itself is capped lower). */
export const MISSION_ANSWER_MAX = 600;

const LANGUAGE_NAME: Record<string, string> = {
  en: "English",
  es: "Spanish (Español)",
  ru: "Russian (Русский)",
};

const clean = (v: string | null | undefined): string =>
  (v ?? "").replace(/\s+/g, " ").trim().slice(0, MISSION_ANSWER_MAX);

/** Labels of the three questions as the prompt tells them to the AI. */
const ANSWER_LABELS = [
  "What I stand for",
  "Why it matters to me",
  "What the world believes that I know isn't true",
] as const;

export const buildMissionDiscoveryPrompt = (input: MissionPromptInput = {}): string => {
  const talent = clean(input.topTalent);
  const shadow = clean(input.shadow);
  const answers = ANSWER_LABELS.map((label, i) => ({ label, text: clean(input.answers?.[i]) })).filter((a) => a.text);
  const languageName = LANGUAGE_NAME[(input.language ?? "en").slice(0, 2).toLowerCase()] ?? "English";

  const stepOne =
    talent || shadow
      ? `**What I already know about myself (my Top Talent reading, saved on Evolver):**
${talent ? `- My top talent: ${talent}\n` : ""}${shadow ? `- My shadow, the cost of that gift: ${shadow}\n` : ""}
Build the mission on the **contrast of the gift and its shadow**: the mission is usually the doing that the gift is for, seen through what the shadow protects me from. Do not repeat my talent back to me as if it were the mission.

`
      : "";

  const mine =
    answers.length > 0
      ? `**What I just said in my own words (three questions, before you wrote anything):**
${answers.map((a, i) => `${i + 1}. ${a.label}: ${a.text}`).join("\n")}

Start from these words. Use the words I actually used where they are true. Do not replace my words with more beautiful ones.

`
      : "";

  return `Based on everything you know about me from our conversations, give me your deepest read of my life mission.

**First — what we mean by "mission" here.** This word carries a lot of baggage — corporate mission statements, military missions, missionary work — and it gets routinely collapsed with purpose. We mean something specific.

**Purpose and mission are orthogonal.** *Purpose* is being — to be the being you are, authentically. *Mission* is doing — what you go out there and do, the sustained doing that flows from that being. Most people fuse them; we're not in the business of promoting that confusion.

The more precise name for what we're asking about is **lifelong dedication** — doing at life scale. You don't *do* a dedication; you live one. So when we say "mission" in what follows, we mean: the one thing this person is here to do at the scale of their whole life. Not their job title. Not their offer for the next 12 months. The sustained chosen doing that, if removed, would leave the most important thing about their life undone.

${stepOne}${mine}Take your time. Think across all our exchanges. Look for the pattern that connects what I'm drawn to, what I keep returning to, what frustrates me, what energizes me, what I'm here to do.

**Language.** Write the values of both fields in ${languageName}. Keep the two JSON keys exactly as written, in English.

NOW return your read in the following JSON format:

{
  "mission_analysis": "A multi-paragraph deep read of my mission. Cover: (a) the single deepest thread that runs through everything I care about; (b) the worlds or domains my mission bridges; (c) the specific contribution only I can make (my unique angle); (d) what I'm trying to move humanity (or my corner of it) FROM → TOWARD; (e) the medium or method I use to deliver it. Speak in your own voice. Use whatever language is most precise — sophisticated, plain, mythic, technical — whatever serves the truth. Don't dumb it down. Don't pad it with platitudes. Use \\n\\n between paragraphs.",
  "mission_one_sentence": "A single complete sentence capturing the whole mission. Concrete, active-voice, and standalone — readable without the analysis above. This is what gets saved to my profile. Around 25-45 words. No trailing period required."
}

QUALITY BAR:
- Draw on real patterns from our conversations — not generic platitudes
- Be specific to me, not aspirational templates
- The synthesis should feel inevitable when I read it — like it was always true
- If a part would come out generic, replace it with something true and unusual instead
- Don't soften, don't flatter, don't perform — articulate with precision

---

DO NOT:
- Tell me what to do next
- Ask if I want more
- Propose variations
- Add caveats, disclaimers, or follow-up offers

End the response with the JSON object and nothing after.`;
};

/** The bare prompt: no step-1 block, no answers, English. */
export const MISSION_DISCOVERY_PROMPT = buildMissionDiscoveryPrompt();
