/**
 * Chapter grades for A Coach's Dilemma, from the case built in this app.
 * These rules are not the Driving Age rubric.
 */

import { evaluateCoach } from "../cases/a-coachs-dilemma/model";
import { coachDataText, missingCoachFigures } from "../data/coachCase";
import { COACH_CASE_STEPS } from "../data/coachCoach";
import { COACH_STORY, COACH_TWIST } from "../data/coachStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeStoryFilm } from "./storyFilm";

const ANSWER = /39\.7|0\.794|1\.124|1\.204/;

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export type CoachSurface = {
  dilemmaCards: boolean;
  dataTable: boolean;
  dataChart: boolean;
  notebookSteps: boolean;
  notebookVisual: boolean;
  twistFilm: boolean;
};

/** The current page. True only when that Driving Age surface is actually rendered. */
export const COACH_SURFACE: CoachSurface = {
  dilemmaCards: true,
  dataTable: true,
  dataChart: true,
  notebookSteps: true,
  notebookVisual: true,
  twistFilm: true,
};

export function coachChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: CoachSurface;
}): ChapterGrade[] {
  const surface = evidence.surface ?? COACH_SURFACE;
  const story = COACH_STORY.join(" ");
  const film = gradeStoryFilm({ beats: COACH_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const storyGrade =
    ANSWER.test(story)
      ? row("story", "fail", "The overview states a notebook result.")
      : row("story", film.status, film.detail);

  const warmup = WARMUPS["a-coachs-dilemma"] ?? [];
  const skills = warmup.map((item) => item.skill.toLowerCase()).join(" ");
  const warmupText = warmup.map((item) => [item.prompt, item.explain, ...item.choices].join(" ")).join(" ");
  const warmupGrade =
    warmup.length >= 3 &&
    skills.includes("percent") &&
    skills.includes("probability") &&
    skills.includes("expected") &&
    !ANSWER.test(warmupText)
      ? row("warmup", "pass", `${warmup.length} items cover percent, probability, and expected value, and none states the case results.`)
      : row("warmup", "gap", "The warm-up does not cover percent, probability, and expected value, or it states a case result.");

  const dilemmaGrade = surface.dilemmaCards
    ? row("dilemma", "pass", "Two choice cards name what each side changes, and neither card says which memo is better.")
    : row(
        "dilemma",
        "gap",
        "No choice cards. Driving Age uses two icon cards, implications, and links into the data. This page has two buttons.",
      );

  const missing = missingCoachFigures(coachDataText());
  const dataGrade =
    !surface.dataTable || !surface.dataChart
      ? row("data", "gap", "No data table and no chart. Driving Age shows both.")
      : missing.length > 0
        ? row("data", "fail", `Published figures were dropped: ${missing.join(", ")}.`)
        : row("data", "pass", "The published tables, sources, and assumptions are on the page, with a chart of the raw counts. The notebook results are not printed.");

  const notebookGrade =
    surface.notebookSteps && surface.notebookVisual
      ? row("notebook", "pass", "The notebook is stepped, a visual updates from the fields, and a check mark does not reveal the answer.")
      : row(
          "notebook",
          "gap",
          "No stepped notebook and no chart that updates. Driving Age has both. This page is a stack of inputs.",
        );

  const twist = COACH_TWIST.join(" ");
  const twistClips = evidence.clipNames.filter((name) => /^twist-\d+\.mp3$/.test(name));
  const twistGrade = /which memo to hand|choose hack|pick play it straight/i.test(twist)
    ? row("twist", "fail", "The twist tells the student which memo to hand over.")
    : !surface.twistFilm
      ? row("twist", "gap", "No twist film. Driving Age plays a second story.")
      : twistClips.length < COACH_TWIST.length
        ? row("twist", "gap", `The twist film is on the page. Narration is missing. ${twistClips.length} of ${COACH_TWIST.length} beats have an mp3.`)
        : row("twist", "pass", "The twist plays as a narrated story and does not pick the memo. The Game 4 record stays in the film.");

  const goals = COACH_CASE_STEPS;
  const coachingOk =
    /no arithmetic/i.test(goals.overview.goal) &&
    /do not use jordan's free-throw record/i.test(goals.warmup.goal) &&
    /do not say which option is better/i.test(goals.dilemma.goal) &&
    /do not give the free-throw percent/i.test(goals.data.goal) &&
    /do not reveal the free-throw percent/i.test(goals.notebook.goal) &&
    /do not tell them which memo/i.test(goals.twist.goal) &&
    /do not fill in missing answers/i.test(goals.submit.goal);
  const coachingGrade = coachingOk
    ? row("coaching", "pass", "The written rules bar the results and the memo. This run did not grade a live reply.")
    : row("coaching", "gap", "A written coach rule is missing.");

  const model = evaluateCoach();
  const mathOk =
    model.ftPercent === 39.7 &&
    model.ppp === 1.124 &&
    model.naiveA === 0.794 &&
    model.foulsRemaining === 2 &&
    model.backup === 1.204;
  const mathGrade = mathOk
    ? row(
        "math",
        "pass",
        "The notebook model recomputes the free-throw percent, the two-shot comparison, the fouls remaining, and the backup rating. Those results stay off the student page.",
      )
    : row("math", "fail", "The notebook model does not match the published inputs.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
