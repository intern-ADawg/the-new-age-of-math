# Data records — where each class is stored

**As-of 2026-12-11.** Implements **D-053**, **D-059**, **D-063** and **MB2-08** / **MB2-13**. Execution plan: [CLOUD_DEPLOY_PLAN.md](./CLOUD_DEPLOY_PLAN.md). Companion to [CASE_LIFECYCLE.md](./CASE_LIFECYCLE.md) (desk/library) and [PLATFORM_PLAN.md](./PLATFORM_PLAN.md) §1–2 (platform layers).

Principle: **one write store per record class.** Do not dual-write learner state to JSON files or treat browser cache as authoritative when Clerk + Neon are active.

---

## Learner domain (Neon PostgreSQL — system of record)

| Record | Table / column | APIs |
|--------|----------------|------|
| Hero profile | `learners` | `POST /api/student/bootstrap`, `GET /api/student/state` |
| Self-assessment | `learners.self_assessment` | `GET/POST /api/student/self-assessment` |
| Consent (R5) | `learners.consent` | `GET/POST /api/student/consent` |
| Assignments | `assignments` | bootstrap, `POST /api/student/assign`, guide assign/confirm |
| Per-case progress | `case_progress` | `POST /api/student/progress` |
| Submissions | `submissions` | `POST /api/submit` |
| Activity / history | `events` | `POST /api/events`, `GET /api/student/events` |
| Guide outcome + provisional feedback | `assignments.outcome`, `provisional_feedback`, `guide_note` | `POST /api/guide/grade`, `POST /api/guide/confirm` |

**Auth:** Clerk `clerk_user_id` is the primary key for learners. Neon holds no passwords.

---

## Corpus & curriculum (read-only imports)

| Record | Source | Env / path |
|--------|--------|------------|
| Case folders, `case.json`, published HTML | Math Builder repo | `MATH_BUILDER_CASES` |
| `curriculum_tree`, `domains`, `cases_index`, suggest inputs | Read-model JSON | `MATH_BUILDER_READMODEL` |
| Shipped interactive UI (React) | This repo | `src/data/*`, `src/pages/case/*` |

**Writes:** none from 2.0 into the library (MB2-01, D-015). Taxonomy is not copied into Neon.

---

## Desk & QA (this repo filesystem)

| Record | Path | APIs |
|--------|------|------|
| Desk drafts | `desk-drafts/*.json` | `/api/desk/drafts` |
| Desk reviews / human sign-off | `desk-reviews/` | `/api/desk/reviews` |
| Library proof read-model | `src/desk/libraryProofs.ts` | read-only in app |

---

## Browser cache (offline / UX only)

When signed in, **Neon wins** after bootstrap hydrate (MB2-13).

| Key / module | Purpose | Authoritative when signed in? |
|--------------|---------|--------------------------------|
| `mb_events` (`events.ts`) | Event log UI, offline queue | No — server list + retry unsynced |
| `mb-journey:<caseId>` (`journey.ts`) | Journey step flags | No — overwritten from `assignments.progress` on hydrate |
| `mb_progress` (`storage.ts`) | Catalog status chips | Partial — submit also updates Neon via API |
| `mb_learner`, profile keys | Legacy anonymous hero name | No — Clerk + `learners` row |
| `driving-age_pick` etc. | Legacy driving-age keys | Deprecated — prefer `syncProgress` |

---

## Ephemeral & third-party

| Record | Store | Notes |
|--------|-------|-------|
| Coach.AI replies | Not persisted | OpenRouter per request; optional `coach_message` / `coach_opened` in `events` only |
| Clerk session | Clerk | Identity only |

---

## Optional export (not SoR)

| Record | Path | When |
|--------|------|------|
| Submit mirror JSON | `submissions/<case>/<id>/submission.json` | `SUBMISSION_EXPORT=1` or non-serverless local API only |

Production (Vercel): **Neon row is source of truth**; filesystem mirror is skipped.

---

## Cloud deployment (D-059, GitHub + Vercel)

**Target:** No runtime dependency on a principal desktop. Build and author locally; **push git**; Vercel runs API + static app.

| Class | Production (cloud) | Local dev |
|-------|-------------------|-----------|
| Learner state | **Neon** (required `DATABASE_URL` on Vercel) | Same |
| Auth | **Clerk** keys on Vercel | Same |
| Coach | **OpenRouter** key on Vercel | Same |
| Shipped case UI | **This repo** (`src/data`, routes) — in deploy bundle | Same |
| Readmodel / suggest / curriculum map | **Bundled snapshot** in git (e.g. `content/readmodel/` or submodule) **or** object-store URL — not a Mac-only path | `MATH_BUILDER_READMODEL` → Math Builder checkout |
| Legacy published HTML | Optional: env `MATH_BUILDER_CASES` on a worker with disk, **or** rely on React ports only | `MATH_BUILDER_CASES` or default path |
| Desk drafts & reviews | **Git** today (commits push desk JSON); hosted **save API** needs **Blob or Neon** — serverless fs is not durable (see R1a red_flag D-059) | Repo `desk-drafts/`, `desk-reviews/` |
| Browser cache | Unchanged (client device) | Same |

**Vercel checklist:** `DATABASE_URL`, Clerk, `OPENROUTER_API_KEY`, readmodel path **inside clone** or copied snapshot; do not assume `DEFAULT_CASES` on the build image.

**Does not change D-053:** We still do **not** copy the Math Builder library into Neon as the authoring SoR (D-015, MB2-01). Cloud means **where files live and deploy**, not merging record classes.

---

## Reconcile checklist (developers)

1. New learner-visible state → Neon table or `events`, not a new JSON file in the repo.
2. New desk or library artifact → filesystem or corpus path per table above, never dual-write to Neon assignments.
3. Client writes local first only as **cache**; hydrate from server on sign-in.
4. Coach content → events if analytics needed; do not add a coach table without a new architecture decision.

---

## Reverse

Delete this file; remove MB2-13; revert `hydrateProgressFromServer` and `events.ts` hydrate changes from the D-053 commit.