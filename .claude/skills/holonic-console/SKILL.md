---
name: holonic-console
description: Before any substantive task in this repo, find the matching etalon from the open feed, run the task by it, and leave the etalon better. Use at the start of any task that produces something (copy, a page, a spec, an offer, a course, a map, a module), and whenever Sasha says "use the etalon" or "Meta-Etalon".
---

# Holonic Console v0

The Etalon Protocol (`docs/core/etalon-protocol.md`) made every etalon a card. This skill is the console: it hands the right card to the agent at the moment a task starts. Any agent that can read a file or fetch a URL can follow it.

## 1. Find
Read `public/etalons.json` (live: https://findyourtoptalent.com/etalons.json). Match the task against each etalon's `when[].task`, then `button`, then `summary`. Pick one, or a chain (follow `feeds` / `fed_by`). Name what you picked in one line. No match: say so, and check `docs/templates/template-router.md` for the hand routes.

## 2. Load
Open the etalon's `file`. Its card says: `input` (what you need first), `output` (what you deliver), `calibration` (how the result is checked), `attunement` (how it should feel). Ask for a missing input once; never invent it.

## 3. Run
Do the work by the etalon's body. Check the result against `calibration` before calling it done, and quote the check.

## 4. Enrich (standing rule, Sasha 2026-12-17)
As you run it, update the etalon wherever you see enrichment potential:
- **Allowed freely (minor or patch version bump):** a sharper example, a new check that caught something real, a `feeds` link you actually used, a clarified step.
- **Needs the author's yes (major):** removing or renaming a field, changing what the etalon means or produces.
- Log one line in the etalon's changes section: date, what, why.
- Push. CI (`.github/workflows/etalons.yml`) rebuilds router, README, registry and feeds; nobody runs anything by hand.

## 5. Close
Report: which etalon, what came out, the calibration result, what you enriched (or "nothing to enrich").
