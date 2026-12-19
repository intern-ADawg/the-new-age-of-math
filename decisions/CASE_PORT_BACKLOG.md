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
| Number Theory Essentials | Codebreaker | codebreaker — ✅ (Wave 5 shipped 2026-12-11; [brief](./CODEBREAKER_PORT_BRIEF.md)) |
| Calculus (Single Variable) | Cold Chain | cold-chain — ✅ (Wave 5 shipped 2026-12-11) |
| Linear Algebra | Navigation | navigation — ✅ (Wave 5 shipped 2026-12-11; D-057 film) |
| Pre-Calculus & Trigonometry | Robotics Engineer (2nd ship) | **robotics-engineer** ✅ (Wave 5 shipped 2026-12-11; D-071) |

## Phase 3 — High branch reach (breadth)

| Priority | ID | Title | Status |
|----------|-----|-------|--------|
| P1 | airplane-manufacturer | Airplane Manufacturer | ✅ Wave 5 shipped (D-071) |
| P2 | electoral-college | Electoral College | ✅ Wave 5 shipped (D-071) |
| P3 | gerrymandering | Gerrymandering | ✅ Wave 5 shipped (D-071) |
| P4 | family-trip | Family Trip | ✅ Wave 5 shipped (D-071) |
| P5 | wildfire | Wildfire | ✅ Wave 5 shipped (D-071) |

## Phase 4 — Curriculum balance (after Phase 1–3)

Backlog names originally listed for prob-stats depth: Archery Camp (`archery-camp`), Baseball Lineup (`baseball-lineup`), College Admissions (`college-admissions`), Urban Planner (`urban-planner`), Payroll (`payroll`) / Payroll 2.0 (`payroll-2-0`). Those ids exist in the published corpus and are **not** in the current 13.

They mostly sit on branches that already have many Hero ships (pre-algebra, algebra-1, prob-stats, discrete). A balance wave instead targets remaining **hero_gap** cases on starved or thin branches:

| ID | Title | Branch focus | Status |
|----|-------|--------------|--------|
| payroll-2-0 | Payroll 2.0 | Calculus (also Algebra 2, Prob-stats) | ✅ Built, machine green — awaiting principal sign-off (Wave 5); not Shipped |
| nuclear-waste | Nuclear Waste | Calculus / Algebra 2 / Geometry | ✅ Built, machine green — awaiting principal sign-off (Wave 5); not Shipped |
| house-plans | House Plans | Pre-Calculus & Trigonometry | ✅ Built, machine green — awaiting principal sign-off (Wave 5); not Shipped |
| travel-planner | Travel Planner | Number Theory + Linear Algebra | ✅ Built, machine green — awaiting principal sign-off (Wave 5); not Shipped |
| cinema | Cinema | Linear Algebra | ✅ Built, machine green — awaiting principal sign-off (Wave 5); not Shipped |

`payroll` stays queued as the T2 sibling of Payroll 2.0. Phase 4 original names stay queued for a later interest-led wave. None of these five are in `shippedCases`.

## Corpus scale

- ~56 cases in readmodel; **47** were `hero_gap` before Acton unship.
- Skill spine: 437 skills, all tagged in corpus — ports add **application**, not new spine rows.

_Update this file when a case clears desk intake and `shippedCases` changes._

_Code mirror (ordered queue + status): [`src/desk/portBacklog.ts`](../src/desk/portBacklog.ts) — keep in sync when order changes._