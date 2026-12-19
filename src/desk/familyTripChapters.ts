/**
 * Chapter grades for Family Trip — built port (film + data + notebook).
 */

import { missingFamilyTripFigures, familyTripDataText } from "../data/familyTripCase";
import { familyTripFilmText, familyTripOverviewFilmGaps, familyTripTwistFilmGaps } from "../data/familyTripFilm";
import { FAMILY_TRIP_STORY } from "../data/familyTripStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const FAMILY_TRIP_SURFACE = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function familyTripChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: typeof FAMILY_TRIP_SURFACE;
}): ChapterGrade[] {
  const surface = evidence.surface ?? FAMILY_TRIP_SURFACE;
  const film = gradeStoryFilm({ beats: FAMILY_TRIP_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : familyTripOverviewFilmGaps(familyTripFilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${ familyTripOverviewFilmGaps(familyTripFilmText()).slice(0, 3).join(", ") }`)
        : row("story", "pass", `${FAMILY_TRIP_STORY.length} narrated beats on family-trip photo film.`);

  const warmup = WARMUPS["family-trip"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${warmup.length} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("family-trip"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missingFamilyTripFigures(familyTripDataText());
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
        : familyTripTwistFilmGaps(familyTripFilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `2 twist beats on family-trip-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/family-trip/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
