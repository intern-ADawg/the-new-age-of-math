# Math Builder 2.0

Learner surface and guide room for Acton Heroes Discovery Studio: Clerk auth, Neon learner records, seven-step case player, Case Desk intake, curriculum suggestions, and Coach.AI.

## Quick start

```bash
npm install
cp .env.example .env
# Fill Clerk, DATABASE_URL, OPENROUTER_API_KEY; optional MATH_BUILDER_READMODEL / MATH_BUILDER_CASES
npm run dev
```

- App + API: **http://127.0.0.1:5173** (single process; `/api/*` on the same origin)

## Routes

| Route | Role |
|-------|------|
| `/home`, `/catalog`, `/profile` | Hero desk |
| `/case/*` | Shipped cases (Driving Age, ATC, Coach, Acton Survey) |
| `/desk` | Case intake / QA (authors) |
| `/guide` | Guide exception queue, submissions, curriculum shortlist |

## Guide access

Set `GUIDE_USER_IDS` in `.env` to your Clerk user id(s), or set Clerk `publicMetadata.role` to `guide`.

## Corpus (curriculum + suggest)

Read-only JSON from the Math Builder repo:

```bash
# .env
MATH_BUILDER_CASES=/path/to/Math Builder/cases
MATH_BUILDER_READMODEL=/path/to/Math Builder/readmodel
```

On Vercel, set the same variables for preview/production or suggest/guide curriculum panels will be empty.

Alternatively, bundle readmodel in-repo (cloud deploy):

```bash
npm run sync:readmodel   # copies from MATH_BUILDER_READMODEL or local Math Builder checkout
git add content/readmodel/*.json && git commit -m "chore: refresh readmodel snapshot"
```

Vercel then serves curriculum/suggest without a Mac path. See [decisions/CLOUD_DEPLOY_PLAN.md](decisions/CLOUD_DEPLOY_PLAN.md).

### Deploy to Vercel (checklist)

| Variable | Required |
|----------|----------|
| `DATABASE_URL` | Yes |
| `CLERK_SECRET_KEY`, `VITE_CLERK_PUBLISHABLE_KEY` | Yes |
| `OPENROUTER_API_KEY` | Yes (Coach) |
| `APP_URL` | Yes (production site URL) |
| Bundled `content/readmodel/` **or** `MATH_BUILDER_READMODEL` | Yes for guide curriculum / suggest |
| `MATH_BUILDER_CASES` | No if Hero routes use React ports only |

After deploy: `GET /api/health` should show `db: ok`, `corpus: ok`, `readmodel_source: bundled` (or `env`).

## R5 consent

Heroes must save parent/guardian consent on **Profile** before Coach.AI calls succeed. For local dev only: `CONSENT_OPTIONAL=1`.

## Tests

```bash
npm run test:desk
npm run test:e2e   # installs Playwright browsers on first run: npx playwright install
```

## Stack

Vite · React · TypeScript · Express · Neon · Clerk · OpenRouter

The Math Builder case library is read-only from this app (D-015).