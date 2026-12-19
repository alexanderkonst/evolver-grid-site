/**
 * Partner intake («Bring your module», /bring-your-module): pure helpers.
 * Short form v2 (issue #404): name, email, project link, optional note, social contract.
 * Card form v1 (2026-12-17): the module is described as an Etalon Protocol card
 * (docs/core/etalon-protocol.md v1.2), so it arrives ready to join the registry.
 * No React, no Supabase, so the row mapping and the referral id are testable on their own.
 *
 * The table `partner_submissions` is unchanged: the short form maps onto it
 * (`project_name` = hostname, one `modules` entry of kind "unread" for us to read the site).
 */

/** Field limits. The edge function `notify-partner-submission` enforces the same numbers. */
export const PARTNER_LIMITS = { name: 200, email: 320, projectUrl: 2000, note: 2000 } as const;

export const NOTE_PLACEHOLDER =
  "What you offer, who it's for, prices — or leave empty, we'll read your site.";

export const SOCIAL_CONTRACT_TEXT =
  "When the game brings me a buyer through the free part of the game, 10% of that sale goes to the game as a gift. It keeps the game, its team and its players going. No contract, only my word. Once a month I'll say how many buyers came from the game.";

export const THANK_YOU_TEXT =
  "Thank you. Aleksandr sees your note right away. We'll read your site, draft your cards and email them to you to confirm. Nothing goes live without your yes.";

export const MODULE_SOURCE = "card-form-v1";

/** Etalon Protocol card fields a partner fills (docs/core/etalon-protocol.md §2, §5). Copy is a draft for Sasha. */
export type CardKey = "button" | "input" | "output" | "etalon" | "calibration" | "attunement" | "connects";
export type ModuleCard = Record<CardKey, string>;

export const CARD_FIELDS: { key: CardKey; label: string; hint: string; required: boolean; multiline: boolean }[] = [
  { key: "button", label: "What a person gets, in a few words", hint: "The result, not the method. Example: «Your first paying client».", required: true, multiline: false },
  { key: "input", label: "What they bring", hint: "What they need to start: a question, a draft, a photo, an hour.", required: true, multiline: true },
  { key: "output", label: "What they leave with", hint: "Something they can hold or use the same day.", required: true, multiline: true },
  { key: "etalon", label: "When it works fully, what does it look like?", hint: "The best result you have seen, in one or two sentences.", required: true, multiline: true },
  { key: "calibration", label: "How you both see it worked", hint: "Optional. What they say or do that shows the change.", required: false, multiline: true },
  { key: "attunement", label: "The one step they take with you", hint: "Optional. The single move your module makes happen.", required: false, multiline: true },
  { key: "connects", label: "Does it build on, or feed, one of ours?", hint: "Optional. Pick from the list, or leave empty.", required: false, multiline: false },
];

export const CARD_FIELD_MAX = 400;

export const emptyCard = (): ModuleCard => ({ button: "", input: "", output: "", etalon: "", calibration: "", attunement: "", connects: "" });

/** empty = nothing filled · partial = some required missing · core = required filled · full = the triad too (connects stays optional). */
export function cardCompleteness(card: ModuleCard): "empty" | "partial" | "core" | "full" {
  const filled = (k: CardKey) => card[k].trim().length > 0;
  if (CARD_FIELDS.every((f) => !filled(f.key))) return "empty";
  if (!CARD_FIELDS.filter((f) => f.required).every((f) => filled(f.key))) return "partial";
  return filled("calibration") && filled("attunement") ? "full" : "core";
}

const CARD_NOTE_LABELS: Record<CardKey, string> = {
  button: "Button", input: "Input", output: "Output", etalon: "Etalon",
  calibration: "Calibration", attunement: "Attunement", connects: "Connects to",
};

/** The card as plain text for the email and the edge function's `note` (same 2000-char limit). */
export function cardToNote(card: ModuleCard, note: string): string {
  const lines = CARD_FIELDS.filter((f) => card[f.key].trim()).map((f) => `${CARD_NOTE_LABELS[f.key]}: ${card[f.key].trim()}`);
  const text = [...lines, ...(note.trim() ? ["", note.trim()] : [])].join("\n");
  return text.length > PARTNER_LIMITS.note ? `${text.slice(0, PARTNER_LIMITS.note - 1)}…` : text;
}

/** The stored card: protocol fields, the author's name travels with it (§5). */
export type StoredCard = Partial<ModuleCard> & { protocol: "etalon/v1"; author: string; license: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (value: string): boolean => EMAIL_RE.test(value.trim());

/** Adds https:// when the partner typed a bare domain; null when it is not a usable web address. */
export function normalizeUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const url = new URL(withScheme);
    return url.hostname.includes(".") ? withScheme : null;
  } catch {
    return null;
  }
}

/** Hostname of a project link without `www.`; empty string when the link is not a usable address. */
export function hostnameOf(projectUrl: string): string {
  const normalized = normalizeUrl(projectUrl);
  if (!normalized) return "";
  return new URL(normalized).hostname.replace(/^www\./i, "").toLowerCase();
}

/** «My Project! v2» → «my-project-v2». Accents folded; empty when nothing usable is left. */
export function projectSlug(projectName: string): string {
  return projectName
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Referral id of a partner's modules: `fytt-<slug>`. Empty string when the name has no usable letters. */
export function referralId(projectName: string): string {
  const slug = projectSlug(projectName);
  return slug ? `fytt-${slug}` : "";
}

export type PartnerFormInput = {
  name: string;
  email: string;
  projectUrl: string;
  /** Optional free text; may be empty. */
  note: string;
  /** The module as an Etalon Protocol card; all empty = the partner left it to us. */
  card: ModuleCard;
  acceptedSocialContract: boolean;
  /** Hidden honeypot field; a human leaves it empty. */
  honeypot: string;
};

/** Row shape of `partner_submissions` (without id / created_at / status, which the table fills). */
export type PartnerSubmissionRow = {
  name: string;
  email: string;
  project_name: string;
  project_url: string;
  modules: {
    kind: "unread" | "card";
    note: string;
    source: typeof MODULE_SOURCE;
    referral_id: string;
    card: StoredCard | null;
  }[];
  accepted_social_contract: boolean;
};

/** Body of the `notify-partner-submission` edge function. */
export type PartnerNotifyBody = {
  name: string;
  email: string;
  project_url: string;
  note: string;
};

export function isHoneypotTripped(input: Pick<PartnerFormInput, "honeypot">): boolean {
  return input.honeypot.trim().length > 0;
}

export function toSubmissionRow(input: PartnerFormInput): PartnerSubmissionRow {
  const projectUrl = input.projectUrl.trim();
  const host = hostnameOf(projectUrl);
  const hasCard = cardCompleteness(input.card) !== "empty";
  const card: StoredCard | null = hasCard
    ? {
        protocol: "etalon/v1",
        ...Object.fromEntries(CARD_FIELDS.filter((f) => input.card[f.key].trim()).map((f) => [f.key, input.card[f.key].trim()])),
        author: input.name.trim(),
        license: "CC BY-NC-SA 4.0",
      }
    : null;
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    project_name: host,
    project_url: projectUrl,
    modules: [
      {
        kind: hasCard ? "card" : "unread",
        note: hasCard ? cardToNote(input.card, input.note) : input.note.trim(),
        source: MODULE_SOURCE,
        referral_id: referralId(host),
        card,
      },
    ],
    accepted_social_contract: input.acceptedSocialContract,
  };
}

export function toNotifyBody(row: PartnerSubmissionRow): PartnerNotifyBody {
  return {
    name: row.name,
    email: row.email,
    project_url: row.project_url,
    note: row.modules[0]?.note ?? "",
  };
}

/** Plain-text body of the fallback email: the four fields, so nothing is lost if the insert fails. */
export function submissionEmailBody(row: PartnerSubmissionRow): string {
  return [
    "Bring your module: new submission",
    "",
    `Name: ${row.name}`,
    `Email: ${row.email}`,
    `Project link: ${row.project_url}`,
    `Note: ${row.modules[0]?.note ?? ""}`,
    "",
    `Social contract accepted: ${row.accepted_social_contract ? "yes" : "no"}`,
  ].join("\n");
}

/** Fallback when the insert fails: a prefilled email to the site's contact address. */
export function submissionMailto(to: string, row: PartnerSubmissionRow): string {
  const subject = `Bring your module: ${row.project_name}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(submissionEmailBody(row))}`;
}
