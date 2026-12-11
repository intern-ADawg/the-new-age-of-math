---
name: case-story-film
description: >-
  Builds and grades Math Builder case story and twist films in StoryVideo: one
  frame per narration beat, photo film with Wikimedia stills, optional generated
  illustrations, SVG overlays, desk gap checks, and browser UAT. Use when creating
  or reviewing case story film, twist film, narrate scripts, coachFigures or
  atcFigures, Film the places intake, or UAT story walks.
---

# Case story film (photo film)

Math Builder 2.0 plays cases as **beat-synced films**, not one long MP4. Audio is ElevenLabs (`scripts/narrate-<case>.mjs`). Video is `StoryVideo` + `*Figures.tsx` scenes per beat.

## Do not use

- **GenerateVideo / full MP4 clips** as the primary story — beats won't match mp3 length without a new player.
- **Stick-figure-only SVG** for publication cases — use photo film (see ATC and Coach).
- **Notebook answers on frames** — grader fails (free-throw %, fuel remainders, memo picks).

## Build workflow

1. **Beat sheet** — one row per paragraph in `*Story.ts` / twist; same count as `overview-N.mp3` and `twist-N.mp3`.
2. **`src/data/<case>Film.ts`** — asset manifest (`wikimedia` | `generated` | `svg`), teaching lines, `*PhotoFilmGaps()` helpers.
3. **`src/components/film/<case>Figures.tsx`** — SVG compositor: `<image>` for photos, text bands, motion classes (`film-pulse`, `film-drift`, `film-knock` from `storyFilm.ts`).
4. **Wire `scenes.tsx`** — `film="<case>"` for overview; **`film="<case>-twist"`** for twist (never reuse overview scenes).
5. **`CoachWork` / `AtcWork`** — `StoryVideo` with `audioBase`, `clip="overview"` or `clip="twist"`, correct `film` prop.
6. **Assets** — Wikimedia in `public/images/<case>/` with on-frame credit; generated stills labeled "Illustration… not a photograph of…".
7. **Narration** — only if copy changes: `node scripts/narrate-<case>.mjs`.

## Asset mix (Coach pilot)

| Beat need | Prefer |
|-----------|--------|
| Real person/place/arena | Wikimedia + honest caption |
| Anonymous locker room, hallway | Generated still (Cursor GenerateImage) |
| Abstract choice (two memos) | SVG overlay |

## Sourcing stills (D-057)

Machine gates (`beatPhotoFilmReuseGaps`, teaching lines) catch **duplicate paths** and missing keywords — not **semantic** mismatch or **cross-case JPG reuse**. Before marking Wave 4 film done, walk this list per beat.

1. **Beat image brief** — From the narration line in `*Narration.ts` / story paragraph, write one sentence: who, place, prop, mood. Example (Navigation beat 1): *couple at hotel awning, labor urgency, hospital ask*.
2. **Search Wikimedia Commons** — Prefer `File:` namespace photos; avoid PDF/DjVu. Use [Special:FilePath](https://commons.wikimedia.org/wiki/Special:FilePath) with `?width=1280` when the API is rate-limited.
3. **Verify license** — On the file page, record `LicenseShortName`, artist, and date. Reject NC-only or unclear rights for publication frames.
4. **Download to repo** — `public/images/<case-id>/<slug>.jpg` via curl (no hotlinking):

   ```bash
   curl -fsSL -A "MathBuilder2FilmBot/1.0 (educational)" \
     -o "public/images/navigation/example.jpg" \
     "https://commons.wikimedia.org/wiki/Special:FilePath/Example_File_Name.jpg?width=1280"
   ```

   Spot-check: `md5 public/images/<case>/*.jpg` must not match another case folder unless the caption admits the same stock and the beat truly shares that scene.

5. **Wire manifest** — One entry per beat in `*Film.ts` (`OVERVIEW_BEAT_PHOTOS` / `TWIST_BEAT_PHOTOS`), credit string on frame via `*Figures.tsx` `<Credit />`. `kind`: `wikimedia` | `generated`.
6. **Generated illustration** — When Commons has no honest rear-seat / locker / fictional hero shot: Cursor **GenerateImage** or external image API; caption must include *Illustration generated for this case. Not a photograph of…*
7. **Optional script stub** — Pattern only (not required in repo): `scripts/generate-case-still.mjs` reading `GOOGLE_API_KEY`, model `gemini-2.5-flash-image`, writing `public/images/<case>/…` — use when brief needs bespoke art; still require on-frame generated disclosure.

**Credit templates**

- Wikimedia: `{Title or subject}, {Artist}, Wikimedia Commons, {license}. {One-line honest stand-in note — not the published character/place}.`
- Generated: `Illustration generated for this case. {What it depicts}. Not a photograph of {canonical name}.`
- Corpus HTML asset: `Corpus still from published case — teaching reference; not a beat substitute unless beat matches.`

## Quality bar (code)

- `src/desk/caseStoryFilm.ts` — `photoFilmGaps(caseId)`, `photoFilmIntakeStatus`, `UAT_STORY_FILM_WALK_BAR`.
- `src/desk/coachChapters.ts` / `atcChapters.ts` — story and twist rows fail if photo film gaps exist after narration passes.
- `tests/desk.test.ts` — gap helpers empty; film assets on disk; motion classes in figure file.
- `intakeChecklist` row **Film the places** — `pass` only when `photoFilmIntakeStatus` is pass.

## Browser UAT (required before return)

Record in `src/desk/uatWalk.ts` with `played: true` and a note that cites:

1. Story beat 0 played; voice not stuck; frame is photo/illustration with teaching lines; motion visible.
2. Previous / Next / speed controls exercised.
3. Twist uses separate film id (`coach-twist`, `atc-twist`).
4. No notebook answer visible on frames.

## References in repo

- ATC: `src/components/film/atcFigures.tsx`, `src/data/atcCase.ts`
- Coach: `src/components/film/coachFigures.tsx`, `src/data/coachFilm.ts`
- Player: `src/components/StoryVideo.tsx`, `src/desk/storyFilm.ts`
- Process: `decisions/PROCESS.md` §3–4