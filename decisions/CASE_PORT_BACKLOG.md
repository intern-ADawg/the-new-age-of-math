# Case port backlog (Math Builder 2.0 seven-step player)

Ordered work to close `hero_gap_count` on `/guide/curriculum` without rewriting the library (D-015). A case is **shipped** only after Case Desk intake passes (format, narration, photo film, chapters, ops gate).

## Status legend

| Symbol | Meaning |
|--------|---------|
| ✅ | Shipped — assignable in Hero + guide ops gate |
| 🚧 | In progress — route may exist; not assignable |
| ⬜ | Queued — corpus published/legacy, not in app |

## Phase 0 — Honest shipping

| ID | Title | Status | Notes |
|----|-------|--------|-------|
| driving-age | Driving Age | ✅ | Reference intake |
| air-traffic-controller | Air Traffic Controller | ✅ | Photo film + desk P7 re-run |
| a-coachs-dilemma | A Coach's Dilemma | ✅ route / ✅ desk intake | Gap rows pass (9 Dec UAT; 7 mp3s; photo film + chapters green). **Dilemma context** bundle filed (10 Dec; MB2-11). **Not-recorded:** presentation (D-038). Library pipeline still shows 5 gaps (separate record). No desk P7 re-run yet. |
| acton-survey | Acton Survey | ✅ (pending desk sign-off) | Machine intake **9/9**, student browser UAT **PASS** (9 Dec); desk review at `/desk/library/acton-survey` |

## Phase 1 — Acton + Coach parity (studio wedge)

1. **acton-survey** — ~~re-add to `shippedCases`~~ **done**; remaining: **principal desk sign-off** after Dilemma-tab spot check.
2. **a-coachs-dilemma** — ~~file `dilemmaContextBundles`~~ **done** (10 Dec); remaining: optional desk P7 + principal sign-off. Do not rescore presentation (D-038).

## Phase 2 — Case-starved branches (one Hero ship each)

| Branch | First corpus pick | ID |
|--------|-------------------|-----|
| Number Theory Essentials | Codebreaker | codebreaker — 🚧 **Wave 3** data/notebook on desk; [PROGRESS_WAVES.md](./PROGRESS_WAVES.md) → Wave 4–5; [brief](./CODEBREAKER_PORT_BRIEF.md) |
| Calculus (Single Variable) | Cold Chain | cold-chain — 🚧 Wave 0–1 scaffold; [PROGRESS_WAVES](./PROGRESS_WAVES.md) · [brief](./COLD_CHAIN_PORT_BRIEF.md) |
| Linear Algebra | Navigation | navigation — 🚧 Wave 0–1 scaffold; [PROGRESS_WAVES](./PROGRESS_WAVES.md) · [brief](./NAVIGATION_PORT_BRIEF.md) |
| Pre-Calculus & Trigonometry | (second ship) | navigation or robotics-engineer |

## Phase 3 — High branch reach (breadth)

| Priority | ID | Title |
|----------|-----|-------|
| P1 | airplane-manufacturer | Airplane Manufacturer |
| P2 | electoral-college | Electoral College |
| P3 | gerrymandering | Gerrymandering |
| P4 | family-trip | Family Trip |
| P5 | wildfire | Wildfire |

## Phase 4 — Prob-stats depth (after Phase 1–3)

Archery Camp, Baseball Lineup, College Admissions, Urban Planner, Payroll / Payroll 2.0 — pick by pilot cohort interests.

## Corpus scale

- ~56 cases in readmodel; **47** were `hero_gap` before Acton unship.
- Skill spine: 437 skills, all tagged in corpus — ports add **application**, not new spine rows.

_Update this file when a case clears desk intake and `shippedCases` changes._