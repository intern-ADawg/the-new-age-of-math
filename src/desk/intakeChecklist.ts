/**
 * The intake path for a case that already exists in the Claude library.
 * Read it, rebuild it on the Driving Age path, then grade and walk it.
 * A row is a pass only from the evidence passed in. A missing walk stays a gap.
 */

import type { ChapterGrade } from "./chapterRubric";
import { caseUsesPhotoFilmBar, photoFilmIntakeStatus, UAT_STORY_FILM_WALK_BAR } from "./caseStoryFilm";
import { caseTermHoverGaps, caseTermHoverStatus } from "./caseTermHovers";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";

export type IntakeStatus = "pass" | "gap" | "not-recorded";

export type IntakeRow = {
  id: string;
  label: string;
  status: IntakeStatus;
  detail: string;
};

export type UatWalk = {
  caseId: string;
  played: boolean;
  note: string;
};

export function intakeGapCount(rows: IntakeRow[]): number {
  return rows.filter((row) => row.status === "gap").length;
}

export function intakeChecklist(input: {
  caseId: string;
  formatBuilt: boolean;
  beats: number;
  clipNames: string[];
  animated: boolean;
  chapters: ChapterGrade[];
  uat: UatWalk | null;
  presentation?: IntakeStatus;
  film?: IntakeStatus;
}): IntakeRow[] {
  const clips = input.clipNames.filter((name) => /^overview-\d+\.mp3$/.test(name));
  const chapterGaps = input.chapters.filter((row) => row.status !== "pass");
  const presentation = input.presentation ?? "not-recorded";
  const filmResolved = photoFilmIntakeStatus(input.caseId);
  const film = input.film ?? filmResolved.status;
  const dilemmaCtx = gradeDilemmaContext(dilemmaContextBundle(input.caseId));
  const termHoverGaps = caseTermHoverGaps(input.caseId);
  const termHovers = caseTermHoverStatus(input.caseId);
  return [
    {
      id: "source",
      label: "Read the library case",
      status: "pass",
      detail: "The published case is read for the rebuild. This desk does not write the library.",
    },
    {
      id: "dilemmaContext",
      label: "Dilemma context and importance",
      status: dilemmaCtx.status,
      detail: dilemmaCtx.detail,
    },
    {
      id: "format",
      label: "Rebuild the seven steps",
      status: input.formatBuilt ? "pass" : "gap",
      detail: input.formatBuilt
        ? "Story, warm-up, dilemma, data, notebook, twist, and submit are in this app."
        : "The seven Driving Age steps are not built in this app.",
    },
    {
      id: "narration",
      label: "Narrate the story",
      status: clips.length >= input.beats && input.beats > 0 ? "pass" : "gap",
      detail:
        clips.length >= input.beats && input.beats > 0
          ? `${clips.length} story beats have an mp3.`
          : `Narration is missing. ${clips.length} of ${input.beats} story beats have an mp3.`,
    },
    {
      id: "animation",
      label: "Animate the story",
      status: input.formatBuilt && input.animated ? "pass" : "gap",
      detail:
        input.formatBuilt && input.animated
          ? "The scenes move while the story plays."
          : "The scenes do not move. A still frame is not the story film.",
    },
    {
      id: "presentation",
      label: "Present the data",
      status: presentation,
      detail:
        presentation === "pass"
          ? "Pictures, formatted tables, term hovers, and source links are on this rebuild."
          : presentation === "gap"
            ? "The next rebuild needs the published pictures, formatted tables, term hovers, and source links."
            : "This case already returned. That bar applies to the next named case.",
    },
    {
      id: "termHovers",
      label: "Hover and link technical terms",
      status: termHovers,
      detail:
        termHovers === "pass"
          ? "Technical terms, jargon, and acronyms have hover definitions and source links."
          : termHovers === "gap"
            ? `Required terms lack a hover or link: ${termHoverGaps.slice(0, 4).join("; ")}.`
            : "Term-hover QA is not recorded for this id.",
    },
    {
      id: "film",
      label: "Film the places",
      status: film,
      detail:
        film === "pass"
          ? filmResolved.detail
          : film === "gap"
            ? filmResolved.status === "gap"
              ? filmResolved.detail
              : "The story or the twist is still a card. Both films need the real places and the published facts."
            : filmResolved.detail,
    },
    {
      id: "chapters",
      label: "Grade the chapters",
      status: input.chapters.length === 0 ? "not-recorded" : chapterGaps.length === 0 ? "pass" : "gap",
      detail:
        input.chapters.length === 0
          ? "No chapter grade is stored."
          : chapterGaps.length === 0
            ? "Every chapter row passed on this case's evidence."
            : `${chapterGaps.length} chapter rows are not a pass.`,
    },
    {
      id: "uat",
      label: "Walk the story in the browser",
      status: input.uat?.played ? "pass" : "gap",
      detail: input.uat?.played
        ? input.uat.note
        : caseUsesPhotoFilmBar(input.caseId)
          ? `No browser walk is recorded. ${UAT_STORY_FILM_WALK_BAR}`
          : "No browser walk is recorded. A file on disk is not a walk.",
    },
  ];
}
