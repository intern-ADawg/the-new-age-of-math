/**
 * Shared bar for case story + twist films (photo film skill).
 * Desk tests and intake read this file; keep it aligned with .cursor/skills/case-story-film.
 */

import { atcPlaceGaps, atcTwistGaps, atcTwistText, atcFigureText } from "../components/film/atcFigures";
import { actonPhotoFilmGaps } from "../data/actonFilm";
import { airplaneManufacturerPhotoFilmGaps } from "../data/airplaneManufacturerFilm";
import { codebreakerPhotoFilmGaps } from "../data/codebreakerFilm";
import { coldChainPhotoFilmGaps } from "../data/coldChainFilm";
import { coachPhotoFilmGaps } from "../data/coachFilm";
import { electoralCollegePhotoFilmGaps } from "../data/electoralCollegeFilm";
import { familyTripPhotoFilmGaps } from "../data/familyTripFilm";
import { gerrymanderingPhotoFilmGaps } from "../data/gerrymanderingFilm";
import { navigationPhotoFilmGaps } from "../data/navigationFilm";
import { roboticsEngineerPhotoFilmGaps } from "../data/roboticsEngineerFilm";
import { wildfirePhotoFilmGaps } from "../data/wildfireFilm";
import { payroll20PhotoFilmGaps } from "../data/payroll20Film";
import { nuclearWastePhotoFilmGaps } from "../data/nuclearWasteFilm";
import { housePlansPhotoFilmGaps } from "../data/housePlansFilm";
import { travelPlannerPhotoFilmGaps } from "../data/travelPlannerFilm";
import { cinemaPhotoFilmGaps } from "../data/cinemaFilm";
import type { IntakeStatus } from "./intakeChecklist";

export type PhotoFilmCaseId =
  | "a-coachs-dilemma"
  | "air-traffic-controller"
  | "acton-survey"
  | "codebreaker"
  | "cold-chain"
  | "navigation"
  | "robotics-engineer"
  | "airplane-manufacturer"
  | "electoral-college"
  | "gerrymandering"
  | "family-trip"
  | "wildfire"
  | "payroll-2-0"
  | "nuclear-waste"
  | "house-plans"
  | "travel-planner"
  | "cinema";

export function caseUsesPhotoFilmBar(caseId: string): caseId is PhotoFilmCaseId {
  return (
    caseId === "a-coachs-dilemma" ||
    caseId === "air-traffic-controller" ||
    caseId === "acton-survey" ||
    caseId === "codebreaker" ||
    caseId === "cold-chain" ||
    caseId === "navigation" ||
    caseId === "robotics-engineer" ||
    caseId === "airplane-manufacturer" ||
    caseId === "electoral-college" ||
    caseId === "gerrymandering" ||
    caseId === "family-trip" ||
    caseId === "wildfire" ||
    caseId === "payroll-2-0" ||
    caseId === "nuclear-waste" ||
    caseId === "house-plans" ||
    caseId === "travel-planner" ||
    caseId === "cinema"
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
  if (caseId === "robotics-engineer") {
    return roboticsEngineerPhotoFilmGaps();
  }
  if (caseId === "airplane-manufacturer") {
    return airplaneManufacturerPhotoFilmGaps();
  }
  if (caseId === "electoral-college") {
    return electoralCollegePhotoFilmGaps();
  }
  if (caseId === "gerrymandering") {
    return gerrymanderingPhotoFilmGaps();
  }
  if (caseId === "family-trip") {
    return familyTripPhotoFilmGaps();
  }
  if (caseId === "wildfire") {
    return wildfirePhotoFilmGaps();
  }
  if (caseId === "payroll-2-0") {
    return payroll20PhotoFilmGaps();
  }
  if (caseId === "nuclear-waste") {
    return nuclearWastePhotoFilmGaps();
  }
  if (caseId === "house-plans") {
    return housePlansPhotoFilmGaps();
  }
  if (caseId === "travel-planner") {
    return travelPlannerPhotoFilmGaps();
  }
  if (caseId === "cinema") {
    return cinemaPhotoFilmGaps();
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