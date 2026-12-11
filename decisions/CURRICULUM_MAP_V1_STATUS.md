# Curriculum map — delivery status

As-of **2026-12-11**. Surrogate run **D-052**. Principal **2026-12-10**: ship **v2**; **2026-12-11**: **accepted** — current map is good enough for build/deploy (v3 backlog non-blocking).

## What shipped

| Layer | Artifact | Notes |
|--------|-----------|--------|
| API | `server/curriculumMap.js` → `explorer.spine` + `explorer.interests` | Read-only; same readmodel as `dashboard.html` |
| UI | `CurriculumMapView.tsx` + `GuideCurriculum` view toggle | Default tab: **Map**; **Operations table** unchanged |
| Tests | `tests/curriculum-map.test.js` | 2 server tests include `explorer` shape |
| Config | `MATH_BUILDER_READMODEL` in `.env.local` (local path) | API must restart to load |

## What the principal asked for

Graphical awareness of **cases → math curriculum → careers**, using a **Khan Academy / Common Core** style model at `/guide/curriculum`.

## Honest gap list (why it feels unfinished)

1. **Not a graph** — three scroll columns, not a single canvas with edges (branch ↔ spine domain ↔ interest ↔ case).
2. **Interests capped** — `interestDomains.slice(0, 40)` with no search; 40 domains hidden when unfiltered.
3. **No Khan on spine** — copy mentions Khan; skill rows have no lesson URLs (not in `standards_spine.json`; would need case appendix aggregation or a later field).
4. **Interest depth** — `signature_skills` / uncovered counts exist in API but are not shown in the detail panel.
5. **No guide browser UAT** — route is auth-gated (`401` without session); map not verified end-to-end in browser this session.
6. **Payload size** — full explorer embeds every skill’s `covered_by[]` case list; fine locally, may need lazy-load later.

## v2 shipped (2026-12-10)

- [x] Remove silent 40-cap; **cluster accordion + search** on interests.
- [x] **Signature spine skills** on interest detail (API resolves labels from spine).
- [x] **SVG connection map** (branch → spine → interests → cases) per selected branch.
- [x] Restart instructions when `explorer` missing (stale API).

## Still open (v3)

- [ ] Khan lesson URLs on spine skills (needs appendix/glossary aggregation, not in spine JSON).
- [ ] Guide-signed-in browser UAT pass.
- [ ] Frontend smoke test; lazy API for skill case lists if payload hurts load time.

## Reverse

Delete `src/components/guide/CurriculumMapView.tsx`, map CSS block in `GuideCurriculum.module.css`, `explorer` builders in `curriculumMap.js`, and revert default view to ops-only.