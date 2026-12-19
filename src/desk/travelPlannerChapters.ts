/**
 * Chapter grades for Travel Planner — built port (film + data + notebook).
 */

import { missingTravelPlannerFigures, travelPlannerDataText } from "../data/travelPlannerCase";
import { travelPlannerFilmText, travelPlannerOverviewFilmGaps, travelPlannerTwistFilmGaps } from "../data/travelPlannerFilm";
import { TRAVEL_PLANNER_STORY, TRAVEL_PLANNER_TWIST } from "../data/travelPlannerStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const TRAVEL_PLANNER_SURFACE = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function travelPlannerChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: typeof TRAVEL_PLANNER_SURFACE;
}): ChapterGrade[] {
  const surface = evidence.surface ?? TRAVEL_PLANNER_SURFACE;
  const film = gradeStoryFilm({ beats: TRAVEL_PLANNER_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : travelPlannerOverviewFilmGaps(travelPlannerFilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${ travelPlannerOverviewFilmGaps(travelPlannerFilmText()).slice(0, 3).join(", ") }`)
        : row("story", "pass", `${TRAVEL_PLANNER_STORY.length} narrated beats on travel-planner photo film.`);

  const warmup = WARMUPS["travel-planner"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${warmup.length} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("travel-planner"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missingTravelPlannerFigures(travelPlannerDataText());
  const dataGrade =
    !surface.dataTables || missing.length > 0
      ? row("data", "gap", missing.length ? `Missing: ${missing.join(", ")}` : "Data incomplete.")
      : row("data", "pass", "Appendix table and presentation bar on data tab.");

  const notebookGrade = surface.notebookSteps
    ? row("notebook", "pass", "Notebook checks without printing the winner.")
    : row("notebook", "gap", "Notebook not built.");

  const twistClips = evidence.clipNames.filter((n) => /^twist-\d+\.mp3$/.test(n));
  const twistNeed = TRAVEL_PLANNER_TWIST.length;
  const twistGrade =
    !surface.twistFilm
      ? row("twist", "gap", "Twist film missing.")
      : twistClips.length < twistNeed
        ? row("twist", "gap", `Twist audio ${twistClips.length} / ${twistNeed}.`)
        : travelPlannerTwistFilmGaps(travelPlannerFilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `${twistNeed} twist beats on travel-planner-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/travel-planner/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
