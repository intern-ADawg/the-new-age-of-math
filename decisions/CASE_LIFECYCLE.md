# Case lifecycle — conversation → UAT → ship

**As-of 2026-12-10.** Companion to [PROCESS.md](./PROCESS.md) §3 and [PROGRESS_WAVES.md](./PROGRESS_WAVES.md). **Not** a Math Builder MCS ledger clone (see D-046, D-051).

This maps **where each check lives** so library Tier 1/Tier 2, desk intake, chapter rows, human marks, and ops gate are not confused.

---

## Record classes (quick)

| Class | Where it lives | 2.0 may write? |
|-------|----------------|----------------|
| **Library Tier 1 / Tier 2** | Corpus `case.json`, pipeline status | **No** — `libraryProofs.ts` read-only (MB2-01) |
| **Desk probe adjudication** | `desk-reviews/`, overlay records | **Yes** — does not patch library (MB2-04) |
| **Desk intake machine rows** | `intakeChecklist.ts` on `/desk/library/…` | **Yes** — per rebuild cycle (D-037) |
| **Desk chapter grades** | `chapterRubric.ts` / per-case chapter modules | **Yes** — not T1/T2 probes (MB2-05, D-020) |
| **Human sign-off** | `desk-reviews/<id>.json` | **Yes** — not probes (MB2-06) |
| **Ops / assign gate** | `opsGate.ts`, `shippedCases.js`, `PORT_IN_PROGRESS` | **Yes** — after intake green (D-042, Wave 5) |
| **Learner state (Hero)** | Neon Postgres (`db.js`) | **Yes** — sole write store (D-043, MB2-08); see [DATA_RECORDS.md](./DATA_RECORDS.md) |

---

## End-to-end flow

```mermaid
flowchart LR
  subgraph talk [Conversation]
    C[Principal / surrogate goals]
    D[DECISION_LOG D-xxx]
    W[PROGRESS_WAVES wave plan]
  end
  subgraph lib [Library read-only]
    T1[MCS Tier 1 blockers]
    T2[MCS Tier 2 probes P1–P7]
  end
  subgraph desk [Desk rebuild in 2.0]
    B[Build / scaffold route early if needed]
    I[intakeChecklist gaps → fixes]
    CH[chapter rows + presentation bar]
    ADJ[desk adjudication e.g. P7]
    U[UAT walk + film bar]
    H[human desk sign-off]
  end
  subgraph ship [Hero ship]
    O[ops gate route + catalog + submit]
    S[shippedCases assignable]
  end
  C --> D --> W --> B
  T1 --> I
  T2 --> I
  B --> I --> CH --> ADJ --> U --> H --> O --> S
```

**Reading the diagram**

1. **Conversation** → log choices (DECISION_LOG), name the case and wave (STATE, PROGRESS_WAVES).
2. **Library** snapshot informs the ladder; missing probe ≠ pass (MB2-03). Current bar may require **desk adjudication** (MB2-10).
3. **Building** may include a **student URL early** for UAT and Tier checks on real surfaces (D-050); that is **not** ship.
4. **QA along the way** = intake rows go **gap → pass** as you rebuild; chapter rows and human marks are separate from probe PASS/FAIL.
5. **UAT** = browser walk filed (`uatWalk.ts`; photo-film cases use `UAT_STORY_FILM_WALK_BAR`).
6. **Ship** = machine intake green + ops rows + principal sign-off → `shippedCases` (Wave 5). Until then, `PORT_IN_PROGRESS` and honest banners (MB2-12).

---

## Checklist (one named case per cycle, D-037)

| Step | Activity | Pass when | Doc / code |
|------|----------|-----------|------------|
| 1 | Align on scope | D-xxx or wave named | DECISION_LOG, PROGRESS_WAVES |
| 2 | Load library proof | Both gap counts visible | `libraryProofs.ts`, MB2-02 |
| 3 | Scaffold / rebuild | Per wave plan | case `*Work.tsx`, chapters |
| 4 | Tier 1 / Tier 2 **display** | Ladder honest; not-in-gate explained | `rubric.ts`, `place.ts`, MB2-03 |
| 5 | Desk adjudication if bar moved | Filed PASS/FAIL under desk class | MB2-04, `desk-reviews/` |
| 6 | Intake machine rows | All required rows **pass** | `intakeChecklist.ts` |
| 7 | Chapter + presentation bar | Green on **this** port only | `chapterRubric.ts`, D-038 |
| 8 | Dilemma context (new ports) | Bundle grades pass | MB2-11, D-048 |
| 9 | Photo film (if case uses bar) | Film row + skill checklist | `case-story-film` skill, D-041 |
| 10 | Browser UAT | Walk recorded | `uatWalk.ts` |
| 11 | Human desk sign-off | Principal yes on `/desk/library/…` **after** machine intake green (MB2-14, D-056) | `humanReview.ts`, `machineIntake.ts` |
| 12 | Ops gate | Route, catalog, Neon submit | `opsGate.ts` |
| 13 | Assignable | Listed in `shippedCases`; off `PORT_IN_PROGRESS` | Wave 5, server mirror |

---

## Shippable vs visible (MB2-12)

| Signal | Means shippable? |
|--------|------------------|
| Corpus pipeline / `case.json` probes PASS | **No** — library gate ≠ desk rebuild done |
| `/case/…` route exists | **No** — scaffold for build and UAT (D-050) |
| Desk intake mostly green | **No** — need **all** required rows + UAT + sign-off |
| In `PORT_IN_PROGRESS` | **No** |
| In `shippedCases` + ops pass | **Yes** — guides may assign |

---

## Cross-links

- Hard lines: [DOCTRINE.md](./DOCTRINE.md) (MB2-xx)
- Intake steps: [PROCESS.md](./PROCESS.md) §3–4
- Multi-wave ports: [PROGRESS_WAVES.md](./PROGRESS_WAVES.md)
- Active port example: [CODEBREAKER_PORT_BRIEF.md](./CODEBREAKER_PORT_BRIEF.md)