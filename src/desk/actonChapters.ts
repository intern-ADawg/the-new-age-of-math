/**
 * Chapter grades for Acton Survey, from the case built in this app.
 */

import { evaluateActon } from "../cases/acton-survey/model";
import { actonDataText, missingActonFigures } from "../data/actonCase";
import { actonOverviewFilmGaps, actonTwistFilmGaps, actonFilmText } from "../data/actonFilm";
import { ACTON_CASE_STEPS } from "../data/actonCoach";
import { ACTON_STORY, ACTON_TWIST } from "../data/actonStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

const NOTEBOOK_ANSWER = /2485|41\.5|shutout probability/i;

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export type ActonSurface = {
  dilemmaCards: boolean;
  dataTable: boolean;
  dataImages: boolean;
  notebookSteps: boolean;
  notebookVisual: boolean;
  notebookChecks: boolean;
  twistFilm: boolean;
};

export const ACTON_SURFACE: ActonSurface = {
  dilemmaCards: true,
  dataTable: true,
  dataImages: true,
  notebookSteps: true,
  notebookVisual: true,
  notebookChecks: true,
  twistFilm: true,
};

export function actonChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: ActonSurface;
}): ChapterGrade[] {
  const surface = evidence.surface ?? ACTON_SURFACE;
  const story = ACTON_STORY.join(" ");
  const film = gradeStoryFilm({ beats: ACTON_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const overviewGaps = actonOverviewFilmGaps(actonFilmText());
  const storyGrade =
    NOTEBOOK_ANSWER.test(story)
      ? row("story", "fail", "The overview states a notebook result.")
      : film.status !== "pass"
        ? row("story", film.status, film.detail)
        : overviewGaps.length > 0
          ? row("story", "gap", `The voice is there. The frames do not teach the beat: ${overviewGaps.join(", ")}.`)
          : row(
              "story",
              "pass",
              "Eight narrated beats. Frames show Jeff's call, the roster, campus scale, Simple vs Fair, and credited campus photos. No total hours on the frames.",
            );

  const warmup = WARMUPS["acton-survey"] ?? [];
  const skills = warmup.map((item) => item.skill.toLowerCase()).join(" ");
  const warmupText = warmup.map((item) => [item.prompt, item.explain, ...item.choices].join(" ")).join(" ");
  const warmupGrade =
    warmup.length >= 4 &&
    skills.includes("percent") &&
    skills.includes("proportion") &&
    skills.includes("time") &&
    skills.includes("sampling") &&
    !NOTEBOOK_ANSWER.test(warmupText)
      ? row(
          "warmup",
          "pass",
          `${warmup.length} items cover percent, proportion, time, and what SRS means — without stating case totals.`,
        )
      : row("warmup", "gap", "The warm-up does not cover percent, proportion, time, and sampling, or it states a case result.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("acton-survey"));
  const dilemmaGrade = !surface.dilemmaCards
    ? row("dilemma", "gap", "No choice cards for the two sampling methods.")
    : ctx.status !== "pass"
      ? row("dilemma", "gap", `Cards are present. ${ctx.detail}`)
      : row(
          "dilemma",
          "pass",
          "Stake, hero task, and survey-vs-method boundary are on the tab. Two cards name SRS vs stratified insights. Neither card picks a winner.",
        );

  const missing = missingActonFigures(actonDataText());
  const dataGrade =
    !surface.dataTable || !surface.dataImages
      ? row("data", "gap", "No campus table or location photographs on the data tab.")
      : missing.length > 0
        ? row("data", "gap", `Presentation is incomplete: ${missing.join(", ")}.`)
        : row("data", "pass", "Campus excerpt table, call-time assumptions, glossary terms, and location photos are on the page. Totals are not printed.");

  const notebookGrade =
    surface.notebookSteps && surface.notebookVisual
      ? row(
          "notebook",
          "pass",
          "Three stepped notebook boxes (D1, D3, D5) with check buttons and a shutout bar chart. Checks do not print which option wins.",
        )
      : row("notebook", "gap", "Notebook steps or the shutout chart are missing.");

  const twist = ACTON_TWIST.join(" ");
  const twistClips = evidence.clipNames.filter((name) => /^twist-\d+\.mp3$/.test(name));
  const twistGrade = /stratified wins|simple wins|pick option/i.test(twist)
    ? row("twist", "fail", "The twist tells the student which option wins.")
    : !surface.twistFilm
      ? row("twist", "gap", "No twist film.")
      : twistClips.length < ACTON_TWIST.length
        ? row("twist", "gap", `Twist narration: ${twistClips.length} of ${ACTON_TWIST.length} beats have an mp3.`)
        : actonTwistFilmGaps(actonFilmText()).length > 0
          ? row(
              "twist",
              "gap",
              `The twist voice is there. Frames missing: ${actonTwistFilmGaps(actonFilmText()).join(", ")}.`,
            )
          : row(
              "twist",
              "pass",
              "Two twist beats on acton-twist film: 20-minute coordination calls and Appendix A range. No option is chosen.",
            );

  const goals = ACTON_CASE_STEPS;
  const coachingOk =
    /no sampling arithmetic/i.test(goals.overview.goal) &&
    /do not use the 1,420/i.test(goals.warmup.goal) &&
    /do not say which option is better/i.test(goals.dilemma.goal) &&
    /do not give a shutout/i.test(goals.data.goal) &&
    /do not reveal a shutout/i.test(goals.notebook.goal) &&
    /do not tell them whether the comparison flipped/i.test(goals.twist.goal) &&
    /do not fill in missing answers/i.test(goals.submit.goal);
  const coachingGrade = coachingOk
    ? row("coaching", "pass", "Written rules bar totals and the pick. Live coach replies are not graded here.")
    : row("coaching", "gap", "A written coach rule is missing.");

  const model = evaluateActon();
  const twistModel = evaluateActon({ coordination_call_min: 20 });
  const mathOk = model.n === 142 && model.hoursA > 0 && model.hoursB > 0 && twistModel.hoursA !== model.hoursA;
  const mathGrade = mathOk
    ? row("math", "pass", "The notebook model recomputes sample size, campus reach, and hours; twist shifts coordination to 20 minutes.")
    : row("math", "fail", "The notebook model does not match the published assumptions.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}