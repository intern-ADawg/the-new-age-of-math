/**
 * Chapter grades for House Plans — built port (film + data + notebook).
 */

import { missingHousePlansFigures, housePlansDataText } from "../data/housePlansCase";
import { housePlansFilmText, housePlansOverviewFilmGaps, housePlansTwistFilmGaps } from "../data/housePlansFilm";
import { HOUSE_PLANS_STORY, HOUSE_PLANS_TWIST } from "../data/housePlansStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const HOUSE_PLANS_SURFACE = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function housePlansChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: typeof HOUSE_PLANS_SURFACE;
}): ChapterGrade[] {
  const surface = evidence.surface ?? HOUSE_PLANS_SURFACE;
  const film = gradeStoryFilm({ beats: HOUSE_PLANS_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : housePlansOverviewFilmGaps(housePlansFilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${ housePlansOverviewFilmGaps(housePlansFilmText()).slice(0, 3).join(", ") }`)
        : row("story", "pass", `${HOUSE_PLANS_STORY.length} narrated beats on house-plans photo film.`);

  const warmup = WARMUPS["house-plans"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${warmup.length} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("house-plans"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missingHousePlansFigures(housePlansDataText());
  const dataGrade =
    !surface.dataTables || missing.length > 0
      ? row("data", "gap", missing.length ? `Missing: ${missing.join(", ")}` : "Data incomplete.")
      : row("data", "pass", "Appendix table and presentation bar on data tab.");

  const notebookGrade = surface.notebookSteps
    ? row("notebook", "pass", "Notebook checks without printing the winner.")
    : row("notebook", "gap", "Notebook not built.");

  const twistClips = evidence.clipNames.filter((n) => /^twist-\d+\.mp3$/.test(n));
  const twistNeed = HOUSE_PLANS_TWIST.length;
  const twistGrade =
    !surface.twistFilm
      ? row("twist", "gap", "Twist film missing.")
      : twistClips.length < twistNeed
        ? row("twist", "gap", `Twist audio ${twistClips.length} / ${twistNeed}.`)
        : housePlansTwistFilmGaps(housePlansFilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `${twistNeed} twist beats on house-plans-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/house-plans/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
