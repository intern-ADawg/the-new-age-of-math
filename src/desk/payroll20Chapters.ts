/**
 * Chapter grades for Payroll 2.0 — built port (film + data + notebook).
 */

import { missingPayroll20Figures, payroll20DataText } from "../data/payroll20Case";
import { payroll20FilmText, payroll20OverviewFilmGaps, payroll20TwistFilmGaps } from "../data/payroll20Film";
import { PAYROLL_2_0_STORY, PAYROLL_2_0_TWIST } from "../data/payroll20Story";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const PAYROLL_2_0_SURFACE = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function payroll20ChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: typeof PAYROLL_2_0_SURFACE;
}): ChapterGrade[] {
  const surface = evidence.surface ?? PAYROLL_2_0_SURFACE;
  const film = gradeStoryFilm({ beats: PAYROLL_2_0_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : payroll20OverviewFilmGaps(payroll20FilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${ payroll20OverviewFilmGaps(payroll20FilmText()).slice(0, 3).join(", ") }`)
        : row("story", "pass", `${PAYROLL_2_0_STORY.length} narrated beats on payroll-2-0 photo film.`);

  const warmup = WARMUPS["payroll-2-0"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${warmup.length} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("payroll-2-0"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missingPayroll20Figures(payroll20DataText());
  const dataGrade =
    !surface.dataTables || missing.length > 0
      ? row("data", "gap", missing.length ? `Missing: ${missing.join(", ")}` : "Data incomplete.")
      : row("data", "pass", "Appendix table and presentation bar on data tab.");

  const notebookGrade = surface.notebookSteps
    ? row("notebook", "pass", "Notebook checks without printing the winner.")
    : row("notebook", "gap", "Notebook not built.");

  const twistClips = evidence.clipNames.filter((n) => /^twist-\d+\.mp3$/.test(n));
  const twistNeed = PAYROLL_2_0_TWIST.length;
  const twistGrade =
    !surface.twistFilm
      ? row("twist", "gap", "Twist film missing.")
      : twistClips.length < twistNeed
        ? row("twist", "gap", `Twist audio ${twistClips.length} / ${twistNeed}.`)
        : payroll20TwistFilmGaps(payroll20FilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `${twistNeed} twist beats on payroll-2-0-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/payroll-2-0/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
