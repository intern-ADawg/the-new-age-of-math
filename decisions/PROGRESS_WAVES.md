# Progress waves — Math Builder 2.0

**As-of:** 2026-12-12 · Phase 4 balance scaffolds started (Wave 0–2). Phase 0–3 registry remains **13** ids in `shippedCases`; desk Status is **Shipped** only after principal sign-off yes.  
**Maps:** [`STATE.md`](../STATE.md) · [`CASE_PORT_BACKLOG.md`](./CASE_PORT_BACKLOG.md) · [`CASE_PORT_TEMPLATE.md`](./CASE_PORT_TEMPLATE.md) · [`CASE_LIFECYCLE.md`](./CASE_LIFECYCLE.md) (conversation→UAT→ship, **D-051**) · **D-046** decided (three-layer docs + lifecycle companion).

**Hard line:** D-015 — no writes to the Math Builder case library.

**Concurrency (D-058):** up to **5** `PORT_IN_PROGRESS` at Waves **0–2**; at most **3** at Waves **3–4+**. **D-069 six-pack:** Wave **3–4** built cycle 28; **Wave 5 shipped** cycle 30 (D-071 parallel flip — overrides D-070 one-by-one wait). `PORT_IN_PROGRESS` now **empty** for backlog Phase 0–3. See [PROCESS.md](./PROCESS.md) §7 and [PORT_RUNBOOK.md](./PORT_RUNBOOK.md).

---

## Wave 0 — Phase 2 route scaffold (cycle 21, D-050)

- [x] `PORT_IN_PROGRESS` + `/case/codebreaker` route (`CodebreakerWork` placeholder)
- [x] Backlog row 🚧 + [`CODEBREAKER_PORT_BRIEF.md`](./CODEBREAKER_PORT_BRIEF.md)
- [x] Confirm **not** in `shippedCases` / not assignable (ops gate)

---

## Wave 1 — Codebreaker intake foundations (cycle 22)

Corpus read-only; desk records only in this repo.

- [x] Read-only `libraryProofs` row (`codebreaker`) — pipeline 30/33 pass, gaps 3; `case.json` gaps_open 1; probes P1–P7 PASS; margin 11.1%
- [x] `hasDrivingAgeFormat` includes `codebreaker` (seven-step shell counts as format-built for intake scaffold)
- [x] Draft [`src/data/codebreakerDilemma.ts`](../src/data/codebreakerDilemma.ts) + `dilemmaContextBundles` entry (MB2-11; no facilitator leak / no answer hint)
- [x] [`src/data/codebreakerCoach.ts`](../src/data/codebreakerCoach.ts) — coach step goals per tab
- [x] Expand [`CodebreakerWork.tsx`](../src/pages/case/CodebreakerWork.tsx) — seven-tab shell (Dilemma wired; other tabs stub honestly; Acton-style nav + `CoachDrawer`; **not** a playable story)
- [x] Desk preview: `/desk/library/codebreaker` renders rebuild shell (`LibraryCase` + `review` mode)
- [x] Desk review column: `FormatAndChapters` wired (was 0 story beats + generic chapter copy)
- [x] Tests: not shipped; `libraryProof`; dilemma bundle grades **pass** when filed

---

## Wave 2 — Format grade + chapter check scaffold

- [x] Add [`src/desk/codebreakerChapters.ts`](../src/desk/codebreakerChapters.ts) — surface flags + narration/film hooks like Acton/Coach
- [x] Wire `FormatAndChapters` + `chapterChecks` for `codebreaker`
- [x] Hook `chapterChecks` / `FormatAndChapters` for `codebreaker` (beats, clips, presentation bar D-038)
- [x] Student UX: port banner + Wave 4 story/twist honesty; desk chapter rows gap story/warmup (dilemma/coaching may pass)
- [ ] Re-run desk machine checklist against published HTML tab list (gap doc in brief § seven-step table)
- [x] Read corpus `sensitivity_model.py` for deliverable ids (D1–D8) — names only, no library write

---

## Wave 3 — Data + notebook model port (cycle 23)

- [x] Port `cases/codebreaker/sensitivity_model.py` logic → [`src/cases/codebreaker/model.ts`](../src/cases/codebreaker/model.ts) (Convention 4; D1/D4/D7 + twist bits)
- [x] [`CodebreakerData.tsx`](../src/pages/case/CodebreakerData.tsx) — Appendix tables, bar chart, conventions (D-038 start)
- [x] [`CodebreakerNotebook.tsx`](../src/pages/case/CodebreakerNotebook.tsx) — stepped D1/D4/D7 checks (no cipher winner leak)
- [x] Wire data + notebook tabs in `CodebreakerWork.tsx`; update `CODEBREAKER_SURFACE` + chapter/math rows
- [ ] Server coach hints for codebreaker (if needed) mirroring Acton pattern
- [ ] Remaining D2/D3/D5/D6/D8 notebook steps (histogram/pie/bar + D8 metric essay)

---

## Wave 4 — Narration, film, presentation, UAT

- [x] Story beat map → `overview-N.mp3` + `codebreakerStory.ts` full copy (6 + 2 beats)
- [x] Photo film (`codebreakerFilm.ts`, `codebreakerFigures.tsx`, `caseStoryFilm.ts`) + `codebreaker-twist` id; Wikimedia images in `public/images/codebreaker/`
- [x] `StoryVideo` on Story + Twist tabs; warm-up drills in `warmup.ts`; `codebreakerPresentationGaps()` on desk intake
- [x] Browser UAT walk filed (`uatWalk.ts`); machine intake UAT row **pass** on desk (10 Dec 2026 preview walk)

---

## Wave 5 — Desk intake green + ops gate → `shippedCases`

- [x] Machine intake **0 gaps** + chapters **8/8** green on desk (all seven targets; MB2-14 + `desk.test.ts` 2026-12-11)
- [x] Principal verbal sign-off cycle 27 (codebreaker, cold-chain, navigation)
- [x] Neon submit path verified for `codebreaker` (client `/api/submit` + syncProgress; dev UAT)
- [x] Update `shippedCases` + `CASE_PORT_BACKLOG` ✅; remove from `PORT_IN_PROGRESS`
- [x] Guide assign enabled (`server/db.js` ops gate); curriculum hero gap updates per branch ship

---

## Cold Chain — Calculus branch (parallel scaffold, cycle 23)

Wave factory: [`COLD_CHAIN_PORT_BRIEF.md`](./COLD_CHAIN_PORT_BRIEF.md).

### Wave 0–1 (this cycle)

- [x] `PORT_IN_PROGRESS` + `/case/cold-chain` + [`ColdChainWork.tsx`](../src/pages/case/ColdChainWork.tsx) seven-tab shell + banner
- [x] Read-only `libraryProofs` row (margin 17.1%; pipeline 27/33)
- [x] `dilemmaContextBundles` + coach steps + draft story beat
- [x] `hasDrivingAgeFormat` + desk preview at `/desk/library/cold-chain`
- [x] Tests: not shipped; dilemma context **pass**

### Wave 2 (cycle 23 — desk parity with Codebreaker scaffold)

- [x] `coldChainChapters.ts` + honest chapter rows (dilemma/coaching/warmup pass; story/data/notebook/math/twist gap)
- [x] Full overview + twist beats in `coldChainStory.ts`; `coldChainNarration.ts` + `scripts/narrate-cold-chain.mjs`
- [x] `coldChainFilm.ts` + `caseStoryFilm` registration; presentation gaps in `coldChainCase.ts`
- [x] Desk intake on `/desk/library/cold-chain` — narration beat count honest; film/presentation rows gap until Wave 4
- [x] `libraryProofs` — P7 **not recorded** (six-probe gate); ladder open step **Tier 2 probes** (6 of 7)
- [x] Tests in `desk.test.ts`

### Wave 3

- [x] Port `sensitivity_model.py` → [`src/cases/cold-chain/model.ts`](../src/cases/cold-chain/model.ts)
- [x] [`ColdChainData.tsx`](../src/pages/case/ColdChainData.tsx) + [`ColdChainNotebook.tsx`](../src/pages/case/ColdChainNotebook.tsx)

### Wave 4 (desk parity — machine intake 9/9, chapters 8/8)

- [x] Narration mp3s (`public/audio/cold-chain/`) — `node scripts/narrate-cold-chain.mjs`
- [x] Photo film — [`coldChainFigures.tsx`](../src/components/film/coldChainFigures.tsx), scenes wiring, [`ColdChainWork.tsx`](../src/pages/case/ColdChainWork.tsx) `StoryVideo`
- [x] **D-055** per-beat Wikimedia stills (10 assets); desk `beatPhotoFilmReuseGaps` — replaced 2-image placeholder reuse
- [x] **Navigation D-055** — 8 distinct beat stills + `NAVIGATION_BEAT_PHOTO_SRCS` / reuse gate (cycle 24)
- [x] Separate twist film id `cold-chain-twist`
- [x] Warm-up drills on tab; D-038 presentation bar on Data
- [x] `coldChainChapters` SURFACE + [`FormatAndChapters`](../src/pages/desk/FormatAndChapters.tsx) `animated=true`
- [x] [`uatWalk.ts`](../src/desk/uatWalk.ts) browser notes
- [x] `desk.test.ts` intake + chapter bar

### Wave 5+

- [x] Machine intake **0 gaps** + chapters **8/8** (c26 QA)
- [x] Neon submit wired (`ColdChainWork` → `/api/submit` + syncProgress; dev UAT)
- [x] `shippedCases`; port banner removed (library P7 ladder may stay open — not faked)

---

## Navigation — Linear Algebra branch (parallel scaffold, cycle 23)

Wave factory: [`NAVIGATION_PORT_BRIEF.md`](./NAVIGATION_PORT_BRIEF.md).

### Wave 0–1 (this cycle)

- [x] `PORT_IN_PROGRESS` + `/case/navigation` + [`NavigationWork.tsx`](../src/pages/case/NavigationWork.tsx) seven-tab shell + banner
- [x] Read-only `libraryProofs` row (margin 18.15%; pipeline 27/33)
- [x] `dilemmaContextBundles` + coach steps + draft story beat
- [x] `hasDrivingAgeFormat` + desk preview at `/desk/library/navigation`
- [x] Tests: not shipped; dilemma context **pass**

### Wave 2 (cycle 23)

- [x] `navigationChapters.ts` + honest chapter rows
- [x] Full overview + twist beats; `navigationNarration.ts` + `scripts/narrate-navigation.mjs`
- [x] `navigationFilm.ts` + `caseStoryFilm` registration; `navigationCase.ts` presentation gaps
- [x] Desk intake on `/desk/library/navigation`; P7 not recorded; ladder **Tier 2 probes**
- [x] Tests in `desk.test.ts`

### Wave 3

- [x] Port sensitivity model → [`src/cases/navigation/model.ts`](../src/cases/navigation/model.ts)
- [x] [`NavigationData.tsx`](../src/pages/case/NavigationData.tsx) + [`NavigationNotebook.tsx`](../src/pages/case/NavigationNotebook.tsx)

### Wave 4 (desk parity)

- [x] Narration mp3s (`public/audio/navigation/`)
- [x] [`navigationFigures.tsx`](../src/components/film/navigationFigures.tsx) + `navigation-twist` on [`NavigationWork.tsx`](../src/pages/case/NavigationWork.tsx)
- [x] **D-057** semantic per-beat Wikimedia + generated stills (replaced cold-chain JPG byte reuse); skill `case-story-film` § *Sourcing stills*
- [x] Warm-up, presentation bar, `animated=true`, UAT, desk tests

### Wave 5+

- [x] Machine intake **0 gaps** + chapters **8/8** (c26 QA)
- [x] Neon submit wired (`NavigationWork` → `/api/submit` + syncProgress; dev UAT)
- [x] `shippedCases` + ship (library P7 not recorded — ladder honest)

---

## Parallel track (not gated on Codebreaker ship)

### Phase 1 sign-off (Acton + Coach)

- [ ] Principal **desk sign-off** — **acton-survey** after Dilemma-tab spot check
- [ ] Principal **desk sign-off** — **a-coachs-dilemma** (optional desk P7 + Dilemma tab)
- [ ] Do **not** rescore presentation on Coach (D-038 not-recorded)

### Track C — R3 provisional feedback

See **[FEEDBACK_ASSESSMENT_SPEC.md](./FEEDBACK_ASSESSMENT_SPEC.md)** (D-060–D-062): unlock tiers, derived insights, cycles A–F.

- [x] **Cycle A** — guide provisional rubric + structured confirm (`outcome` K1–K6); Cycle B Hero T2 view still open
- [ ] Dedicated guide-facing provisional feedback slice beyond `POST /api/guide/confirm` draft stub
- [ ] Wire to reviewed assignments without claiming full R5 consent
- [ ] **Cycle B–E** — Hero T2→T4 + calibration gate (deferred until A ships)

### Guide polish

- [x] **Curriculum map** (`/guide/curriculum`) — per-branch spine breakdown, interest feeders, `cases_index` touch profile, Hero shipped vs gap columns (readmodel-only counts)
- [ ] Guide exception home (D-016) — **built c20**; remaining UX polish as needed
- [ ] Optional Coach desk P7 re-run (hygiene)

### D-046 — Process knowledge format

- [x] Principal decision: **modified B** — `DOCTRINE.md` + `PROCESS.md` + DECISION_LOG + STATE + `CASE_LIFECYCLE.md`; [`CASE_PORT_TEMPLATE.md`](./CASE_PORT_TEMPLATE.md) for wave factory
- [ ] MB2 enforcement pointers in tests over time (no MCS lifecycle clone in 2.0)

---

## Phase 4 balance scaffolds (2026-12-12)

Wave 0–2 shells only. **Not** in `shippedCases`. Port queue status: **In progress**.

- [x] `payroll-2-0` — `/case/payroll-2-0` + `PORT_IN_PROGRESS`
- [x] `nuclear-waste` — `/case/nuclear-waste` + `PORT_IN_PROGRESS`
- [x] `house-plans` — `/case/house-plans` + `PORT_IN_PROGRESS`
- [x] `travel-planner` — `/case/travel-planner` + `PORT_IN_PROGRESS`
- [x] `cinema` — `/case/cinema` + `PORT_IN_PROGRESS`

---

## Quick reference

| Wave | Name | Exit criterion |
|------|------|----------------|
| 0 | Route scaffold | Port route exists; not shipped |
| 1 | Intake foundations | Library proof + dilemma bundle + seven-tab shell on desk |
| 2 | Chapters scaffold | `<case>Chapters` + desk format/chapter rows honest |
| 3 | Data/notebook | Model checks + student data/notebook tabs |
| 4 | Film + UAT | Narration, photo film, presentation, walk filed |
| 5 | Ship | Ops gate + `shippedCases` |