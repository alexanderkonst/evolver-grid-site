import type { WizardNode } from "./bookWizardTree";
import type { ChangeKind } from "./bookWizardPlan";

/** What a node can be changed by: its claim (Book, chapter, section, a section's idea) or its card, and a word anywhere. */
export function targetOf(node: WizardNode): { claimNode?: string; cardId?: string } {
  if (node.level === "book") return { claimNode: "book" };
  if (node.level === "chapter" || node.level === "section") return { claimNode: node.number };
  if (node.level === "card") return { cardId: node.cardIds[0] };
  // idea:<number> is a section's claim; idea:<number>:<card> is one card's own idea, which follows the card's title.
  const own = /^idea:[^:]+:(.+)$/.exec(node.id);
  if (own) return { cardId: own[1] };
  return { claimNode: node.id.slice("idea:".length) };
}

export function kindsFor(node: WizardNode): ChangeKind[] {
  const t = targetOf(node);
  return [...(t.claimNode ? (["edit-claim"] as const) : []), ...(t.cardId ? (["edit-title", "edit-caption", "move-card"] as const) : []), "rename-term"];
}
