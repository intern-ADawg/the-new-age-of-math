# Math Builder 2.0 — platform work plan

As-of **2026-12-09**. Companion to [PRD.html](../PRD.html), [STATE.md](../STATE.md), [DOCTRINE.md](./DOCTRINE.md), [PROCESS.md](./PROCESS.md), and the [curriculum dashboard](https://math-builder-three.vercel.app/dashboard.html) (static read-model; passcode required).

## 1. Two layers (do not merge blindly)

| Layer | Where it lives today | Role |
|--------|----------------------|------|
| **Corpus & curriculum** | Math Builder repo (`curriculum_tree.json`, `domains.json`, `cases_index.json`, case folders, `admin_core.py`) | Authoring pipeline, QA gates, Tree of Thought, `suggest_cases()`, assignment state machine, scoring skills |
| **Learner surface** | This repo (`math-builder-web`) | React case player, Case Desk intake, Clerk + Neon learner records, Coach.AI |

Hard lines: **DOCTRINE.md** (MB2-xx, this app). Library corpus rules remain **MCS-xx** in the Math Builder repo. **D-015 / MB2-01** — this app does not write the case library. **MCS-42** — dashboards are derived, static views; writes go through store-backed APIs (today: JSON files + `admin_core` in the legacy app; target: Neon in 2.0). Case QA **process** (intake cycle, record classes) lives in **PROCESS.md**, not in this platform plan.

The Vercel **dashboard** you linked is the **guide’s curriculum instrument** (coverage, gaps, taxonomy). It is not the student app. Heroes use Math Builder 2.0 routes (`/home`, `/case/...`).

## 2. Curriculum (larger context)

There is **no separate LMS curriculum**. Per PRD **R12**:

- **Spine:** `curriculum_tree.json` — 10 real branches (MS→HS), each maps to `acton_domains` (what “course” means for matching cases).
- **Interests:** `domains.json` — clusters, careers, `why_it_engages`, `authoring_priority`.
- **Case skills:** each case in `cases_index.json` lists `domains_touched`, tier (T1–T4), standards; warm-ups come from **per-case / per-step** `primary_skill` tags (not built in 2.0 yet).
- **Matching:** `suggest_cases()` ranks published/legacy cases the Hero has not completed, using reviewed self-assessment (interests + `current_branch` + grade). Same rules power the dashboard shortlist.

**Implication for build:** curriculum data is **read-only imports** into 2.0 (filesystem path via `MATH_BUILDER_CASES` / sibling data files). Do not re-author taxonomy in Neon.

## 3. End-to-end domain chain (Hero journey)

PRD journey stops map to **persistent objects** and **APIs**:

```mermaid
flowchart LR
  subgraph spine [Read-only spine]
    CT[curriculum_tree]
    DOM[domains.json]
    IDX[cases_index]
  end
  subgraph hero [Hero state - Neon SoR]
    L[learner profile]
    SA[self_assessment]
    ASG[assignment]
    PRG[case_progress]
    EVT[events]
    SUB[submission]
    FB[feedback / score]
  end
  CT --> SA
  DOM --> SA
  IDX --> ASG
  SA --> SUG[suggest_cases]
  SUG --> ASG
  ASG --> PRG
  PRG --> EVT
  PRG --> SUB
  SUB --> FB
  FB --> SUG
```

| Stop (PRD) | Build artifact | 2.0 status |
|------------|----------------|------------|
| 1 Pick / assigned | `assignments` + optional `suggest_cases` | Schema exists; only `driving-age` seeded; no assign API |
| 2 Warm-up | Case-scoped items → skill grid | Driving + ATC/Coach data; R12 skill grid not shared with guide |
| 3–4 Work + Coach | `case_progress`, `events`, Coach API | Progress in Neon; events in Neon (local cache + retry per MB2-13) |
| 5 Summary / pitch | Submission `work` JSON | Partial per case; R11 reasoning trail not started |
| 6 Submit | `saveSubmission` + PDF/fs fallback | Built for Driving Age pattern |
| 7 Reflect / rate case | Event types `reflect`, `confusing` | Client events only |
| 8 Guide confirm | Outcome, discussion, score (`admin_core`) | Not in 2.0 |
| 9 Next assignment | `suggest_cases` → new row | Not in 2.0 |

**Assignments** use the legacy state machine (`assigned` → `submitted` → `reviewed` → `complete`, plus `revise`). Port this enum and exception kinds (OVERDUE, STALE, AWAITING REVIEW, etc.) when building the guide room — do not invent a second machine.

**Submissions** support revisions (multiple rows per assignment); latest wins for scoring (see `admin_core._submission_sort_key`).

**Feedback** splits into: (a) **in-case** Coach.AI + notebook marks — built; (b) **post-submit provisional AI rubric** — PRD R3, not built; (c) **guide-confirmed outcome** — legacy store only.

**Suggestions for next case** require: reviewed self-assessment, completed-case set, and the same eligibility rule as `build_state()` (published/legacy only).

## 4. Case production

See **[PROCESS.md](./PROCESS.md)** §3 (intake cycle, record classes, library vs desk probes). This section is intentionally short so platform sequencing and case QA do not drift together again.

## 5. Recommended program shape (surrogate recommendation — not your decision)

Raters split on **global** sequencing (intake-first vs ops-first). Shared reconciliation:

> **“Intake runway + per-case ops gate”** — each cycle that ships a student route also closes the Neon loop for that `case_id` (assign, progress, events, submit, reflect). Do not port ten cases without assign/submit; do not build full `suggest_cases` before at least one case is end-to-end on Neon.

### Track A — Platform spine (enablers, 1–2 cycles)

1. **Neon as sole learner SoR** (D-043 direction): migrate `events` off localStorage authority; single submit path (drop prod dependence on `submissions/` fs except export).
2. **Read-only corpus module** in API: `cases_index`, `curriculum_tree`, `domains` from Math Builder path (same pattern as `casePage.js`).
3. **Assignment API:** create/list/update status; guide assign + auto-assign stub (manual case_id first).
4. **Self-assessment API:** mirror roster fields needed by `suggest_cases` (grade, `current_branch`, interests, `reviewed_by_guide`).

### Track B — Case intake (continues each cycle)

1. Named case rebuild (Coach four chapters or next library case).
2. Wire `/case/:id` routes (ATC, Coach already implemented — route only).
3. Extend catalog / home `interactiveHref` for each shipped case.

### Track C — Feedback & next step (after Track A + one shipped case)

**Detail:** [FEEDBACK_ASSESSMENT_SPEC.md](./FEEDBACK_ASSESSMENT_SPEC.md) (D-060–D-062).

1. Guide **exception list** (port `build_exceptions` logic from `admin_core`, backed by Neon). **Done c20.**
2. **Provisional feedback** — Cycle A: real guide-only AI rubric + structured confirm; Hero tiers T2–T4 after confirm/calibration.
3. **Hero next step:** `suggest_cases` on `/home` **done c16**; insights via derived `buildLearnerInsights` when Cycle C+ lands.
4. **Case feedback** telemetry to guide (R6 partial).

### Track D — Identity & pilot (gates real children)

1. R5 consent path or signed assignment links (PRD).
2. Academy discovery (S1) for cadence, cohort, guide workflow.

### Explicitly later

- Full class dashboard parity with static HTML (read-model can stay static long-term; mutations via API).
- R10 author surface in 2.0 (pipeline skills stay engine).
- Dual-write to legacy JSON store (**rejected** — D-043).

## 6. What we might have missed

| Area | Why it matters |
|------|----------------|
| **Roster / cohort** | Legacy `roster.json` vs Clerk users — need mapping or import |
| **Roles** | Guide vs Hero vs author; desk already auth-gated |
| **Notifications** | R14 digests (in-app first) |
| **Points / badges** | Event-driven; anti-gaming rules in PRD |
| **Skill grid persistence** | Warm-up results for Coach + `suggest_cases` |
| **Discussion threads** | Guide ↔ Hero on submission (`admin_core`) |
| **Cohort-specific numbers** | Rotating keys / per-learner seeds (R3) |
| **Desk on Vercel** | Drafts/reviews are filesystem — needs blob store or DB for hosted desk |
| **Content sync** | How 2.0 preview deploys see `MATH_BUILDER_CASES` on Vercel |

## 7. Suggested cycle order (next 6)

| Cycle | Focus | Done when |
|-------|--------|-----------|
| 1 | Platform gate: events → Neon; assign API; route ATC (+ Coach if chapters rebuilt) | **Done cycle 14** — see `shippedCases.js`, `AtcWork` submit, `/api/student/events` |
| 2 | Coach intake complete + four chapter rebuild | **Done cycle 15** — third shipped case; chapter UI was already at bar |
| 3 | Self-assessment + manual suggest (top 3 with breakdown JSON) | **Done cycle 16** — see `suggestCases.js`, Profile + Home UI |
| 4 | Exception queue (guide home v0) | **Done c20** — Neon `buildExceptions`, `/api/guide/exceptions`, `/guide` counts + actions |
| 5 | Next library case intake + ship | Third assignable React case |
| 6 | R5 minimal + pilot dry-run | One external Hero with consent |

## 8. Open principal decisions

See decision log **D-042** (sequencing) and **D-043** (SoR). This document is the review packet for D-042.