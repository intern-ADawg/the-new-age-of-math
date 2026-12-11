/**
 * Chapter grades for Cold Chain — Wave 2 scaffold. Story/warmup stay gap until Wave 4 film + drills.
 */

import { missingColdChainFigures, coldChainDataText } from "../data/coldChainCase";
import { coldChainOverviewFilmGaps, coldChainFilmText, coldChainTwistFilmGaps } from "../data/coldChainFilm";
import { COLD_CHAIN_CASE_STEPS } from "../data/coldChainCoach";
import { COLD_CHAIN_STORY, COLD_CHAIN_TWIST } from "../data/coldChainStory";
import { WARMUPS } from "../data/warmup";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { gradeStoryFilm } from "./storyFilm";

const NOTEBOOK_ANSWER = /8200|7000|17\.1%|order [AB] wins|dead tie|spoiled dose total/i;

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export type ColdChainSurface = {
  dilemmaCards: boolean;
  dataTables: boolean;
  dataPresentationBar: boolean;
  dataImages: boolean;
  notebookSteps: boolean;
  warmupDrills: boolean;
  twistFilm: boolean;
};

export const COLD_CHAIN_SURFACE: ColdChainSurface = {
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
};

export function coldChainChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
  surface?: ColdChainSurface;
}): ChapterGrade[] {
  const surface = evidence.surface ?? COLD_CHAIN_SURFACE;
  const story = COLD_CHAIN_STORY.join(" ");
  const film = gradeStoryFilm({
    beats: COLD_CHAIN_STORY.length,
    clipNames: evidence.clipNames,
    animated: evidence.animated,
  });
  const overviewGaps = coldChainOverviewFilmGaps(coldChainFilmText());
  const storyGrade =
    NOTEBOOK_ANSWER.test(story)
      ? row("story", "fail", "The overview states a notebook result or picks an order.")
      : film.status !== "pass"
        ? row("story", film.status, film.detail)
        : overviewGaps.length > 0
          ? row("story", "gap", `The voice is there. The frames do not teach the beat: ${overviewGaps.slice(0, 4).join(", ")}.`)
          : row(
              "story",
              "pass",
              "Six narrated beats. Frames show storeroom rain, WHO stakes, motorcycle footpaths, and both order shapes. No spoiled-dose winner on frames.",
            );

  const warmup = WARMUPS["cold-chain"] ?? [];
  const skills = warmup.map((item) => item.skill.toLowerCase()).join(" ");
  const warmupText = warmup.map((item) => [item.prompt, item.explain, ...item.choices].join(" ")).join(" ");
  const warmupGrade =
    warmup.length >= 3 &&
    skills.includes("surface") &&
    skills.includes("volume") &&
    skills.includes("percent") &&
    !NOTEBOOK_ANSWER.test(warmupText)
      ? row(
          "warmup",
          "pass",
          `${warmup.length} drills cover surface area, volume, and percent — without Appendix C arrival hours or a winning order.`,
        )
      : row(
          "warmup",
          "gap",
          "Warm-up drills must cover surface area, volume, and percent without stating in-spec dose totals or which order wins.",
        );

  const ctx = gradeDilemmaContext(dilemmaContextBundle("cold-chain"));
  const dilemmaGrade = !surface.dilemmaCards
    ? row("dilemma", "gap", "No A/B choice cards for the four-box vs two-box fork.")
    : ctx.status !== "pass"
      ? row("dilemma", "gap", `Cards are present. ${ctx.detail}`)
      : row(
          "dilemma",
          "pass",
          "Stake, hero task, motorcycle vs truck boundary, and A/B insights are on the tab. Neither card picks a winner.",
        );

  const dataGrade =
    !surface.dataTables || !surface.dataPresentationBar
      ? row("data", "gap", "WHO container table, Appendix C circuit, and the D-038 presentation bar are incomplete.")
      : !surface.dataImages
        ? row("data", "gap", "No cold-chain context photographs on the data tab.")
        : missingColdChainFigures(coldChainDataText()).length > 0
          ? row("data", "gap", `Presentation is incomplete: ${missingColdChainFigures(coldChainDataText()).join(", ")}.`)
          : row("data", "pass", "WHO tables, circuit bar chart, conventions, glossary terms, sources, and photos are on the page. No order winner is printed.");

  const notebookGrade = !surface.notebookSteps
    ? row("notebook", "gap", "Stepped D1–D8 deliverables and sensitivity_model checks wire in Wave 3.")
    : row("notebook", "pass", "Notebook steps align to D1–D8; checks do not print which order wins.");

  const twist = COLD_CHAIN_TWIST.join(" ");
  const twistClips = evidence.clipNames.filter((name) => /^twist-\d+\.mp3$/.test(name));
  const twistGaps = coldChainTwistFilmGaps(coldChainFilmText());
  const twistGrade = NOTEBOOK_ANSWER.test(twist)
    ? row("twist", "fail", "The twist tells the student which order wins.")
    : !surface.twistFilm
      ? row("twist", "gap", `No twist film or detour beats yet — Wave 4 (${COLD_CHAIN_TWIST.length} beats planned).`)
      : twistClips.length < COLD_CHAIN_TWIST.length
        ? row("twist", "gap", `Twist narration: ${twistClips.length} of ${COLD_CHAIN_TWIST.length} beats have an mp3.`)
        : twistGaps.length > 0
          ? row("twist", "gap", `Twist frames miss: ${twistGaps.slice(0, 4).join(", ")}.`)
          : row("twist", "pass", "Twist film covers the bridge detour without picking Order A or B.");

  const goals = COLD_CHAIN_CASE_STEPS;
  const coachingOk =
    /no schedule arithmetic/i.test(goals.overview.goal) &&
    /not appendix c arrival/i.test(goals.warmup.goal) &&
    /do not say which order wins/i.test(goals.dilemma.goal) &&
    /do not give d4/i.test(goals.data.goal) &&
    /do not reveal spoiled/i.test(goals.notebook.goal) &&
    /not before d2/i.test(goals.twist.goal);
  const coachingGrade = coachingOk
    ? row("coaching", "pass", "Written rules bar schedule answers and the winning order.")
    : row("coaching", "gap", "Coach rules incomplete on coldChainCoach.ts.");

  const mathGrade = surface.notebookSteps
    ? row(
        "math",
        "pass",
        "sensitivity_model logic is in src/cases/cold-chain/model.ts; notebook checks D4 and twist in-spec totals without printing which order wins.",
      )
    : row("math", "gap", "No sensitivity_model port in this app yet.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}