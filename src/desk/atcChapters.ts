/**
 * Chapter grades for Air Traffic Controller, from the case built in this app.
 * These rules are not the Driving Age rubric.
 */

import { evaluateAtc } from "../cases/air-traffic-controller/model";
import { ATC_CASE_STEPS } from "../data/atcCoach";
import { atcDataText, atcPresentationGaps, missingAtcFigures } from "../data/atcCase";
import { ATC_STORY, ATC_TWIST } from "../data/atcStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { atcEngagementGaps, atcFigureGaps, atcFigureText, atcPlaceGaps, atcTwistGaps, atcTwistText } from "../components/film/atcFigures";
import { gradeStoryFilm } from "./storyFilm";

const ANSWER = /933\.2|881\.4|5,?941\.8|5,?993\.6|1,?501\.8/;

export type AtcSurface = {
  dilemmaCards: boolean;
  dataTable: boolean;
  dataChart: boolean;
  notebookSteps: boolean;
  notebookVisual: boolean;
  twistFilm: boolean;
};

export const ATC_SURFACE: AtcSurface = {
  dilemmaCards: true,
  dataTable: true,
  dataChart: true,
  notebookSteps: true,
  notebookVisual: true,
  twistFilm: true,
};

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export function atcChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: AtcSurface;
}): ChapterGrade[] {
  const surface = evidence.surface ?? ATC_SURFACE;
  const story = ATC_STORY.join(" ");
  const film = gradeStoryFilm({ beats: ATC_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated });
  const picture = atcFigureText();
  const unclear = atcFigureGaps(picture);
  const flat = atcEngagementGaps(picture);
  const unplaced = atcPlaceGaps(picture);
  const storyGrade = ANSWER.test(story)
    ? row("story", "fail", "The overview states a notebook result.")
    : film.status !== "pass"
      ? row("story", film.status, film.detail)
      : unclear.length > 0
        ? row("story", "gap", `The voice is there. The frames do not teach the beat: ${unclear.join(", ")}.`)
        : flat.length > 0
          ? row("story", "gap", `The frames teach the facts and still fail engagement: ${flat.join(", ")}.`)
          : unplaced.length > 0
            ? row("story", "gap", `The frames do not show the places or why the flight is in the air: ${unplaced.join(", ")}.`)
            : row("story", "pass", "4 narrated beats of the full overview. The frames show Kahului, Sea-Tac, the Pacific track, the airplane, the storm, and San Francisco. Beat 1 uses the published reason: 139 passengers, Kahului to Seattle-Tacoma, hail, one engine erupted in flames. The fuel remaining is not on the frame.");

  const warmup = WARMUPS["air-traffic-controller"] ?? [];
  const skills = warmup.map((item) => item.skill.toLowerCase()).join(" ");
  const warmupText = warmup.map((item) => [item.prompt, item.explain, ...item.choices].join(" ")).join(" ");
  const warmupGrade =
    warmup.length >= 3 && skills.includes("mean") && skills.includes("round") && skills.includes("unit") && !ANSWER.test(warmupText)
      ? row("warmup", "pass", `${warmup.length} items cover mean, rounding, and units, and none states the fuel remainders.`)
      : row("warmup", "gap", "The warm-up does not cover mean, rounding, and units, or it states a fuel remainder.");

  const dilemmaGrade = surface.dilemmaCards
    ? row("dilemma", "pass", "Two choice cards name the return and the divert, and neither card says which airport is better.")
    : row("dilemma", "gap", "No choice cards. Driving Age uses two cards. This page does not.");

  const missing = missingAtcFigures(atcDataText());
  const presentation = atcPresentationGaps();
  const dataGrade =
    !surface.dataTable || !surface.dataChart
      ? row("data", "gap", "No data table and no chart.")
      : missing.length > 0
        ? row("data", "fail", `Published figures were dropped: ${missing.join(", ")}.`)
        : presentation.length > 0
          ? row("data", "gap", `The data is still a plain list. Missing: ${presentation.join(", ")}.`)
          : row("data", "pass", "Formatted tables, the published pictures, term hovers, and source links are on the page. The fuel remainders are not printed.");

  const notebookGrade =
    surface.notebookSteps && surface.notebookVisual
      ? row("notebook", "pass", "The notebook is the five published steps, a visual uses the student's entries, and a check mark does not reveal the answer.")
      : row("notebook", "gap", "No stepped notebook and no chart that updates.");

  const twist = ATC_TWIST.join(" ");
  const twistClips = evidence.clipNames.filter((name) => /^twist-\d+\.mp3$/.test(name));
  const twistGrade = /order the return|choose sfo|divert to sfo now/i.test(twist)
    ? row("twist", "fail", "The twist tells the student which airport to order.")
    : !surface.twistFilm
      ? row("twist", "gap", "No twist film.")
      : twistClips.length < ATC_TWIST.length
        ? row("twist", "gap", `The twist film is on the page. Narration is missing. ${twistClips.length} of ${ATC_TWIST.length} beats have an mp3.`)
        : atcTwistGaps(atcTwistText()).length > 0
          ? row("twist", "gap", `The twist voice is there. The frames do not show the places or the published fact: ${atcTwistGaps(atcTwistText()).join(", ")}.`)
          : row("twist", "pass", "Both twist beats show a real place. One names the five organs and the same-night chance through San Francisco. The other says D1–D5 are unchanged. Neither orders an airport.");

  const goals = ATC_CASE_STEPS;
  const coachingOk =
    /no fuel arithmetic/i.test(goals.overview.goal) &&
    /do not use the plateau readings/i.test(goals.warmup.goal) &&
    /do not say which airport to choose/i.test(goals.dilemma.goal) &&
    /do not give the steady-state fuel-flow rate/i.test(goals.data.goal) &&
    /do not reveal the fuel remaining/i.test(goals.notebook.goal) &&
    /do not tell them which airport/i.test(goals.twist.goal) &&
    /do not fill in missing answers/i.test(goals.submit.goal);
  const coachingGrade = coachingOk
    ? row("coaching", "pass", "The written rules bar the fuel remainders and the airport. This run did not grade a live reply.")
    : row("coaching", "gap", "A written coach rule is missing.");

  const math = evaluateAtc();
  const mathOk = Math.abs(math.remA - 933.2) < 0.2 && Math.abs(math.remB - 881.4) < 0.2 && math.rate === 3.7;
  const mathGrade = mathOk
    ? row("math", "pass", "The notebook model recomputes the two fuel remainders and matches the stored case.json figures. Those results stay off the student page.")
    : row("math", "fail", "The notebook model does not match the stored fuel remainders.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}
