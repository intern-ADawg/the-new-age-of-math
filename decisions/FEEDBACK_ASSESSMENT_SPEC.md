# Feedback, assessment & learner profile

**Final specification v1.0 · 2026-12-11**

Decisions **D-060**, **D-061**, **D-062**. Companions: [PLATFORM_PLAN.md](./PLATFORM_PLAN.md) Track C · [DATA_RECORDS.md](./DATA_RECORDS.md) · [PRD.html](../PRD.html) (R3, R5, R6, R8) · [RUBRIC.md](../RUBRIC.md) (PROPOSED).

---

## Executive summary

Math Builder 2.0 needs one coherent story for **feedback** (mostly formative, while the Hero works) and **assessment** (summative, tied to submission and guide confirm), plus a **profile** that grows from official outcomes—not from rank or uncalibrated AI.

| Pillar | Decision |
|--------|----------|
| **Journey unit** | PRD stops **5–9** ship together behind **unlock tiers T0–T5**. |
| **Trust** | Heroes do not see summative AI grades until **guide confirm** (T2); optional student-visible AI only after **R3 calibration** + feature flag. |
| **Summative chain** | **Math Builder rubric** → **platform grader (draft)** → **guide confirm (official)** → **Hero view**. |
| **Profile insights** | **Derived** from Neon + readmodel (**no** `learner_insights` SoR column in v1). |
| **Build order** | **Cycle A:** guide provisional rubric + structured confirm; then Hero T2→T4; calibration before broad AI exposure. |

**Built today:** assign, progress, events, submit, self-assessment, suggest, guide exceptions, thin confirm stub. **Not built:** real grader, rich `outcome`, Hero feedback view, strengths/careers cards, calibration harness.

---

## 1. Problem

**Heroes** should: work a case → submit real work → hear how they did in **rubric language** → reflect → see **growth without a public rank** → get a sensible **next case**.

**Guides** should: grade routine submissions in **seconds**, own the **official** result, and see **who is stuck**, **on which skills**, with **strengths** and **focus areas** across cases—not a spreadsheet.

**Out of scope:** Taxonomy authoring in Neon · dual-write to legacy `admin_core` · desk/intake chapter grades (author QA, not learner assessment) · student-visible AI before calibration.

---

## 2. End-to-end journey

```mermaid
flowchart TB
  subgraph t0 [T0 While building — formative]
    WU[Warm-up / checks]
    COACH[Coach.AI]
    NB[Notebook / pitch draft]
  end
  subgraph submit [Submit]
    SUB[POST /api/submit]
  end
  subgraph t1 [T1 Guide workspace — summative draft]
    GR[Grader LLM + MB rubric]
    PROV[provisional_feedback]
  end
  subgraph guide [Guide]
    REV[Review + edit]
    CONF[Confirm]
  end
  subgraph t2 [T2 Hero — official]
    OUT[outcome + guide_note]
    VIEW[Confirmed feedback UI]
  end
  subgraph later [T3–T5 Profile & journey]
    INS[buildLearnerInsights]
    PROF[Profile narrative / careers]
    SUG[suggest next case]
  end

  WU --> NB
  COACH --> NB
  NB --> SUB
  SUB --> GR --> PROV --> REV --> CONF --> OUT --> VIEW
  OUT --> INS --> PROF
  OUT --> SUG
```

Assignment status (legacy enum, do not fork): `assigned` → `in_progress` → `submitted` → `reviewed` → `complete` (or `revise`).

---

## 3. Unlock tiers (visibility)

| Tier | Audience | Content | Status |
|------|----------|---------|--------|
| **T0** | Hero | Coach, warm-up, notebook nudges | Built |
| **T1** | Guide only | Provisional K1–K6 + evidence quotes + stuck/events context | Stub only |
| **T2** | Hero | Confirmed rubric + `guide_note` from **`outcome`** | Built (Cycle B — `CaseSubmitPanel` + `/api/student/case/:caseId/feedback`) |
| **T3** | Hero | R5 narrative: fields explored, cases + choice, growth, “still wondering” | Not built |
| **T4** | Hero | Careers/focus hints (readmodel labels); unlock **≥ 2** reviewed cases + reviewed self-assessment (D-045) | Not built |
| **T5** | Hero | Top `suggest_cases` on `/home`; guide may override assign | Built (gated on corpus + SA) |

**Hard lines:** Neon sole learner SoR (D-043) · corpus read-only (MB2-01) · RUBRIC PROPOSED in UI until Academy pilot · no fabricated strengths or careers.

---

## 4. Feedback layout — who says what, when

### 4.1 Actors

| Actor | Role |
|--------|------|
| **Math Builder (corpus)** | Case content, warm-up keys, Coach rules (`src/data/*Coach.ts`), skills/domains in `cases_index`, rubric K1–K6 language. **Read-only** at runtime. |
| **Platform (this app)** | Player, Neon writes, OpenRouter (Coach + grader), insight aggregation. |
| **Coach.AI** | MB-authored rules + LLM; in-case voice only. |
| **Guide** | Official grade, note, revise, assign, review self-assessment. |
| **Desk** | Author QA — **not** Hero assessment. |

### 4.2 Master matrix

| When | Source | Hybrid | Hero | Guide | Persist |
|------|--------|--------|------|-------|---------|
| Building — checks | Math Builder | — | Immediate hint/right-wrong | Stuck via events | Client + optional `events` |
| Building — Coach | MB rules + Coach.AI | MB → LLM wording | Live thread | Event metadata | Coach text **not** SoR |
| Building — pitch draft | Coach.AI (rubric-flavored) | MB anchors | In-case only; not final | — | `case_progress` / notebook until submit |
| Submit | Hero + MB shape checks | — | Receipt | Submission list | `submissions`, status `submitted` |
| After submit — draft grade | MB rubric + grader LLM | **MB → AI** | T1 hidden | Full draft | `provisional_feedback` |
| After submit — official | Guide | **MB+AI → guide** | T2 | T2 | `outcome`, `guide_note` |
| After submit — reflect | Hero | — | Own words | Queue / insights | `events` |
| Across cases | Platform + MB labels | Confirm unlocks pattern | T3/T4 | Aggregates | Derived API |
| Next case | MB `suggest_cases` + SA | Guide reviewed interests | T5 | Breakdown | `assignments` |

**Formative** = safe to fail and revise; never writes `outcome` / `provisional_feedback`.  
**Summative** = rubric judgment; draft at T1, official at T2.

### 4.3 Summative hybrid chain

```
Corpus (rubric + case) + submission  →  grader LLM  →  provisional_feedback
                                                          ↓
                                              guide edit / confirm
                                                          ↓
                                              outcome + guide_note  →  Hero (T2)
```

If guide and AI disagree, **`outcome` wins**. Provisional is audit trail for the guide, not the Hero’s final record.

### 4.4 Real-time channels (formative)

| Channel | Driver | Summative? |
|---------|--------|------------|
| Warm-up / skill check | `warmup.ts`, case data | No |
| Step / notebook gates | Case + client | No |
| Coach.AI | `*Coach.ts` + OpenRouter | No |
| “Confusing” / reflect | Hero | No |

### 4.5 Corpus signals that are not grades

- Career/field copy from `domains.json` (T4).  
- Next-case ranking (`suggest_cases`).  
- Guide curriculum map (coverage).

UI: **“From your journey / the case library”** — not **“your grade.”**

### 4.6 UI labels

| Label | Use |
|-------|-----|
| Coach | In-case dialogue |
| Check / Warm-up | Keyed MB responses |
| Draft — your guide will confirm | AI rubric before confirm |
| Your guide said | `guide_note` + confirmed criteria |
| From cases you’ve finished | T4 fields/careers |
| Suggested for you | T5 suggest |

---

## 5. Architecture

### 5.1 Layers

```text
┌─────────────────────────────────────────────────────────────┐
│  Presentation — Case player, /guide, /profile, /home        │
├─────────────────────────────────────────────────────────────┤
│  Application — confirm, grade job, learnerInsights, suggest │
├─────────────────────────────────────────────────────────────┤
│  Learner SoR (Neon) — submissions, assignments, events, SA  │
├─────────────────────────────────────────────────────────────┤
│  Readmodel (import) — cases_index, domains, curriculum_tree │
├─────────────────────────────────────────────────────────────┤
│  Ephemeral — Coach replies (optional event crumbs only)     │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Neon fields (assessment)

| Table / column | Purpose |
|----------------|---------|
| `submissions` | Grading artifact; revisions = multiple rows |
| `assignments.status` | State machine |
| `assignments.provisional_feedback` | T1 draft rubric JSON |
| `assignments.outcome` | T2 official rubric + metadata |
| `assignments.guide_note` | Human feedback |
| `assignments.reviewed_at` | Confirm timestamp |
| `events` | R6 telemetry, reflect, coach_opened, guide_confirm |
| `learners.self_assessment` | Interests, branch, `reviewed_by_guide` |

No `learner_insights` column in v1 (D-061).

### 5.3 APIs

| Method | Route | Role |
|--------|-------|------|
| Existing | `POST /api/submit` | Artifact + `submitted` |
| Existing | `POST /api/guide/confirm` | Outcome + provisional + note |
| New | `POST /api/guide/grade` or hook on submit | Run grader → `provisional_feedback` |
| New | `GET /api/student/insights` | Hero T3/T4 (tier-gated) |
| New | `GET /api/guide/insights/:learnerId` | Includes T1 context |
| Existing | `GET /api/student/suggest` | T5 |

### 5.4 `buildLearnerInsights(userId)`

- **Strengths:** Recurring proficient/exemplary **K** levels in **confirmed** `outcome`s.  
- **Focus areas:** Recurring `not_yet` / gaps.  
- **Fields / careers:** Union of `domains_touched` on completed cases ∩ `domains.json`.  
- **Empty arrays** when insufficient data — never invent careers or praise.

### 5.5 Grading & calibration

1. Trigger on submit (async) or guide **Generate draft**.  
2. Prompt = MB rubric anchors + case id + `submissions.work`.  
3. Validate JSON → `provisional_feedback`.  
4. `STUDENT_VISIBLE_AI_RUBRIC` default **false**; gold-set harness before Academy flip (PRD: ≥90% within one level on ≥30 submissions per criterion — principal to confirm).

---

## 6. JSON shapes (v1 contract)

### 6.1 `provisional_feedback` (T1, guide-only)

```json
{
  "version": 1,
  "guide_only": true,
  "graded_at": "2026-12-11T20:00:00.000Z",
  "model": "openrouter:…",
  "criteria": {
    "K1": { "level": "proficient", "evidence": "…", "descriptor": "…" },
    "K2": { "level": "not_yet", "evidence": "…", "descriptor": "…" },
    "K3": { "level": "proficient", "evidence": "…", "descriptor": "…" },
    "K4": { "level": "proficient", "evidence": "…", "descriptor": "…" },
    "K5": { "level": "not_yet", "evidence": "…", "descriptor": "…" },
    "K6": { "level": "proficient", "evidence": "…", "descriptor": "…" }
  },
  "submission_id": 42
}
```

`level` enum: `not_yet` | `proficient` | `exemplary` (align RUBRIC.md).

### 6.2 `outcome` (T2, official)

```json
{
  "version": 1,
  "submission_id": 42,
  "pick": "option-b",
  "criteria": {
    "K1": { "level": "proficient", "evidence": "…" }
  },
  "skills": ["percent", "expected-value"],
  "domains_touched": ["sports-analytics"],
  "pinned_pitch": false,
  "source": {
    "provisional_used": true,
    "guide_edited": true
  }
}
```

Hero UI reads **`outcome`** + **`guide_note`**, not `provisional_feedback`, unless policy + flag allow labeled AI after calibration.

---

## 7. Build plan (Track C)

| Cycle | Deliverable | Hero |
|-------|-------------|------|
| **A** | Grader + guide review UI + structured confirm + tests + DATA_RECORDS | — |
| **B** | T2 confirmed feedback view | Yes — in-case Submit tab + Profile pathway |
| **C** | `buildLearnerInsights` + guide aggregates | — |
| **D** | T3 profile narrative | Yes |
| **E** | Calibration + T4 careers/focus | Yes |
| **F** | R6 heatmap, skill grid, threads | Guide-first |

**Parallel:** Wave 5 case ships · R5 consent before external children · bundled readmodel on Vercel (D-059).

### Cycle A acceptance

- [x] Schema in DATA_RECORDS.md  
- [x] `gradeSubmissionProvisional` + `POST /api/guide/grade` (heuristic or OpenRouter)  
- [x] Guide inbox **Generate draft** + K1–K6 summary (`GuideHome.tsx`)  
- [x] Confirm writes K1–K6 `outcome` when provisional v1 present  
- [x] No Hero route exposes raw provisional (guide API only)  

---

## 8. Principal knobs (defaults ship Cycle A)

| Knob | Default |
|------|---------|
| T4 unlock | ≥ **2** reviewed cases + reviewed self-assessment |
| Student-visible AI rubric | **Off** until calibration + flag |
| Calibration bar | PRD proposal (90% / 30 per K) — confirm for Academy |
| Rubric prompts | Generic first; per-case family prompts follow |

---

## 9. Reverse

Drop grader job and insights APIs; revert guide UI to stub confirm; hide Profile assessment sections. Nullable `outcome` / `provisional_feedback` columns may remain.

---

## 10. Document history

| Version | Date | Notes |
|---------|------|--------|
| v1.0 | 2026-12-11 | Final consolidation: D-060–062, feedback layout §4, JSON contract §6 |