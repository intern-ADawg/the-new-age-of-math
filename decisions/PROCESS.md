# Process — Math Builder 2.0

**Current bar as-of 2026-12-09.** Companion to [DOCTRINE.md](./DOCTRINE.md), [DECISION_LOG.md](./DECISION_LOG.md), [STATE.md](../STATE.md), and [PLATFORM_PLAN.md](./PLATFORM_PLAN.md).

## 1. What each document is for

| Document | Updates when | Holds |
|----------|----------------|-------|
| **DOCTRINE.md** | We adopt or supersede a hard line | MB2-xx rules, humility clause |
| **PROCESS.md** (this file) | We change how we work or the current bar | Cycles, checklists, record classes, change log |
| **DECISION_LOG.md** | Each surrogate or principal pick | Append-only D-xxx rows with votes |
| **STATE.md** | End of each cycle | Phase, gate checklist, next inputs |
| **PLATFORM_PLAN.md** | Sequencing or architecture shifts | Tracks A–D, APIs, curriculum spine — not case QA detail |
| **Code** | Implementation | `intakeChecklist.ts`, `chapterRubric.ts`, `desk.test.ts` — must stay aligned with §2–3 |

Do **not** fold doctrine + platform + case QA into one file. That blur produced the P7 miss (open “6 of 7” read as unfinished work instead of **library gate of record** vs **current accessibility bar**).

## 2. Record classes (read this before metrics)

| Class | Example | Mutable by 2.0? |
|-------|---------|------------------|
| **Library snapshot** | `case.json` qa 2026-08-17, pipeline 2026-11-24 | No — display only |
| **Desk chapter grades** | Story / data / film rows | Yes — when we rebuild that case in-app |
| **Desk probe adjudication** | P7 run on rebuilt ATC | Yes — filed under `desk-reviews/`, does not patch library |
| **Human sign-off** | `desk-reviews/<id>.json` yes/no | Yes — local |

## 3. Case intake cycle (D-037)

One **named case** per cycle:

1. Load library proof read-only (`libraryProofs.ts`).
2. Walk `intakeChecklist.ts` — rebuild every **gap** row in that cycle.
2b. **Dilemma context (MB2-11, D-048):** for each **new** port, add a row in `dilemmaContextBundles.ts` (copy grounded in `src/data/*Dilemma*` or equivalent UI). Run `gradeDilemmaContext` — intake fails on **gap**; cases without a bundle stay **not-recorded**. Manual UAT on the Dilemma tab still required: a reader can state stake, hero job, and what is *not* being decided.
3. Apply presentation bar (D-038): pictures, tables, term hovers, source links on **next** case only.
4. **Photo film bar** (D-041, D-055, D-057, skill `case-story-film` § *Sourcing stills*): beat-synced `StoryVideo`; Wikimedia + credited illustrations + SVG overlays; **one distinct full-frame still per beat** (semantic match + no cross-case JPG reuse without honest caption; `beatPhotoFilmReuseGaps` blocks lazy reuse); separate twist film id; `photoFilmGaps` / intake row **Film the places**; no notebook answers on frames.
5. Browser UAT once — must satisfy `UAT_STORY_FILM_WALK_BAR` in `caseStoryFilm.ts` for photo-film cases; record in `uatWalk.ts`.
6. Return with **both** gap counts and probe class spelled out (MB2-02, MB2-03, MB2-04).
7. Log decisions in DECISION_LOG; refresh STATE.

**Proof deck:** Driving Age. **Returned UAT:** Air Traffic Controller (library probes frozen; desk P7 per MB2-10 when executed).

## 4. When the library gate is older than our bar

Example: P7 added 2026-09-03; case passed six-probe gate 2026-08-17.

1. State the **library gate of record** (six probes, P7 not in file).
2. State **why** that is not “missing homework” (probe did not exist at run date) — MB2-03.
3. Run **current** P7 against the **student surfaces in this app**; save under desk adjudication — MB2-04.
4. UI: ladder may close Tier 2 when library P1–P6 are clean **and** desk P7 is filed PASS/FAIL, without writing library.

## 5. Change log (process learnings)

| Date | Learning | Doc / code |
|------|----------|------------|
| 2026-11-27 | Separate pipeline vs `case.json` gaps on the review column | D-039, ReviewColumn |
| 2026-11-27 | Presentation bar in intake, no backward rescore | D-038, intakeChecklist |
| 2026-11-27 | “Not recorded” for P7 misread; need not-in-gate + desk rerun | MB2-03, MB2-10, principal |
| 2026-12-09 | Process knowledge scattered; adopt three-layer docs | D-046, this file |
| 2026-12-09 | Photo film locked as `case-story-film` skill; Coach on film intake bar | `.cursor/skills/case-story-film`, `caseStoryFilm.ts`, `coachChapters.ts` |
| 2026-12-09 | Dilemma QA: context + importance bundle; Acton template; no backward rescoring | D-048, MB2-11, `dilemmaContext.ts`, `dilemmaContextBundles.ts` |
| 2026-12-10 | End-to-end lifecycle map; visible route ≠ ship | D-051, `CASE_LIFECYCLE.md`, MB2-12 |
| 2026-12-10 | D-046 adopted modified B; port wave factory | D-046, `CASE_PORT_TEMPLATE.md`, `PROGRESS_WAVES.md` per-case boards |
| 2026-12-11 | Principal sign-off gated on machine intake green | D-056, MB2-14, `machineIntake.ts`, desk sign-off UI + API |
| 2026-12-11 | Phased port concurrency: 5 scaffold / 3 deep | D-058, this file §7 |

## 6. Conversation → UAT → ship (D-051)

The full **lifecycle map** (library Tier 1/Tier 2 vs desk intake, chapters, adjudication, UAT, ops gate) lives in [CASE_LIFECYCLE.md](./CASE_LIFECYCLE.md). Use it when asking whether we are “done” or “shippable.”

| Phase | Primary record | Common mistake |
|-------|----------------|----------------|
| Library gate | `case.json` / pipeline snapshot | Treating corpus PASS as student-ready |
| Desk rebuild | `intakeChecklist.ts` + chapter rows | Treating chapter green as probe refresh (MB2-05) |
| Student URL early | Route + `PORT_IN_PROGRESS` | Treating `/case/…` as assignable (MB2-12) |
| Ship | `shippedCases` + ops rows | Adding to catalog before Wave 5 / intake green |

**Rule:** A visible Hero route does **not** imply ship. Assignment waits until machine intake, UAT, principal sign-off, and ops gate pass ([PROGRESS_WAVES.md](./PROGRESS_WAVES.md) Wave 5).

## 7. Port concurrency (D-058)

Parallel ports use the wave factory ([`CASE_PORT_TEMPLATE.md`](./CASE_PORT_TEMPLATE.md), [`PROGRESS_WAVES.md`](./PROGRESS_WAVES.md)). **Principal one-pager:** [`PORT_RUNBOOK.md`](./PORT_RUNBOOK.md) (lanes, gates, where-we-are table, WIP). Caps are intentional; they do **not** relax **MB2-09** (one **named primary** case per cycle for rebuild/fix return) or **MB2-14** (machine intake before principal sign-off).

| Wave band | Max concurrent `PORT_IN_PROGRESS` | What runs here |
|-----------|-----------------------------------|----------------|
| **0–2** (scaffold) | **5** | Route, dilemma bundle, seven-tab shell, honest chapter rows — no Wave 4 film bar |
| **3–4** (model + film + UAT) | **3** | `sensitivity_model` port, mp3s, per-beat stills (D-057 skill), browser UAT, desk tests |
| **5** (ship) | **≤3** finishing | Ops gate + principal desk sign-off; prefer **one** primary sign-off return per cycle when possible |

**Do not** start a fourth case at Wave 3–4 while three are already there without closing one to Wave 5 or rolling it back to Wave 2. Phase 2 proved three parallel Wave 4 tracks stress film sourcing and principal review (navigation D-055/D-057).

## 8. Not in scope here

- Authoring pipeline in the Math Builder repo (MCS ledger, `tier1_structural.py`, `tier2_probes.py`).
- Replacing D-xxx IDs with MB2-xxx in the decision log (different jobs: **choices** vs **rules**).