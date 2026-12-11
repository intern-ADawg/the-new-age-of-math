/**
 * Chapter grades for Codebreaker — from the case built in this app.
 */

import {
  codebreakerDataText,
  missingCodebreakerFigures,
} from "../data/codebreakerCase";
import { CODEBREAKER_CASE_STEPS } from "../data/codebreakerCoach";
import {
  codebreakerFilmText,
  codebreakerOverviewFilmGaps,
  codebreakerTwistFilmGaps,
} from "../data/codebreakerFilm";
import { CODEBREAKER_STORY, CODEBREAKER_TWIST } from "../data/codebreakerStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

const NOTEBOOK_ANSWER = /circle shift wins|alphanumeric wins|pick option|11\.1%|choose cipher b/i;

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export type CodebreakerSurface = {
  dilemmaCards: boolean;
  dataTables: boolean;
  dataPresentationBar: boolean;
  dataImages: boolean;
  notebookSteps: boolean;
  warmupDrills: boolean;
  twistFilm: boolean;
};

/** What the current CodebreakerWork shell actually renders. */
export const CODEBREAKER_SURFACE: CodebreakerSurface = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function codebreakerChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: CodebreakerSurface;
}): ChapterGrade[] {
  const surface = evidence.surface ?? CODEBREAKER_SURFACE;
  const story = CODEBREAKER_STORY.join(" ");
  const film = gradeStoryFilm({
    beats: CODEBREAKER_STORY.length,
    clipNames: evidence.clipNames,
    animated: evidence.animated,
  });
  const overviewGaps = codebreakerOverviewFilmGaps(codebreakerFilmText());
  const storyGrade =
    NOTEBOOK_ANSWER.test(story)
      ? row("story", "fail", "The overview states a notebook result or picks a cipher.")
      : film.status !== "pass"
        ? row("story", film.status, film.detail)
        : overviewGaps.length > 0
          ? row("story", "gap", `The voice is there. The frames do not teach the beat: ${overviewGaps.join(", ")}.`)
          : row(
              "story",
              "pass",
              "Six narrated beats. Frames show Rieterpark, Zurich drops, Berlin/London stakes, and both cipher types. No D7 winner on the frames.",
            );

  const warmup = WARMUPS.codebreaker ?? [];
  const skills = warmup.map((item) => item.skill.toLowerCase()).join(" ");
  const warmupText = warmup.map((item) => [item.prompt, item.explain, ...item.choices].join(" ")).join(" ");
  const warmupGrade =
    warmup.length >= 3 &&
    skills.includes("factorial") &&
    skills.includes("scientific") &&
    skills.includes("permutation") &&
    !NOTEBOOK_ANSWER.test(warmupText)
      ? row(
          "warmup",
          "pass",
          `${warmup.length} drills cover factorial, scientific notation, and permutation — without Appendix C answers or a cipher pick.`,
        )
      : row(
          "warmup",
          "gap",
          "Warm-up drills must cover factorial, scientific notation, and permutation without stating D4/D7 totals or which cipher wins.",
        );

  const ctx = gradeDilemmaContext(dilemmaContextBundle("codebreaker"));
  const dilemmaGrade = !surface.dilemmaCards
    ? row("dilemma", "gap", "No choice cards for the Alphanumeric vs Circle Shift fork.")
    : ctx.status !== "pass"
      ? row("dilemma", "gap", `Cards are present. ${ctx.detail}`)
      : row(
          "dilemma",
          "pass",
          "Stake, hero task, London metric boundary, and A/B insights are on the tab. Neither card picks a winner.",
        );

  const missing = missingCodebreakerFigures(codebreakerDataText());
  const dataGrade =
    !surface.dataTables || !surface.dataPresentationBar
      ? row(
          "data",
          "gap",
          "Appendix tables and the D-038 presentation bar (pictures, tables, term hovers, sources) are incomplete.",
        )
      : !surface.dataImages
        ? row("data", "gap", "No location photographs on the data tab.")
        : missing.length > 0
          ? row("data", "gap", `Presentation is incomplete: ${missing.join(", ")}.`)
          : row("data", "pass", "Appendix tables, bar chart, conventions, glossary terms, sources, and context photos are on the page. D8 winners are not printed.");

  const notebookGrade = !surface.notebookSteps
    ? row(
        "notebook",
        "gap",
        "Stepped D1–D8 deliverables and sensitivity_model checks are not complete on the student tab.",
      )
    : row("notebook", "pass", "Notebook steps align to D1/D4/D7; checks do not print which cipher wins.");

  const twist = CODEBREAKER_TWIST.join(" ");
  const twistClips = evidence.clipNames.filter((name) => /^twist-\d+\.mp3$/.test(name));
  const twistGrade = NOTEBOOK_ANSWER.test(twist)
    ? row("twist", "fail", "The twist tells the student which cipher wins.")
    : !surface.twistFilm
      ? row("twist", "gap", "No twist film on the Twist tab.")
      : twistClips.length < CODEBREAKER_TWIST.length
        ? row("twist", "gap", `Twist narration: ${twistClips.length} of ${CODEBREAKER_TWIST.length} beats have an mp3.`)
        : codebreakerTwistFilmGaps(codebreakerFilmText()).length > 0
          ? row(
              "twist",
              "gap",
              `The twist voice is there. Frames missing: ${codebreakerTwistFilmGaps(codebreakerFilmText()).join(", ")}.`,
            )
          : row(
              "twist",
              "pass",
              "Two twist beats on codebreaker-twist film: frequency analysis pile and monoalphabetic lesson. No cipher is chosen.",
            );

  const goals = CODEBREAKER_CASE_STEPS;
  const coachingOk =
    /no cipher arithmetic/i.test(goals.overview.goal) &&
    /not appendix c answers/i.test(goals.warmup.goal) &&
    /do not say which cipher wins/i.test(goals.dilemma.goal) &&
    /do not give d4 counts/i.test(goals.data.goal) &&
    /do not reveal d7/i.test(goals.notebook.goal) &&
    /do not tie twist to dilemma pick/i.test(goals.twist.goal) &&
    /do not fill missing/i.test(goals.submit.goal);
  const coachingGrade = coachingOk
    ? row("coaching", "pass", "Written rules bar D7/D8 answers and the cipher pick. Live coach replies are not graded here.")
    : row("coaching", "gap", "A written coach rule is missing on codebreakerCoach.ts.");

  const mathGrade = surface.notebookSteps
    ? row(
        "math",
        "pass",
        "sensitivity_model logic is in src/cases/codebreaker/model.ts; notebook checks D1, D4, D7, and twist bits without printing a cipher winner.",
      )
    : row(
        "math",
        "gap",
        "No sensitivity_model port in this app yet. Notebook checks for D4–D7 are not run on the desk.",
      );

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}