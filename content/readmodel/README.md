# Bundled readmodel (cloud deploy)

Read-only copy of Math Builder **readmodel** JSON for Vercel and other hosts without a Mac path.

## Update

From repo root, with Math Builder readmodel on disk:

```bash
npm run sync:readmodel
```

Source: `MATH_BUILDER_READMODEL` if set, else `../Math Builder/readmodel` relative to a local cases checkout, else the path printed by the script.

Commit the changed JSON files when curriculum or case index changes.

## Files

Minimum set for curriculum map + suggest (see `server/curriculumMap.js`, `server/studentSuggest.js`):

- `curriculum_tree.json`
- `domains.json`
- `cases_index.json`
- `standards_spine.json`
- `domain_coverage.json`

Do **not** copy `_snapshots/` (large; not used at runtime).

## Resolution order

See `server/corpus.js` — env override wins; then this folder if the three index files exist.