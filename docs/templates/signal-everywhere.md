---
protocol: etalon/v1
id: signal-everywhere
button: "One signal, every profile"
version: 0.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Wherever a person can find you, the same living signal says who you are and whom you serve, so people like your ideal client recognise themselves"
calibration: "Every surface in the registry shows the current kernel version"
attunement: "Approve one kernel, render it to each stale surface within its limits, and record the kernel version per surface"
input: "A current unique business canvas, the surface registry (Digital Surface Holomap) and the founder's one yes to the kernel"
output: "One approved kernel with four length variants, renderings fitted to each surface, stale surfaces updated and the kernel version recorded per surface"
examples: []
feeds: []
when:
  - task: "Carry a founder's signal from the canvas to every profile and surface"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Signal Everywhere ETALON: one signal, every profile

## Meta-description
- Name: Signal Everywhere ETALON · Version: v0.2 · born: 2026-12-09; v0.2 16:13 registry = Digital Surface Holomap, antenna of Technology 195 (Sasha, 16:09 MST, from Technology 194 «I Choose My Clients»: «усилитель для поля - свой сигнал в разных местах расположить… апдейтить профили на всех страницах где профили могут висеть. И дать такую задачу ИИ.»).
- Essence: the antenna of Technology 195 «The Laser and the Antenna». Wherever a person can find you, the same living signal says who you are and whom you serve, so the people most like your ideal client recognise themselves.
- Prerequisite: a formed unique business (canvas). No canvas, no run: the signal would be noise.
- Shift carried: before: profiles written one by one, years apart, saying different things · after: one kernel, many surfaces, all on the same version · check: every surface in the registry shows the current kernel version.
- Applies to: Sasha first (pilot), then every founder after their Unique Business canvas.

### Awakened holon: four fields (§6a)
- **Input:** A current unique business canvas ([unique-business-canvas.md](./unique-business-canvas.md)), the surface registry [digital_surface_holomap.csv](../02-strategy/digital_surface_holomap.csv), and the founder's one yes to the kernel (Wizard S1 to S3).
- **Output:** One approved kernel (one line, whom I serve, the shift, the door, four length variants), renderings that fit each surface's limits, stale surfaces updated and the kernel version recorded per surface, plus the trace line (S2 to S6).
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** The antenna of Technology 195 «The Laser and the Antenna». Prerequisite: [unique-business-canvas.md](./unique-business-canvas.md). Its registry is the [Digital Surface Holomap](../02-strategy/digital_surface_holomap.md) (Technology 50). Applies to Sasha first (pilot), then every founder after their canvas. Level and parent in the template tree: open (the meta-description names none).

## Design principles (think orders ahead)
1. **One source of truth.** The signal lives once, in the kernel. Every profile is a rendering of it. Change the kernel, the renderings follow. Never edit a profile by hand without changing the kernel first.
2. **Approve once, render many.** The founder approves the kernel (one decision). Renderings to each surface's limits are mechanical and need no new decision.
3. **Diff, never redo.** The registry stores which kernel version each surface carries. A run touches only stale surfaces. Nothing is re-read or re-written that is already current.
4. **Cheapest channel first.** API or form the founder already has open > a link the founder pastes in 10 seconds > browser agent. Browser only where nothing cheaper exists, one session per site, a written path reused next time.
5. **Highest-yield surfaces first.** The registry and the ranking are the [Digital Surface Holomap](../02-strategy/digital_surface_holomap.md) (Technology 50): its CSV is the one list of surfaces, its Yield = (Attention × Clout × Alignment) / Energy Cost sets the order. This etalon adds only two columns to it: kernel version on the surface, last updated. A pilot is the top three by Yield.
6. **Trigger, not schedule.** A run starts when the kernel changes (new canvas version, new offer), never on a timer.
7. **Self-replicating.** The same etalon serves every founder: the canvas fills the kernel, the registry is theirs, the run is the same.

## 0. Wizard
| Step | Do | Input | Output | Gate |
|---|---|---|---|---|
| S1 | Check prerequisite | unique business canvas | canvas version named | canvas exists and is current |
| S2 | Write the kernel | canvas (uniqueness, myth, tribe, promise, offer) | §1 kernel, RU / EN / ES as needed | founder's one «yes» to the kernel |
| S3 | Refresh the registry | [digital_surface_holomap.csv](../02-strategy/digital_surface_holomap.csv) | rows with kernel version + last updated | every active surface has URL, field limits, channel |
| S4 | Render | kernel + each surface's limits | text per surface | each fits its limits, nothing added beyond the kernel |
| S5 | Apply to stale surfaces, top yield first | renderings, registry | surfaces updated | version recorded per surface |
| S6 | Trace | the run | one line + «Template change: …» | line written |

Button: `signal everywhere = S1 → S2 → S3 → S4 → S5 → S6`

## Template

### 1. Kernel (v__ · from canvas v__ · approved __)
- One line (who I am, in my uniqueness):
- Whom I serve (the ideal client, recognisable in one line):
- What happens with me (the shift, Point A → Point B):
- The door (one link, one next step):
- Variants: 1 line (≤60 chars) · short (≤160) · medium (≤300) · long (≤2,000)

### 2. Registry
Lives in the Digital Surface Holomap CSV (single source of truth). Columns this etalon reads or writes: surface, URL, Yield, fields and limits, channel (api / paste / browser), kernel version on it, last updated.

### 3. Run log
- date · kernel version · surfaces touched · surfaces skipped (current) · cost note

## Rules
- Public change: the founder's «yes» to the kernel covers its renderings only if the founder said so once, in words; otherwise each surface's text gets a yes.
- Never invent claims, numbers or titles that are not in the canvas.
- Account safety first: no bulk edits on one site in one burst; LinkedIn edits follow the founder's LinkedIn rules.

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
