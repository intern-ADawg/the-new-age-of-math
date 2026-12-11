# Codebreaker — Phase 2 port brief (read-only prep)

**As-of:** 2026-12-10  
**Backlog:** `decisions/CASE_PORT_BACKLOG.md` Phase 2 — first Hero ship for **Number Theory Essentials**  
**Constraint:** D-015 — no writes to the Math Builder case library (`case.json`, `published/`, readmodel). Rebuild only inside Math Builder 2.0.

## Case identity

| Field | Value |
|-------|--------|
| **ID** | `codebreaker` |
| **Title** | Codebreaker |
| **Status** | `published` (corpus) |
| **Tier / band** | T3 · MS-stretch / HS-entry |
| **Studio** | Heroes Academy |
| **Protagonist** | James Charmichael, Agent 008 (British Secret Service) |
| **Options** | **A** — Alphanumeric Cipher (letter-value × secret multiplier) · **B** — Circle Shift Cipher (every-third-letter transposition) |
| **Primary metric** | Zero-error transcription probability for two Appendix C messages at 0.15% per-character error (Convention 4); margin **11.1%** favoring B (`cases_index.json`) |
| **Published** | 2026-08-18 (`cases_index`); manifest built 2026-09-03 |
| **QA verdict** | `PASS` · `qa.state` TIER2_PASS (`case.json`) |
| **domains_touched** | Advanced Operations, Basic Operations, Discrete Mathematics, Number Sense, Statistics And Probability |

## Corpus location

| Source | Path |
|--------|------|
| Case folder | `/Users/manan/Documents/Claude/Projects/Math Builder/cases/codebreaker/` |
| Index row | `readmodel/cases_index.json` → `id: "codebreaker"` |
| Default 2.0 reader | `server/casePage.js` → `MATH_BUILDER_CASES` or `DEFAULT_CASES` above |

## Interactive HTML

| Question | Answer |
|----------|--------|
| **Interactive HTML exists?** | **Yes** — `published/Codebreaker - Interactive.html` (~82 KB; `MANIFEST.json` lists student artifacts) |
| **Served by 2.0 today?** | **Port scaffold** — `/case/codebreaker` + `CodebreakerWork` (D-050 c21); **not** assignable (`PORT_IN_PROGRESS`, not `shippedCases`) |
| **Desk library proof?** | **Yes (read-only)** — `libraryProofs` row added cycle 22; student rebuild still in progress |

### Published tab nav (legacy template)

Order from `<nav class="tabs">`:

1. Overview  
2. Background  
3. The Dilemma  
4. Challenges  
5. Appendices  
6. Working Notebook  
7. Twist  

**Submit** appears as a **toolbar** action (`exportSubmissionPacket()`), not as the seventh tab. Story content spans Overview + Background; warm-up / Khan links live under Appendices (Appendix G pattern per corpus).

Compared to the **Driving Age seven-step player** (`src/desk/formatCheck.ts`): **gap** — missing Story, Warm-up, Dilemma, Data, Notebook, Submit as labeled steps; extras Overview, Background, Challenges, Appendices; Twist and notebook present under different names.

## Library pipeline gaps (read-only records)

Do not blend counts (MB2-02).

| Record | As-of | Checks | Gaps | Notes |
|--------|-------|--------|------|-------|
| **pipeline_status.json** | 2026-11-24 | 33 run / 30 pass | **3** | `tier1.verdict` TIER1_PASS · `stage` promotion · `run_report_filed: false` · next_action: Tier 3 human dry-run + RUN_REPORT for VERIFIED |
| **case.json qa** | 2026-08-18 (notes through 2026-09-04) | tier2 P1–P7 all **PASS** | **gaps_open: 1** | Waived in manifest: T1-10 legacy `new_coverage[]`, T1-15 orphan 45.0 in facilitator doc |

Named corpus risks already filed in `case.json` qa notes (port intake should re-read, not re-litigate library):

- **P1 / D8 trap:** solvers overweight keyspace (D1/D3) vs London’s stated graded metric (D7 transcription probability) — fixed in student-facing Background; still a coaching/dilemma-context teaching burden in 2.0.  
- **Content edge:** Circle Shift “step by 3” may not reach all letters when message length shares a factor with 3 (Msg2 / gcd) — flagged for awareness, not fixed in library.  
- **Legacy conversion:** appendix worked-example mismatch on one Alphanumeric demo; FACILITATOR-only material was leaked via unclosed HTML comment (removed in `case.md`; library rebuilt).  
- **P7 / vocabulary:** cold-read required glosses (e.g. dead drops, dark web, monoalphabetic substitution); STORY_GLOSSARY + sample chart SVGs added in published HTML.

## Hero / curriculum context (`hero_gap`)

From `server/curriculumMap.js` + `domain_coverage.json` (readmodel):

| Branch | `number-theory` — Number Theory Essentials |
|--------|---------------------------------------------|
| **case_starved** | true (< 10 corpus cases in branch domains) |
| **domain_starved** | true (4 feeding domains; rule expects ≥6) |
| **Corpus cases in branch** | Codebreaker, Family Trip, Foreign Travel, Travel Planner |
| **hero_shipped_count** | **0** |
| **hero_gap_count** | **4** (all four published, none in `shippedCases`) |
| **Phase 2 pick** | **Codebreaker** first ship for this branch (`CASE_PORT_BACKLOG.md`) |

Shipping Codebreaker alone closes **one** of four branch hero gaps; branch remains **case_starved** until corpus/authoring grows.

## Math Builder 2.0 app state (this repo)

| Item | Status |
|------|--------|
| `shippedCases` / assignable | **Absent** |
| `PORT_IN_PROGRESS` | **`codebreaker`** (route only; D-050) |
| Student React work page | **Scaffold** (`CodebreakerWork.tsx`; seven-step rebuild in progress) |
| `dilemmaContextBundles.ts` | **Filed (c22)** — grades pass on desk; Dilemma tab wired in shell |
| Photo film bar (`caseStoryFilm.ts`) | **Not listed** — default intake: story/twist still “card” until photo film ported |
| Presentation bar (D-038) | Applies to **next** full intake rebuild (pictures, tables, term hovers, source links) |
| Narration mp3s (`overview-N.mp3`) | **None** in this app for `codebreaker` |

## Intake risks (before naming a build cycle)

1. **Format mismatch is systemic** — 187+ library interactives use Overview-style tabs (D-033); port means **new** seven-step UI, not patching published HTML.  
2. **Dilemma context + importance (D-048)** — stake (Berlin cell, Klaus safety, London’s written criterion) must be machine-graded via new bundle; Acton template, not library copy-paste.  
3. **D8 reasoning trap** — UI/coach must not leak Option B; warm-up must practice permutation/probability/keyspace without answering D8.  
4. **Dual cipher tracks** — D1–D8 span factorials, scientific notation, histograms, pie charts, bar graphs, pigeonhole; data chapter must preserve appendix conventions (e.g. multiplier 2 disclosure).  
5. **Photo film scope** — espionage settings (Rieterpark, Zürich/Berlin cues) need beat map + twist film id; Wikimedia/illustration rights check for spy-fiction aesthetics.  
6. **Tier 3 verification** — library still wants RUN_REPORT; 2.0 desk P7 may need a **desk** re-run on rebuilt surfaces even though library records P7 PASS (MB2-03/04 if bar moved).  
7. **Ops gate** — route, `cases.ts`, Neon submit, then `shippedCases` (D-042); do **not** list until intake + ops pass.  
8. **No `libraryProofs` row yet** — first desk cycle should add read-only snapshot like other library cases, still without library writes.

## Seven-step gap list (Driving Age player)

Legend: **Library HTML** = published interactive tabs; **2.0 app** = student route in this repo. A step is **gap** until the rebuild matches `DRIVING_AGE_STEPS` in `formatCheck.ts`.

| Step | Library HTML | 2.0 app | Port note |
|------|--------------|---------|-----------|
| **Story** | gap (Overview + Background, not “Story”) | gap | Merge hook + constraints into story beat + narration/film plan |
| **Warm-up** | gap (no Warm-up tab; skills in Appendices) | gap | Port Appendix G / primary_skill warm-ups into player |
| **Dilemma** | gap (tab “The Dilemma”; not dilemma cards) | gap | A/B cards + `dilemmaContext` bundle; London criterion in context, not answer |
| **Data** | gap (Challenges + Appendices; not “Data”) | gap | D1–D8 tables/charts (bar, pie, histogram); presentation bar |
| **Notebook** | partial (“Working Notebook” tab) | gap | Stepped notebook aligned to deliverables |
| **Twist** | present (tab) | gap | Monoalphabetic / frequency-analysis twist; separate twist film |
| **Submit** | gap (toolbar only, not a step) | gap | Neon submit + progress sync like ATC/Acton |

**Intake checklist (`intakeChecklist.ts`):** expect **gap** on format, narration, animation, presentation (if graded), film, chapters, and UAT until a full cycle completes; **not-recorded** on presentation only if mis-invoked — Codebreaker is a **new** port and should be graded under D-038.

## Recommended first actions (documentation only; no library writes)

1. Add read-only `libraryProofs` entry (pipeline 3 / `case.json` gaps_open 1, probes P1–P7 from `case.json`).  
2. Draft `dilemmaContextBundles` row from `case.md` Background + options (no facilitator leak).  
3. Story beat map from Overview/Background → `overview-N.mp3` + photo film shot list.  
4. Scaffold `CodebreakerWork.tsx` (or equivalent) from Driving Age / Acton patterns — **after** principal names the cycle (D-037 one case per cycle).  
5. On ship: update `CASE_PORT_BACKLOG.md` + `shippedCases` only after desk intake + ops gate pass.

## Files touched by this brief

- **Created:** `decisions/CODEBREAKER_PORT_BRIEF.md`  
- **Not modified:** library case folder, readmodel, `shippedCases`, React routes, `libraryProofs.ts`