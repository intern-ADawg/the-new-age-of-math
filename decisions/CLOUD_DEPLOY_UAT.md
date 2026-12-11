# Cloud deploy UAT (Cloud-2)

**As-of 2026-12-11.** Manual checklist after a Vercel preview or production deploy. Machine pre-check: `npm run verify:deploy`.

| # | Step | Pass |
|---|------|------|
| 1 | `GET /api/health` → `db: ok`, `corpus: ok`, `clerk: ok` | [ ] |
| 2 | `readmodel_source` is `bundled` or `env` | [ ] |
| 3 | Sign in as Hero → `/home` loads assignments | [ ] |
| 4 | Guide → `/guide/curriculum` map loads (not “readmodel missing”) | [ ] |
| 5 | Hero submit one case → `submissions` row in Neon | [ ] |
| 6 | Guide → inbox → **Draft rubric** → K1–K6 provisional appears | [ ] |
| 7 | Guide **Reviewed** → `assignments.outcome` has `criteria` | [ ] |
| 8 | `POST /api/desk/drafts` on Vercel returns **503** (unless `DESK_FS_OK=1`) | [ ] |

Record preview URL and date when complete.