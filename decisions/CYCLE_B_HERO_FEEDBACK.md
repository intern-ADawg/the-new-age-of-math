# Cycle B — Hero notebook workflow + T2 submit feedback

**Date:** 2026-12-19  
**Spec:** [`FEEDBACK_ASSESSMENT_SPEC.md`](./FEEDBACK_ASSESSMENT_SPEC.md) §3 T2, §4.2, §7 Cycle B  
**Decisions:** D-065 (primary build), **D-075** (this slice)

## Problem

Heroes saw per-step notebook ✓/try-again locally, but Neon only stored chapter booleans — no draft restore, no visible save, no nudge on what to fix next. Submit tab stopped at a receipt string; confirmed `outcome` + `guide_note` (T2) lived on Profile pathway only, not in-case.

## Architecture

```text
Notebook tab
  fields/marks → useNotebookDraft → POST /api/student/progress { payload.notebook_draft }
  checks summary → NotebookWorkflowBar (autosave + nudge, T0 formative)

Submit tab
  useCaseFeedback → GET /api/student/case/:caseId/feedback
  CaseSubmitPanel:
    pre-submit — pick + check summary + submit
    post-submit — waiting copy (no provisional_feedback leak)
    post-confirm — "Your guide said" + K1–K6 from publicOutcome

Server
  patchProgress deep-merges payload JSONB
  getHeroCaseFeedback — assignment + progress + latest submission; hero-safe outcome only
```

**No new SoR tables.** Reuses `case_progress.payload`, `assignments.outcome`, `assignments.guide_note`, existing `shapeLearnerPathway` / `publicOutcome` rules.

## UI labels (spec §4.6)

| Copy | Meaning |
|------|---------|
| Your guide said | T2 `guide_note` + criteria |
| With your guide | `submitted` before confirm |
| Draft rubric… guide-only | T1 never rendered for Hero |

## Acceptance

- [x] API + tests for hero-safe outcome and payload merge  
- [x] Shared `CaseSubmitPanel` on all `*Work.tsx` submit tabs  
- [x] Notebook autosave + workflow bar on all 18 Hero `*Work.tsx` notebooks (driving-age uses ok/bad checks; others fields+marks)  
- [x] Browser UAT on local (`travel-planner` notebook bar, `wildfire` + `payroll-2-0` submit, `payroll-2-0` notebook)  
- [x] Deploy bundle on https://the-new-age-of-math-smoky.vercel.app (`db: ok`)  
- [ ] T2 confirm round-trip UAT (guide confirm → Hero sees criteria) — not walked this cycle  
- [ ] Principal sign-off not required for this track (assessment UI only)