# STATE — Math Builder 2.0

Updated 2026-12-17. Port queue **Shipped** only when machine intake is green **and** principal sign-off is yes; otherwise **Awaiting sign-off** or **In registry**. **13** ids remain in `shippedCases`. Phase 4 balance ports built (W3–4) in `PORT_IN_PROGRESS`: payroll-2-0, nuclear-waste, house-plans, travel-planner, cinema — machine intake green, awaiting principal desk sign-off (not in `shippedCases`). Prior: cycle 30 (D-071 registry + D-072/D-073). Prior: **cycle 29** (D-070 browser UAT); **cycle 28** (D-069 Wave **3–4** built); **cycle 27** (first Wave 5 trio). **Where we are (ports):** [`decisions/PORT_RUNBOOK.md`](./decisions/PORT_RUNBOOK.md) and Desk **Port queue** at http://127.0.0.1:5173/desk (`wave` + `next action` columns). Decision rows in `decisions/DECISION_LOG.md`. Plans: [`CLOUD_DEPLOY_PLAN.md`](./decisions/CLOUD_DEPLOY_PLAN.md), [`FEEDBACK_ASSESSMENT_SPEC.md`](./decisions/FEEDBACK_ASSESSMENT_SPEC.md), [`DATA_RECORDS.md`](./decisions/DATA_RECORDS.md).

## Current phase
**Phase 1** closing (Acton/Coach sign-off). **Phase 2–3 port queue** — Wave **5** **complete** (**13/13** shipped; backlog Phase 0–3 ids assignable) + **Track Cloud-2** (Vercel UAT) + **Track C Cycle A** (guide provisional rubric). Waves: [`PROGRESS_WAVES.md`](./decisions/PROGRESS_WAVES.md).

## Gate checklist
1. **Shipped ops gate** — **13/13** `shippedCases` registry; assign + port queue **Shipped** only when live `machineIntakeGapCount === 0` (D-072/D-073). Desk intake page must match tests (`FormatAndChapters` uses `machineIntake.ts`). **Git:** commit `public/audio` + `public/images` for Wave 5 ids before deploy (else 404 on preview).
2. **Neon learner SoR** — D-053 enforced.
3. **Curriculum / suggest** — D-052 closed; **Cloud-1 done** (`content/readmodel/` + `npm run sync:readmodel`).
4. **Guide exception home** — c20.
5. **R5 consent** — not started.
6. **Cloud deploy** — Cloud-1 done; **Cloud-2** `verify:deploy` + [`CLOUD_DEPLOY_UAT.md`](./decisions/CLOUD_DEPLOY_UAT.md); preview UAT open.
7. **Track C Cycle A** — grader + `POST /api/guide/grade` + guide inbox draft rubric (Cycle B Hero T2 next).
8. **Cloud-3 partial** — desk POST **503** on Vercel (no `DESK_FS_OK`).

## Closed decisions (recent)
- **D-063** / **D-064** — Phased cloud tracks 26–28; desk Neon in Cloud-3 (git workflow until then).
- **D-062** / **D-061** / **D-060** — Assessment spec, derived insights, unlock tiers T0–T5.
- **D-059** — Cloud layering.

## Closed this cycle (c27)
- **Wave 5 ship:** **codebreaker**, **cold-chain**, **navigation** in `shippedCases` (principal sign-off); assignable via guide ops gate.
- **Wave 5 submit:** `CodebreakerWork`, `ColdChainWork`, `NavigationWork` (see QA table below).
- **Cloud-2:** `scripts/verify-deploy-env.mjs`, `npm run verify:deploy`, `CLOUD_DEPLOY_UAT.md`.
- **Cycle A:** `server/grader.js`, guide **Generate draft** / K1–K6 confirm.
- **Desk guard:** Vercel blocks durable desk draft/review POST.
- **Tests:** `npm run test:desk` — see QA table (per-case tagged + shared desk tests).

## Closed prior cycle (c26 build — cloud slice)
- `decisions/CLOUD_DEPLOY_PLAN.md`; Cloud-1 code + **654 KiB** readmodel bundle; health `corpus` / `readmodel_source`; desk tests pass.

## Port QA — thirteen cases (2026-12-11)

**Machine QA** = `machineIntakeGapCount === 0`, chapters **8/8**, `photoFilmGaps` empty, presentation pass where required, UAT walk filed. **Tests** column = count of `sevenCaseTestTitle(caseId, …)` cases in `tests/desk.test.ts` (manifest-checked against `src/desk/sevenCaseQa.ts`); **Pass** = same while the suite is green. Shared desk tests (draft rules, human review, library batch, …) are not split per case. **Human ladder** = library `ladder()` open step + principal desk sign-off (`desk-reviews/`); separate from machine pass.

| Case | Machine QA | Tests | Pass | Open human ladder | Notes |
|------|------------|------:|-----:|-------------------|--------|
| **driving-age** | Green (0 gaps; 8/8 ch.; UAT filed) | 17 | 17 | **Verified** classroom run; principal sign-off not in repo | Reference intake; Neon submit wired |
| **air-traffic-controller** | Green (presentation pass; photo film) | 3 | 3 | **Tier 2 probes** (library P7 unrecorded; no desk P7 re-run) | Submit wired; assignable |
| **a-coachs-dilemma** | Green (8/8; presentation not-recorded) | 3 | 3 | **Verified**; optional desk P7; principal sign-off open | Submit wired; 5 library pipeline gaps (separate record) |
| **acton-survey** | Green (9/9; presentation pass) | 4 | 4 | **Verified**; desk P7 re-run **PASS**; principal sign-off open | Submit wired; **10 mp3s staged** (were untracked) |
| **codebreaker** | Green (9/9; Wave 4 film/audio) | 3 | 3 | Notebook D2–D8 backlog optional | **Shipped** — assignable; Submit wired |
| **cold-chain** | Green (9/9; D-055 stills) | 2 | 2 | **Tier 2 probes** (library P7 unrecorded) | **Shipped** — assignable; Submit wired |
| **navigation** | Green (9/9; D-057 stills) | 2 | 2 | **Tier 2 probes** (library P7 unrecorded) | **Shipped** — assignable; Submit wired |
| **robotics-engineer** | Green (Wave 5 film/audio) | 3 | 3 | Principal desk sign-off optional | **Shipped** — assignable; Submit wired |
| **airplane-manufacturer** | Green | 2 | 2 | Principal desk sign-off optional | **Shipped** — assignable; Submit wired |
| **electoral-college** | Green | 2 | 2 | Principal desk sign-off optional | **Shipped** — assignable; Submit wired |
| **gerrymandering** | Green | 2 | 2 | Principal desk sign-off optional | **Shipped** — assignable; Submit wired |
| **family-trip** | Green | 2 | 2 | Principal desk sign-off optional | **Shipped** — assignable; Submit wired |
| **wildfire** | Green | 2 | 2 | Principal desk sign-off optional | **Shipped** — assignable; Submit wired |

**Asset hygiene:** MPEG mp3 under `public/audio/{id}/` for all **13** port QA cases. Some D-069 beats use stand-in stills (Commons gaps) — semantic audit per D-057 optional before Wave 5 ship.

**Principal can review now:** Machine-intake-green desk pages for all **thirteen** — `/desk/library/{id}` on `http://127.0.0.1:5173` (after `npm run dev`). Sign-off UI unblocked (MB2-14). All thirteen Hero routes assignable via catalog after state refresh.

**Hero case URLs (all shipped):** `/case/driving-age`, `/case/air-traffic-controller`, `/case/a-coachs-dilemma`, `/case/acton-survey`, `/case/codebreaker`, `/case/cold-chain`, `/case/navigation`, `/case/robotics-engineer`, `/case/airplane-manufacturer`, `/case/electoral-college`, `/case/gerrymandering`, `/case/family-trip`, `/case/wildfire`.

**Catalog:** http://127.0.0.1:5173/catalog — lists assignments from Neon state (`syncShippedAssignments` backfills new ships on load).

**Open ladder (not ship blockers):** Verified classroom (driving-age, acton, coach); library **P7** unrecorded (ATC, cold-chain, navigation). Codebreaker notebook D2–D8 optional in [`PROGRESS_WAVES.md`](./decisions/PROGRESS_WAVES.md) Wave 3 backlog.

**QA command:** `npm run test:desk` — **71** + **38** tests green (cycle 30 / D-071). **Wave 5 ship:** D-071 — all six flipped parallel (override D-070 wait); MB2-12 student banners removed.

## Open decisions (principal)
- **D-060 spec §5 (optional):** calibration bar; T4 unlock N; rubric prompts — not blocking Cycle A or Cloud-2.

## Cycle 26 remaining workstreams
| Stream | Acceptance |
|--------|------------|
| **Wave 5** | **Done** — **13/13** in `shippedCases`; guide assign on all thirteen; optional live Neon submit UAT |
| **Cloud-2** | Script done; **preview UAT** ticks still open (`CLOUD_DEPLOY_UAT.md`) |
| **Track C Cycle A** | **Done** — grader + guide inbox; Cycle B Hero view next |

## Next primary build (D-065, cycle 28)

**Primary (code):** **Track C Cycle B** — Hero T2 confirmed feedback (`outcome` + `guide_note`; no provisional leak).  
**Parallel port:** D-069 six-pack **shipped** (D-071). **Next ports:** Phase 4 breadth picks in [`CASE_PORT_BACKLOG.md`](./decisions/CASE_PORT_BACKLOG.md). See [`PORT_RUNBOOK.md`](./decisions/PORT_RUNBOOK.md).  
**Parallel (principal):** Cloud-2 [`CLOUD_DEPLOY_UAT.md`](./decisions/CLOUD_DEPLOY_UAT.md); optional desk sign-off on acton / coach (machine green).  
**Hygiene:** commit staged port media / readmodel for deploy clones.  
**Later:** Cloud-3 Neon desk.

Full lane/gate/WIP table: [`PORT_RUNBOOK.md`](./decisions/PORT_RUNBOOK.md).

## Workers in flight
None (D-069 six-port story/film build completed cycle 28).

## Retrospective (c25)
- **Worked:** MD5 cross-folder audit; Commons `Special:FilePath`.
- **c26 note:** Cloud tracks parallel Wave 5 per D-063 (not a ship blocker).