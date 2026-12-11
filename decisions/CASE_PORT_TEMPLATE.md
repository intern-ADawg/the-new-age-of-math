# `<case-id>` — Phase 2 port brief (template)

**As-of:** YYYY-MM-DD  
**Backlog:** [`CASE_PORT_BACKLOG.md`](./CASE_PORT_BACKLOG.md) Phase 2+  
**Constraint:** D-015 — no writes to the Math Builder case library. Rebuild only inside Math Builder 2.0.  
**Waves:** [`PROGRESS_WAVES.md`](./PROGRESS_WAVES.md) (clone sections below for each new `case-id`).

## Case identity

| Field | Value |
|-------|--------|
| **ID** | `<case-id>` |
| **Title** | |
| **Status** | `published` (corpus) |
| **Tier / band** | |
| **Studio** | |
| **Protagonist** | |
| **Options** | **A** — · **B** — |
| **Primary metric** | |
| **Published** | |
| **QA verdict** | |

## Corpus location

| Source | Path |
|--------|------|
| Case folder | `$MATH_BUILDER_CASES/<case-id>/` |
| Index row | `readmodel/cases_index.json` → `id: "<case-id>"` |
| Sensitivity model | `cases/<case-id>/sensitivity_model.py` (read-only) |

## Progress waves (copy per case)

### Wave 0 — Route scaffold

- [ ] `PORT_IN_PROGRESS` + `/case/<case-id>` route (`<Case>Work` placeholder)
- [ ] [`<CASE>_PORT_BRIEF.md`](./<CASE>_PORT_BRIEF.md) or this template filled
- [ ] Confirm **not** in `shippedCases` / not assignable (MB2-12)

### Wave 1 — Intake foundations

- [ ] Read-only `libraryProofs` row
- [ ] `hasDrivingAgeFormat` includes `<case-id>`
- [ ] Draft `src/data/<case>Dilemma.ts` + `dilemmaContextBundles` (MB2-11)
- [ ] Coach steps file + seven-tab shell + desk preview (`LibraryCase`)
- [ ] Tests: not shipped; dilemma bundle **pass** when filed

### Wave 2 — Chapter scaffold

- [ ] `<case>Chapters.ts` — honest surface flags
- [ ] `FormatAndChapters` + intake chapter rows

### Wave 3 — Data + notebook

- [ ] Port `sensitivity_model.py` → `src/cases/<case-id>/model.ts`
- [ ] `<Case>Data.tsx` — tables + D-038 presentation bar start
- [ ] `<Case>Notebook.tsx` — stepped deliverables + checks (no answer leak)

### Wave 4 — Narration, film, UAT

- [ ] Story beat map + mp3s + photo film + twist film
- [ ] **Stills:** follow `case-story-film` § *Sourcing stills* (D-057): beat brief → Commons → license → `public/images/<case-id>/` → `*Film.ts` + `*Figures.tsx`; generated when anonymous interior; **no cross-case JPG reuse** (`beatPhotoFilmReuseGaps` + MD5 spot-check)
- [ ] **`git add` / commit** `public/audio/<case-id>/` and `public/images/<case-id>/` (untracked mp3s make dev/prod serve HTML for `/audio/…` → silent Story tab)
- [ ] Warm-up drills; browser UAT filed

### Wave 5 — Ship

- [ ] Machine intake green + principal desk sign-off
- [ ] `shippedCases` + backlog ✅; remove from `PORT_IN_PROGRESS`

## Seven-step gap list

| Step | Library HTML | 2.0 app | Port note |
|------|--------------|---------|-----------|
| Story | | gap | |
| Warm-up | | gap | |
| Dilemma | | | |
| Data | | gap | |
| Notebook | | gap | |
| Twist | | gap | |
| Submit | | gap | |

_Update wave checkboxes in [`PROGRESS_WAVES.md`](./PROGRESS_WAVES.md) when a cycle completes work._

**Concurrency (D-058):** count this case’s wave band against caps in [`PROCESS.md`](./PROCESS.md) §7 before adding another `PORT_IN_PROGRESS`.