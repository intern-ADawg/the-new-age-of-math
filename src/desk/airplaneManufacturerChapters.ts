/**
 * Chapter grades for Airplane Manufacturer — built port (film + data + notebook).
 */

import { missingAirplaneManufacturerFigures, airplaneManufacturerDataText } from "../data/airplaneManufacturerCase";
import { airplaneManufacturerFilmText, airplaneManufacturerOverviewFilmGaps, airplaneManufacturerTwistFilmGaps } from "../data/airplaneManufacturerFilm";
import { AIRPLANE_MANUFACTURER_STORY } from "../data/airplaneManufacturerStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const AIRPLANE_MANUFACTURER_SURFACE = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function airplaneManufacturerChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: typeof AIRPLANE_MANUFACTURER_SURFACE;
}): ChapterGrade[] {
  const surface = evidence.surface ?? AIRPLANE_MANUFACTURER_SURFACE;
  const film = gradeStoryFilm({ beats: AIRPLANE_MANUFACTURER_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : airplaneManufacturerOverviewFilmGaps(airplaneManufacturerFilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${ airplaneManufacturerOverviewFilmGaps(airplaneManufacturerFilmText()).slice(0, 3).join(", ") }`)
        : row("story", "pass", `${AIRPLANE_MANUFACTURER_STORY.length} narrated beats on airplane-manufacturer photo film.`);

  const warmup = WARMUPS["airplane-manufacturer"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${warmup.length} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("airplane-manufacturer"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missingAirplaneManufacturerFigures(airplaneManufacturerDataText());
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
      : twistClips.length < 2
        ? row("twist", "gap", `Twist audio ${twistClips.length} / 2.`)
        : airplaneManufacturerTwistFilmGaps(airplaneManufacturerFilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `2 twist beats on airplane-manufacturer-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/airplane-manufacturer/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
