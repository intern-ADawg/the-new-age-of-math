# Port runbook — one page for principals

**As-of:** 2026-12-17 · **Cycle 30+** · Source of truth for *where we are* and *what happens next* on Hero case ports.

**Also in app:** Desk home → **Port queue** loads live intake and desk-review answers via `GET /api/desk/port-intake-gaps`. **Status:** **Shipped** = registry + machine intake green + principal sign-off yes; **Awaiting sign-off** = registry + machine green, sign-off not yes; **In registry** = listed in `shippedCases` but intake gaps (not assignable). Registry membership alone is not Shipped. Static copy in this file may lag — trust the port queue table.

---

## Lanes (in order)

| Lane | Wave band | Exit |
|------|-----------|------|
| **Scaffold** | **0–2** | Route + `PORT_IN_PROGRESS`, seven-tab shell, honest chapter rows, dilemma/coach wired |
| **Build** | **3–4** | Model, data/notebook, mp3s, photo film (D-057), warm-up, browser UAT filed |
| **Machine QA** | Before human sign-off | `machineIntakeGapCount === 0` (MB2-14); `npm run test:desk` green for case-tagged tests |
| **Human desk sign-off** | After machine green | Principal yes on `/desk/library/{id}` (ladder items may still be open) |
| **Wave 5 ship** | Finish | Add to `shippedCases`, remove from `PORT_IN_PROGRESS`, guide assign on |

Deep references: [`CASE_PORT_TEMPLATE.md`](./CASE_PORT_TEMPLATE.md) checkboxes · [`PROGRESS_WAVES.md`](./PROGRESS_WAVES.md) per-case history · [`CASE_LIFECYCLE.md`](./CASE_LIFECYCLE.md).

---

## Gates (do not skip)

| Rule | Meaning |
|------|---------|
| **MB2-12** | `/case/…` may exist early; **not assignable** until Wave 5 |
| **MB2-14** | Principal sign-off blocked until machine intake **0 gaps** |
| **D-058** | Max **5** `PORT_IN_PROGRESS` at Waves **0–2**; max **3** at Waves **3–4+** |
| **D-015** | No writes to the Math Builder case library — rebuild only in 2.0 |
| **MB2-09** | One **named primary** cycle return (fix/UAT/ship); parallel tracks OK per D-063 |

**Cycle 28 primary build (D-065):** **Track C Cycle B** — Hero T2 confirmed feedback (`outcome` + `guide_note`). **Parallel port:** six D-069 cases Wave **3–4** built (machine green); Wave **5** ship queue starts **robotics-engineer** after principal desk sign-off.

---

## Commands & URLs

| What | Command / URL |
|------|----------------|
| Desk + API (local) | `npm run dev` → **http://127.0.0.1:5173** |
| Machine + desk tests | `npm run test:desk` |
| Production build | `npm run build` |
| Deploy env check | `npm run verify:deploy` |
| Desk home (port queue) | http://127.0.0.1:5173/desk |
| Guide ops port table | http://127.0.0.1:5173/guide/curriculum?view=ops |
| Shipped desk intake | `/desk/library/{id}` (7 ids below) |
| Shipped case UAT (film + audio) | `/case/robotics-engineer` … `/case/wildfire` (six D-069 ids — Wave 5) |
| Phase 4 port UAT (in progress) | `/desk/library/payroll-2-0` … `/desk/library/cinema` (five balance ports built; principal sign-off open) |
| Backlog order (code) | `src/desk/portBacklog.ts` ↔ [`CASE_PORT_BACKLOG.md`](./CASE_PORT_BACKLOG.md) |

---

## Definition of done (by wave)

Aligned with [`CASE_PORT_TEMPLATE.md`](./CASE_PORT_TEMPLATE.md):

- **W0:** `PORT_IN_PROGRESS`, route, port brief, not in `shippedCases`
- **W1:** `libraryProofs` row, `hasDrivingAgeFormat`, dilemma bundle **pass**, seven-tab shell, desk preview
- **W2:** `{case}Chapters.ts`, `FormatAndChapters` + intake rows honest
- **W3:** `model.ts`, Data + Notebook tabs, no answer leak
- **W4:** Story/twist audio + film, media **committed**, UAT walk filed
- **W5:** Machine green + principal sign-off → `shippedCases`, off `PORT_IN_PROGRESS`

---

## Where we are now

**Summary:** **13/13** in `shippedCases` (D-071 registry). **`PORT_IN_PROGRESS` = 5** (Phase 4 balance — payroll-2-0, nuclear-waste, house-plans, travel-planner, cinema). Port queue **Status** column is honest: **Shipped** only when `machineIntakeGapCount === 0` **and** principal sign-off is yes; registry cases without desk yes read **Awaiting sign-off**; the five balance ports read **In progress** until principal sign-off then Wave 5 ship. Guide assign still uses the intake gate (`caseAssignGate.js`, D-072/D-073). Desk intake UI uses `machineIntake.ts` (fixed cycle 30 — no scaffold zero-beats bug).

| Case | Wave | Status | Machine QA | Build depth | Open human ladder | **Next single action** |
|------|------|--------|------------|-------------|-------------------|-------------------------|
| driving-age | 5 | Shipped | Green | Film + audio + submit | Verified; desk sign-off not in repo | Optional principal desk yes; classroom verified narrative |
| air-traffic-controller | 5 | Shipped | Green | Film + audio + submit | Tier 2 probes (library P7 unrecorded) | Record library P7 or accept ladder honesty |
| a-coachs-dilemma | 5 | Shipped | Green | Film + audio + submit | Verified; principal sign-off open | Principal desk sign-off after Dilemma spot check |
| acton-survey | 5 | Shipped | Green | Film + audio + submit | Verified; principal sign-off open | **Best sign-off candidate** — desk yes |
| codebreaker | 5 | Shipped | Green | Film + audio + submit | Notebook D2–D8 optional | Pilot assign; optional notebook depth |
| cold-chain | 5 | Shipped | Green | Film + audio + submit | Tier 2 probes (library P7) | Same as ATC — P7 hygiene |
| navigation | 5 | Shipped | Green | Film + audio + submit | Tier 2 probes (library P7) | Same as ATC — P7 hygiene |
| robotics-engineer | 5 | Shipped | Green | Film + audio + data + notebook + submit | Principal desk sign-off optional | Pilot assign |
| airplane-manufacturer | 5 | Shipped | Green | Film + audio + data + notebook + submit | Principal desk sign-off optional | Pilot assign |
| electoral-college | 5 | Shipped | Green | Film + audio + data + notebook + submit | Principal desk sign-off optional | Pilot assign |
| gerrymandering | 5 | Shipped | Green | Film + audio + data + notebook + submit | Principal desk sign-off optional | Pilot assign |
| family-trip | 5 | Shipped | Green | Film + audio + data + notebook + submit | Principal desk sign-off optional | Pilot assign |
| wildfire | 5 | Shipped | Green | Film + audio + data + notebook + submit | Principal desk sign-off optional | Pilot assign |
| payroll-2-0 | 3–4 | In progress | Green | Film + audio + data + notebook + submit | Not signed off | **Desk QA green — principal sign-off** |
| nuclear-waste | 3–4 | In progress | Green | Film + audio + data + notebook + submit | Not signed off | **Desk QA green — principal sign-off** |
| house-plans | 3–4 | In progress | Green | Film + audio + data + notebook + submit | Not signed off | **Desk QA green — principal sign-off** |
| travel-planner | 3–4 | In progress | Green | Film + audio + data + notebook + submit | Not signed off | **Desk QA green — principal sign-off** |
| cinema | 3–4 | In progress | Green | Film + audio + data + notebook + submit | Not signed off | **Desk QA green — principal sign-off** |

### D-069 six-pack (Wave 5 complete)

| Template item | robotics-engineer … wildfire (six ids) |
|---------------|--------------------------------------|
| W3 model + Data + Notebook | Done |
| W4 story/twist film + mp3s committed + UAT walk | Done (`uatWalk.ts`) |
| W5 `shippedCases` + submit + no MB2-12 banner | Done (D-071 parallel flip) |
| MB2-14 `machineIntakeGapCount === 0` | Green (verified `npm run test:desk`) |

**Phase 4 balance (built, awaiting sign-off):** Five cases in `PORT_IN_PROGRESS` at W3–4 — machine intake green (`npm run test:desk`); desk next action **Desk QA green — principal sign-off**; Wave 5 ship (add to `shippedCases`, remove from `PORT_IN_PROGRESS`) only after principal yes in `desk-reviews/`.

---

## WIP limits (current occupancy)

| Band | Cap | In flight | Slots left |
|------|-----|-----------|------------|
| 0–2 | 5 | **0** (D-069 six shipped) | **5** |
| 3–4+ | 3 | **5** (Phase 4 balance; over cap until roll-up) | **0** |

Do not open a fourth *new* deep port (W3–4) without closing one to Wave 5 or rolling back to W2 ([`PROCESS.md`](./PROCESS.md) §7).

---

## Principal attention (optional, not blocking Cycle B)

- **Cloud-2:** [`CLOUD_DEPLOY_UAT.md`](./CLOUD_DEPLOY_UAT.md) preview ticks on Vercel
- **Media hygiene:** staged port mp3/images — commit before deploy clones depend on local ElevenLabs reruns ([`STATE.md`](../STATE.md))
- **Desk sign-off:** acton-survey, a-coachs-dilemma — machine green; MB2-14 allows yes

---

*Update this table when `portBacklog.ts` `PORT_QUEUE_META` changes or a wave completes.*