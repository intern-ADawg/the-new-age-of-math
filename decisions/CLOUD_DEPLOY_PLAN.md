# Cloud deploy plan — D-059 implementation

**As-of 2026-12-11.** Surrogate **D-060** (sequencing) + **D-061** (desk on serverless). Executes [DATA_RECORDS.md](./DATA_RECORDS.md) cloud § and principal direction: build locally → **GitHub** → **Vercel**, no desktop runtime.

**Non-goals:** Copy Math Builder library into Neon (D-015); milestone production deploy mid-cycle (agile contract — deploy at phase gate only); block Wave 5 case ships on Cloud-1 alone.

---

## Current gap summary

| Gap | Evidence | Risk if ignored |
|-----|----------|-----------------|
| Readmodel not in deploy bundle | `readmodelRoot()` → env or Mac sibling path (`corpus.js`); no `content/readmodel/` in repo | Vercel: empty curriculum/suggest (`corpusAvailable` false) |
| Mac `DEFAULT_CASES` | `casePage.js` L6 | Misleading 404 on desk legacy HTML reader in cloud |
| Desk API writes to fs | `deskStore.js`, `reviewStore.js` | Ephemeral / read-only fs on Vercel — **data loss** |
| Health omits corpus | `/api/health` only db/coach/clerk | Silent deploy misconfig |
| Vercel env undocumented | README local-focused | Preview deploy missing keys |
| Readmodel size | ~**960 KiB** top-level JSON (2026-12-11 du); 35 MiB incl. `_snapshots` (do not vendor snapshots) | Git-friendly if sync script copies core files only |

**Already cloud-ready:** Neon learner SoR (D-043, D-053), Clerk, OpenRouter, React shipped cases in git, `api/index.js` + `vercel.json`, submit mirror gated off Vercel.

---

## Three tracks (sequencing — D-060)

```mermaid
flowchart LR
  subgraph T1 [Track Cloud-1]
    R[Bundled readmodel]
    S[sync-readmodel script]
    H[Health corpus field]
    C[casePage Vercel guard]
  end
  subgraph T2 [Track Cloud-2]
    E[Vercel env checklist]
    U[Deploy UAT script]
    G[GitHub push workflow doc]
  end
  subgraph T3 [Track Cloud-3]
    D[Desk durable store]
    W[Block or migrate desk POST on Vercel]
  end
  T1 --> T2 --> T3
```

| Track | Cycles (agile) | Owner workstreams | Done when |
|-------|----------------|-------------------|-----------|
| **Cloud-1** | **26** | Backend: `corpus.js` bundled fallback, `scripts/sync-readmodel.mjs`, `content/readmodel/` + README, health + tests | `npm run sync:readmodel` + commit; `corpusAvailable()` true with **no** `MATH_BUILDER_READMODEL` on CI; tests green |
| **Cloud-2** | **27** | Ops doc, optional `scripts/verify-deploy-env.mjs`, one preview deploy UAT | Checklist in README; preview `/api/health` shows `db: ok`, `corpus: ok`; signed-in Hero bootstrap works |
| **Cloud-3** | **28+** | Desk: Neon JSONB tables **or** Vercel Blob (D-061); guard desk POST when fs disallowed | Hosted `/desk` save round-trip survives without git; or explicit 503 + “commit locally” until built |

**Parallel:** Wave 5 (codebreaker, cold-chain, navigation) continues on cycles 26–27 per `STATE.md` and D-058 caps — Cloud tracks are **enabler**, not gate for `shippedCases`.

---

## Track Cloud-1 — tasks

1. **`content/readmodel/`** — versioned snapshot (core JSON only):
   - `curriculum_tree.json`, `domains.json`, `cases_index.json`, `standards_spine.json`, `domain_coverage.json`
   - Optional later: `pipeline_status.json`, `gap_queue.json` for desk parity
   - **Exclude:** `_snapshots/`, large queues until needed
2. **`scripts/sync-readmodel.mjs`** — copy from `MATH_BUILDER_READMODEL` or Math Builder default path; print file count + bytes; non-destructive
3. **`readmodelRoot()` resolution order:** `MATH_BUILDER_READMODEL` → `content/readmodel` (if trio index files exist) → sibling of `MATH_BUILDER_CASES` / legacy Mac path (dev only)
4. **`caseLibraryRoot()`** — on `VERCEL`, no Mac default; require env or return path that yields null HTML (React cases unaffected)
5. **`GET /api/health`** — add `corpus: ok|missing`, `readmodel_source: env|bundled|legacy|missing`
6. **`package.json`** — `"sync:readmodel": "node scripts/sync-readmodel.mjs"`
7. **Tests** — bundled path resolution (like fixture test)
8. **Guide UI copy** — mention bundled snapshot on Vercel, not only `.env.local`

**Acceptance tests (machine):**
- `node --test tests/corpus-root.test.js` (new)
- `node --test tests/curriculum-map.test.js`
- With `unset MATH_BUILDER_READMODEL`, bundled tree loads after sync

---

## Track Cloud-2 — tasks

1. **README § Deploy to Vercel** — env vars table:
   - Required: `DATABASE_URL`, `CLERK_SECRET_KEY`, `VITE_CLERK_PUBLISHABLE_KEY`, `OPENROUTER_API_KEY`, `APP_URL` (production URL)
   - Optional: `GUIDE_EMAILS` / `GUIDE_USER_IDS`, `MATH_BUILDER_READMODEL` (overrides bundle), `CONSENT_OPTIONAL` (dev only)
   - Not needed for Heroes if readmodel bundled: Mac `MATH_BUILDER_CASES`
2. **`scripts/verify-deploy-env.mjs`** — read-only check; exit 1 if required missing (for CI/local pre-push)
3. **Deploy UAT checklist** (manual, counted):
   - [ ] `GET /api/health` → `db`, `corpus`, `clerk` ok
   - [ ] Sign in Hero → `/home` assignments load
   - [ ] Guide → curriculum map not “readmodel missing”
   - [ ] One case submit → Neon row (preview DB)
4. **GitHub** — push main; Vercel project linked; secrets in Vercel dashboard (not in git)

**Gate:** Phase/milestone deploy per project doctrine — not automatic every cycle.

---

## Track Cloud-3 — tasks (D-061)

**Surrogate pick (defer implement, decide shape):** **C now** — desk saves stay **git + local dev**; **A later** — Neon `desk_drafts` / `desk_reviews` JSONB (reuse `db.js`, one provider with learners).

| Step | Action |
|------|--------|
| 1 | On `VERCEL` && !`DESK_FS_OK`, `POST /api/desk/drafts` and reviews return **503** with clear message (integrity stopgap) |
| 2 | Schema migration: `desk_drafts (id, body jsonb, updated_at)`, `desk_reviews (id, body jsonb, …)` |
| 3 | Port `deskStore.js` / `reviewStore.js` to SQL behind flag `DESK_STORE=neon` |
| 4 | Tests: round-trip save without fs |

**Reject for now:** Vercel Blob-only desk (second vendor) unless Neon JSONB proves too small — revisit if draft payloads exceed comfortable JSONB size.

---

## Principal / operator actions (not code)

| When | Action |
|------|--------|
| Cloud-1 complete | Run `npm run sync:readmodel`, commit `content/readmodel/*.json`, push |
| Cloud-2 | Create/update Vercel env; connect GitHub repo |
| Cloud-2 UAT | One preview URL walk with Clerk test user |
| Ongoing | Re-run sync when Math Builder readmodel changes (document in `content/readmodel/README.md`) |

---

## Cycle map (agile-phase-leader)

| Cycle | Primary slice | Acceptance |
|-------|---------------|------------|
| **26** | Cloud-1 build + Wave 5 continue | Tests above + STATE update |
| **27** | Cloud-2 docs + verify script + preview UAT counts | UAT checklist ticks |
| **28** | Cloud-3 desk guard + Neon store (if scheduled) | Desk POST test on preview |

---

## Reverse

Remove `content/readmodel`, sync script, corpus fallback, health fields, desk Neon tables; restore fs-only desk. See DATA_RECORDS § Reverse.