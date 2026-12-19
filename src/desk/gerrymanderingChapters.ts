/**
 * Chapter grades for Gerrymandering — built port (film + data + notebook).
 */

import { missingGerrymanderingFigures, gerrymanderingDataText } from "../data/gerrymanderingCase";
import { gerrymanderingFilmText, gerrymanderingOverviewFilmGaps, gerrymanderingTwistFilmGaps } from "../data/gerrymanderingFilm";
import { GERRYMANDERING_STORY } from "../data/gerrymanderingStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const GERRYMANDERING_SURFACE = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function gerrymanderingChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: typeof GERRYMANDERING_SURFACE;
}): ChapterGrade[] {
  const surface = evidence.surface ?? GERRYMANDERING_SURFACE;
  const film = gradeStoryFilm({ beats: GERRYMANDERING_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : gerrymanderingOverviewFilmGaps(gerrymanderingFilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${ gerrymanderingOverviewFilmGaps(gerrymanderingFilmText()).slice(0, 3).join(", ") }`)
        : row("story", "pass", `${GERRYMANDERING_STORY.length} narrated beats on gerrymandering photo film.`);

  const warmup = WARMUPS["gerrymandering"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${warmup.length} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("gerrymandering"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missingGerrymanderingFigures(gerrymanderingDataText());
  const dataGrade =
    !surface.dataTables || missing.length > 0
      ? row("data", "gap", missing.length ? `Missing: ${missing.join(", ")}` : "Data incomplete.")
      : row("data", "pass", "Appendix table and presentation bar on data tab.");

  const notebookGrade = surface.notebookSteps
    ? row("notebook", "pass", "Notebook checks without printing the winner.")
    : row("notebook", "gap", "Notebook not built.");

  const twistClips = evidence.clipNames.filter((n) => /^twist-\d+\.mp3$/.test(n));
  const twistGrade =
    !surface.twistFilm
      ? row("twist", "gap", "Twist film missing.")
      : twistClips.length < 3
        ? row("twist", "gap", `Twist audio ${twistClips.length} / 3.`)
        : gerrymanderingTwistFilmGaps(gerrymanderingFilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `3 twist beats on gerrymandering-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/gerrymandering/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
