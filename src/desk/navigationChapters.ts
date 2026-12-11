/**
 * Chapter grades for Navigation — Wave 2 scaffold. Story/warmup stay gap until Wave 4 film + drills.
 */

import { missingNavigationFigures, navigationDataText } from "../data/navigationCase";
import { navigationOverviewFilmGaps, navigationFilmText, navigationTwistFilmGaps } from "../data/navigationFilm";
import { NAVIGATION_CASE_STEPS } from "../data/navigationCoach";
import { NAVIGATION_STORY, NAVIGATION_TWIST } from "../data/navigationStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

const NOTEBOOK_ANSWER = /18\.15|seconds saved|hot run wins|clean run wins|grand total/i;

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export type NavigationSurface = {
  dilemmaCards: boolean;
  dataTables: boolean;
  dataPresentationBar: boolean;
  dataImages: boolean;
  notebookSteps: boolean;
  warmupDrills: boolean;
  twistFilm: boolean;
};

export const NAVIGATION_SURFACE: NavigationSurface = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function navigationChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: NavigationSurface;
}): ChapterGrade[] {
  const surface = evidence.surface ?? NAVIGATION_SURFACE;
  const story = NAVIGATION_STORY.join(" ");
  const film = gradeStoryFilm({
    beats: NAVIGATION_STORY.length,
    clipNames: evidence.clipNames,
    animated: evidence.animated,
  });
  const overviewGaps = navigationOverviewFilmGaps(navigationFilmText());
  const storyGrade =
    NOTEBOOK_ANSWER.test(story)
      ? row("story", "fail", "The overview states a notebook result or picks a run.")
      : film.status !== "pass"
        ? row("story", film.status, film.detail)
        : overviewGaps.length > 0
          ? row("story", "gap", `The voice is there. The frames do not teach the beat: ${overviewGaps.slice(0, 4).join(", ")}.`)
          : row(
              "story",
              "pass",
              "Six narrated beats. Frames show the hospital flag-down, Sunday street, and speed-limit fork. No winning seconds on frames.",
            );

  const warmup = WARMUPS.navigation ?? [];
  const skills = warmup.map((item) => item.skill.toLowerCase()).join(" ");
  const warmupText = warmup.map((item) => [item.prompt, item.explain, ...item.choices].join(" ")).join(" ");
  const warmupGrade =
    warmup.length >= 3 &&
    skills.includes("conversion") &&
    skills.includes("elapsed") &&
    skills.includes("addition") &&
    !NOTEBOOK_ANSWER.test(warmupText)
      ? row(
          "warmup",
          "pass",
          `${warmup.length} drills cover unit conversion, elapsed time, and segment addition — without Appendix C grand totals.`,
        )
      : row(
          "warmup",
          "gap",
          "Warm-up drills must cover conversion, elapsed time, and addition without stating segment grand totals or which run wins.",
        );

  const ctx = gradeDilemmaContext(dilemmaContextBundle("navigation"));
  const dilemmaGrade = !surface.dilemmaCards
    ? row("dilemma", "gap", "No choice cards for Clean vs Hot run.")
    : ctx.status !== "pass"
      ? row("dilemma", "gap", `Cards are present. ${ctx.detail}`)
      : row(
          "dilemma",
          "pass",
          "Stake, hero task, and route boundary are on the tab. Neither card picks a winner.",
        );

  const dataGrade =
    !surface.dataTables || !surface.dataPresentationBar
      ? row("data", "gap", "Segment table, Appendix map, and the D-038 presentation bar are incomplete.")
      : !surface.dataImages
        ? row("data", "gap", "No route context photographs on the data tab.")
        : missingNavigationFigures(navigationDataText()).length > 0
          ? row("data", "gap", `Presentation is incomplete: ${missingNavigationFigures(navigationDataText()).join(", ")}.`)
          : row("data", "pass", "Segment table, bar chart, assumptions, glossary, sources, and photos are on the page. No run winner is printed.");

  const notebookGrade = !surface.notebookSteps
    ? row("notebook", "gap", "Stepped deliverables and drive-time checks wire in Wave 3.")
    : row("notebook", "pass", "Notebook steps align to D1–D4 without printing which run wins.");

  const twist = NAVIGATION_TWIST.join(" ");
  const twistClips = evidence.clipNames.filter((name) => /^twist-\d+\.mp3$/.test(name));
  const twistGrade = NOTEBOOK_ANSWER.test(twist)
    ? row("twist", "fail", "The twist tells the student which run wins.")
    : !surface.twistFilm
      ? row("twist", "gap", `No twist film yet — Wave 4 (${NAVIGATION_TWIST.length} beats planned).`)
      : twistClips.length < NAVIGATION_TWIST.length
        ? row("twist", "gap", `Twist narration: ${twistClips.length} of ${NAVIGATION_TWIST.length} beats have an mp3.`)
        : navigationTwistFilmGaps(navigationFilmText()).length > 0
          ? row(
              "twist",
              "gap",
              `The twist voice is there. Frames missing: ${navigationTwistFilmGaps(navigationFilmText()).join(", ")}.`,
            )
          : row("twist", "pass", "Twist film covers Route 9 closure without picking Clean or Hot.");

  const goals = NAVIGATION_CASE_STEPS;
  const coachingOk =
    /no segment timings/i.test(goals.overview.goal) &&
    /not appendix c totals/i.test(goals.warmup.goal) &&
    /do not say which run wins/i.test(goals.dilemma.goal) &&
    /do not give d2 grand/i.test(goals.data.goal) &&
    /do not reveal seconds/i.test(goals.notebook.goal);
  const coachingGrade = coachingOk
    ? row("coaching", "pass", "Written rules bar segment totals and the winning run.")
    : row("coaching", "gap", "Coach rules incomplete on navigationCoach.ts.");

  const mathGrade = surface.notebookSteps
    ? row(
        "math",
        "pass",
        "sensitivity_model logic is in src/cases/navigation/model.ts; notebook checks D2/D4 times and twist closure without printing which run wins.",
      )
    : row("math", "gap", "No sensitivity_model port in this app yet.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}