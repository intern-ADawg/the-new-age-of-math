# STATE — Math Builder 2.0

Updated 2026-12-11, **cycle 27** (Wave 5 submit for trio). Prior: **cycle 26** (D-063 Cloud-1 + D-060–062 assessment preplan). Decision rows in `decisions/DECISION_LOG.md`. Plans: [`CLOUD_DEPLOY_PLAN.md`](./decisions/CLOUD_DEPLOY_PLAN.md), [`FEEDBACK_ASSESSMENT_SPEC.md`](./decisions/FEEDBACK_ASSESSMENT_SPEC.md), [`DATA_RECORDS.md`](./decisions/DATA_RECORDS.md).

## Current phase
**Phase 1** closing (Acton/Coach sign-off). **Phase 2** — Wave 5 trio + **Track Cloud-2** (Vercel UAT) + **Track C Cycle A** (guide provisional rubric). Waves: [`PROGRESS_WAVES.md`](./decisions/PROGRESS_WAVES.md).

## Gate checklist
1. **Shipped ops gate** — 4/4 `shippedCases`; in-flight Wave 5; MB2-14 intake green.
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
- **Wave 5 submit:** `CodebreakerWork`, `ColdChainWork`, `NavigationWork` (see QA table below).
- **Cloud-2:** `scripts/verify-deploy-env.mjs`, `npm run verify:deploy`, `CLOUD_DEPLOY_UAT.md`.
- **Cycle A:** `server/grader.js`, guide **Generate draft** / K1–K6 confirm.
- **Desk guard:** Vercel blocks durable desk draft/review POST.
- **Tests:** 74 desk tests, 0 fail.

## Closed prior cycle (c26 build — cloud slice)
- `decisions/CLOUD_DEPLOY_PLAN.md`; Cloud-1 code + **654 KiB** readmodel bundle; health `corpus` / `readmodel_source`; desk tests pass.

## Cycle 26 QA — seven cases (2026-12-11)

**Machine QA** = `machineIntakeGapCount === 0`, chapters **8/8**, `photoFilmGaps` empty, presentation pass where required, UAT walk filed. **Tests** = `npm run test:desk` (includes MB2-14 block for all shipped + `PORT_IN_PROGRESS`). **Human ladder** = library `ladder()` open step + principal desk sign-off (`desk-reviews/`); separate from machine pass.

| Case | Machine QA | `test:desk` | Open human ladder | Notes |
|------|------------|-------------|-------------------|--------|
| **driving-age** | Green (0 gaps; 8/8 ch.; UAT filed) | Pass | **Verified** classroom run; principal sign-off not in repo | Reference intake; Neon submit wired |
| **air-traffic-controller** | Green (presentation pass; photo film) | Pass | **Tier 2 probes** (library P7 unrecorded; no desk P7 re-run) | Submit wired; assignable |
| **a-coachs-dilemma** | Green (8/8; presentation not-recorded) | Pass | **Verified**; optional desk P7; principal sign-off open | Submit wired; 5 library pipeline gaps (separate record) |
| **acton-survey** | Green (9/9; presentation pass) | Pass | **Verified**; desk P7 re-run **PASS**; principal sign-off open | Submit wired; **10 mp3s staged** (were untracked) |
| **codebreaker** | Green (9/9; Wave 4 film/audio) | Pass | Principal sign-off; ops-shipped (`shippedCases`) | Submit **wired** (dev Neon UAT); **4 images staged** |
| **cold-chain** | Green (9/9; D-055 stills) | Pass | **Tier 2 probes** (P7 unrecorded); principal + ship | Submit **wired** (dev Neon UAT) |
| **navigation** | Green (9/9; D-057 stills) | Pass | **Tier 2 probes** (P7 unrecorded); principal + ship | Submit **wired** (dev Neon UAT) |

**Asset hygiene:** Real MPEG mp3 on disk for all seven; no HTML-as-audio. **Staged for commit (not yet committed):** port audio (acton, codebreaker, cold-chain, navigation), codebreaker + cold-chain + navigation images, acton mp3s, coach `film-*.jpg` (2). Commit when clones/deploys should not depend on local ElevenLabs reruns.

**Principal can review now:** Machine-intake-green desk pages for all seven — `/desk/library/{id}` on `http://127.0.0.1:5173` (after `npm run dev`). Sign-off UI unblocked (MB2-14). Best sign-off candidates: **acton-survey**, **a-coachs-dilemma** (shipped, submit UAT on student routes).

**Wave 5 closed this cycle (c27):** Student Submit tab on all three ports — `POST /api/submit`, `markSubmitted`, `syncProgress`, `logEvent` (same pattern as Acton/Driving Age). `/api/submit` does not require `shippedCases`; guide **assign** still does (`server/db.js`).

**Still blocked on Wave 5 / ship:** **codebreaker**, **cold-chain**, **navigation** — not in `shippedCases`, ops **assignable** row open, principal desk sign-off open; cold-chain/navigation library P7 not recorded; browser receipt UAT on Neon still manual; codebreaker notebook D2–D8 steps remain in [`PROGRESS_WAVES.md`](./decisions/PROGRESS_WAVES.md) Wave 3 backlog (does not fail machine intake today).

**Submit UAT URLs (signed-in Hero, dev):** `/case/codebreaker`, `/case/cold-chain`, `/case/navigation` → Dilemma pick → Submit tab → **Submit to guide**.

**QA command:** `npm run test:desk` — **72** tests, **0** fail (re-run 2026-12-11 c27 Wave 5 submit).

## Open decisions (principal)
- **D-060 spec §5 (optional):** calibration bar; T4 unlock N; rubric prompts — not blocking Cycle A or Cloud-2.

## Cycle 26 remaining workstreams
| Stream | Acceptance |
|--------|------------|
| **Wave 5** | Submit wired (c27); **live** Neon submit UAT, `shippedCases`, guide assign, desk sign-off for trio |
| **Cloud-2** | Script done; **preview UAT** ticks still open (`CLOUD_DEPLOY_UAT.md`) |
| **Track C Cycle A** | **Done** — grader + guide inbox; Cycle B Hero view next |

## Next-cycle inputs (cycle 28)
- **Wave 5 ship:** principal desk yes → `shippedCases` + drop `PORT_IN_PROGRESS` (one primary per MB2-09); live submit receipt on Neon.
- **CLOUD_DEPLOY_UAT** on Vercel preview; push readmodel when index changes.
- **Cycle B** — Hero T2 confirmed feedback UI.
- **Cloud-3** — Neon desk store.
- Acton/Coach principal desk sign-off.

## Workers in flight
None.

## Retrospective (c25)
- **Worked:** MD5 cross-folder audit; Commons `Special:FilePath`.
- **c26 note:** Cloud tracks parallel Wave 5 per D-063 (not a ship blocker).