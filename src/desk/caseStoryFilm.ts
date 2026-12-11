/**
 * Shared bar for case story + twist films (photo film skill).
 * Desk tests and intake read this file; keep it aligned with .cursor/skills/case-story-film.
 */

import { atcPlaceGaps, atcTwistGaps, atcTwistText, atcFigureText } from "../components/film/atcFigures";
import { actonPhotoFilmGaps } from "../data/actonFilm";
import { codebreakerPhotoFilmGaps } from "../data/codebreakerFilm";
import { coldChainPhotoFilmGaps } from "../data/coldChainFilm";
import { coachPhotoFilmGaps } from "../data/coachFilm";
import { navigationPhotoFilmGaps } from "../data/navigationFilm";
import type { IntakeStatus } from "./intakeChecklist";

export type PhotoFilmCaseId =
  | "a-coachs-dilemma"
  | "air-traffic-controller"
  | "acton-survey"
  | "codebreaker"
  | "cold-chain"
  | "navigation";

export function caseUsesPhotoFilmBar(caseId: string): caseId is PhotoFilmCaseId {
  return (
    caseId === "a-coachs-dilemma" ||
    caseId === "air-traffic-controller" ||
    caseId === "acton-survey" ||
    caseId === "codebreaker" ||
    caseId === "cold-chain" ||
    caseId === "navigation"
  );
}

/** Browser UAT must confirm these in addition to a playing mp3 (D-034, D-041, photo film skill). */
export const UAT_STORY_FILM_WALK_BAR =
  "Walk: play story beat 0 (voice runs, frame is photo or credited illustration with teaching lines, motion visible). Exercise Previous, Next, and speed. Open twist film — separate frames from overview (coach-twist, atc-twist, acton-twist, or codebreaker-twist). Confirm no notebook answer on any frame.";

export function photoFilmGaps(caseId: string): string[] {
  if (caseId === "air-traffic-controller") {
    return [...atcPlaceGaps(atcFigureText()), ...atcTwistGaps(atcTwistText())];
  }
  if (caseId === "a-coachs-dilemma") {
    return coachPhotoFilmGaps();
  }
  if (caseId === "acton-survey") {
    return actonPhotoFilmGaps();
  }
  if (caseId === "codebreaker") {
    return codebreakerPhotoFilmGaps();
  }
  if (caseId === "cold-chain") {
    return coldChainPhotoFilmGaps();
  }
  if (caseId === "navigation") {
    return navigationPhotoFilmGaps();
  }
  return [];
}

export function photoFilmIntakeStatus(caseId: string): { status: IntakeStatus; detail: string } {
  if (caseId === "driving-age") {
    return {
      status: "not-recorded",
      detail: "This case already returned. That bar applies to the next named case.",
    };
  }
  if (!caseUsesPhotoFilmBar(caseId)) {
    return {
      status: "gap",
      detail: "The story or the twist is still a card. Both films need the real places and the published facts.",
    };
  }
  const gaps = photoFilmGaps(caseId);
  if (gaps.length === 0) {
    return {
      status: "pass",
      detail:
        "The story and the twist show credited photographs or illustrations, teaching lines on every beat, a separate twist film, and no beat reuses the same full-frame still (D-055).",
    };
  }
  return {
    status: "gap",
    detail: `Photo film is incomplete: ${gaps.slice(0, 4).join(", ")}${gaps.length > 4 ? ` (+${gaps.length - 4} more)` : ""}.`,
  };
}