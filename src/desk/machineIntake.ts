/**
 * Machine intake evidence for desk sign-off gate (D-056, MB2-14).
 * Shared by desk UI, tests, and server review save (via tsx).
 */

import { hasDrivingAgeFormat } from "./builtFormat";
import { chapterChecks } from "./chapterChecks";
import { actonChapterChecks } from "./actonChapters";
import { atcChapterChecks } from "./atcChapters";
import { coachChapterChecks } from "./coachChapters";
import { codebreakerChapterChecks } from "./codebreakerChapters";
import { coldChainChapterChecks } from "./coldChainChapters";
import { navigationChapterChecks } from "./navigationChapters";
import { portChapterChecks } from "./portChapterChecks";
import { actonPresentationGaps } from "../data/actonCase";
import { airplaneManufacturerPresentationGaps } from "../data/airplaneManufacturerCase";
import { atcPresentationGaps } from "../data/atcCase";
import { codebreakerPresentationGaps } from "../data/codebreakerCase";
import { coldChainPresentationGaps } from "../data/coldChainCase";
import { electoralCollegePresentationGaps } from "../data/electoralCollegeCase";
import { familyTripPresentationGaps } from "../data/familyTripCase";
import { gerrymanderingPresentationGaps } from "../data/gerrymanderingCase";
import { navigationPresentationGaps } from "../data/navigationCase";
import { roboticsEngineerPresentationGaps } from "../data/roboticsEngineerCase";
import { wildfirePresentationGaps } from "../data/wildfireCase";
import { payroll20PresentationGaps } from "../data/payroll20Case";
import { nuclearWastePresentationGaps } from "../data/nuclearWasteCase";
import { housePlansPresentationGaps } from "../data/housePlansCase";
import { travelPlannerPresentationGaps } from "../data/travelPlannerCase";
import { cinemaPresentationGaps } from "../data/cinemaCase";
import { caseTermHoverGaps } from "./caseTermHovers";
import { intakeChecklist, intakeGapCount, type IntakeRow } from "./intakeChecklist";
import { uatWalk } from "./uatWalk";
import { ATC_STORY } from "../data/atcStory";
import { ACTON_STORY } from "../data/actonStory";
import { COACH_STORY } from "../data/coachStory";
import { CODEBREAKER_STORY } from "../data/codebreakerStory";
import { COLD_CHAIN_STORY } from "../data/coldChainStory";
import { NAVIGATION_STORY } from "../data/navigationStory";
import { OVERVIEW_PARAS } from "../data/drivingAgeStory";
import { ROBOTICS_ENGINEER_STORY } from "../data/roboticsEngineerStory";
import { AIRPLANE_MANUFACTURER_STORY } from "../data/airplaneManufacturerStory";
import { ELECTORAL_COLLEGE_STORY } from "../data/electoralCollegeStory";
import { GERRYMANDERING_STORY } from "../data/gerrymanderingStory";
import { FAMILY_TRIP_STORY } from "../data/familyTripStory";
import { WILDFIRE_STORY } from "../data/wildfireStory";
import { PAYROLL_2_0_STORY } from "../data/payroll20Story";
import { NUCLEAR_WASTE_STORY } from "../data/nuclearWasteStory";
import { HOUSE_PLANS_STORY } from "../data/housePlansStory";
import { TRAVEL_PLANNER_STORY } from "../data/travelPlannerStory";
import { CINEMA_STORY } from "../data/cinemaStory";

const ANIMATED_CASES = new Set([
  "a-coachs-dilemma",
  "air-traffic-controller",
  "acton-survey",
  "codebreaker",
  "cold-chain",
  "navigation",
  "driving-age",
  "robotics-engineer",
  "airplane-manufacturer",
  "electoral-college",
  "gerrymandering",
  "family-trip",
  "wildfire",
  "payroll-2-0",
  "nuclear-waste",
  "house-plans",
  "travel-planner",
  "cinema",
]);

export function storyBeatsForCase(caseId: string): number {
  if (caseId === "a-coachs-dilemma") return COACH_STORY.length;
  if (caseId === "air-traffic-controller") return ATC_STORY.length;
  if (caseId === "acton-survey") return ACTON_STORY.length;
  if (caseId === "codebreaker") return CODEBREAKER_STORY.length;
  if (caseId === "cold-chain") return COLD_CHAIN_STORY.length;
  if (caseId === "navigation") return NAVIGATION_STORY.length;
  if (caseId === "driving-age") return OVERVIEW_PARAS.length;
  if (caseId === "robotics-engineer") return ROBOTICS_ENGINEER_STORY.length;
  if (caseId === "airplane-manufacturer") return AIRPLANE_MANUFACTURER_STORY.length;
  if (caseId === "electoral-college") return ELECTORAL_COLLEGE_STORY.length;
  if (caseId === "gerrymandering") return GERRYMANDERING_STORY.length;
  if (caseId === "family-trip") return FAMILY_TRIP_STORY.length;
  if (caseId === "wildfire") return WILDFIRE_STORY.length;
  if (caseId === "payroll-2-0") return PAYROLL_2_0_STORY.length;
  if (caseId === "nuclear-waste") return NUCLEAR_WASTE_STORY.length;
  if (caseId === "house-plans") return HOUSE_PLANS_STORY.length;
  if (caseId === "travel-planner") return TRAVEL_PLANNER_STORY.length;
  if (caseId === "cinema") return CINEMA_STORY.length;
  return 0;
}

export function presentationStatus(caseId: string): "pass" | "gap" | "not-recorded" {
  const termGaps = caseTermHoverGaps(caseId);
  const withTerms = (status: "pass" | "gap" | "not-recorded"): "pass" | "gap" | "not-recorded" => {
    if (status === "not-recorded") return status;
    if (termGaps.length > 0) return "gap";
    return status;
  };
  if (caseId === "air-traffic-controller") return withTerms(atcPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "driving-age" || caseId === "a-coachs-dilemma") return "not-recorded";
  if (caseId === "acton-survey") return withTerms(actonPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "codebreaker") return withTerms(codebreakerPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "cold-chain") return withTerms(coldChainPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "navigation") return withTerms(navigationPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "robotics-engineer") return withTerms(roboticsEngineerPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "airplane-manufacturer") return withTerms(airplaneManufacturerPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "electoral-college") return withTerms(electoralCollegePresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "gerrymandering") return withTerms(gerrymanderingPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "family-trip") return withTerms(familyTripPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "wildfire") return withTerms(wildfirePresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "payroll-2-0") return withTerms(payroll20PresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "nuclear-waste") return withTerms(nuclearWastePresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "house-plans") return withTerms(housePlansPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "travel-planner") return withTerms(travelPlannerPresentationGaps().length === 0 ? "pass" : "gap");
  if (caseId === "cinema") return withTerms(cinemaPresentationGaps().length === 0 ? "pass" : "gap");
  return "gap";
}

export function chaptersForDeskCase(caseId: string, clipNames: string[]): ReturnType<typeof chapterChecks> {
  const animated = ANIMATED_CASES.has(caseId);
  if (caseId === "driving-age") return chapterChecks(caseId);
  if (caseId === "a-coachs-dilemma") return coachChapterChecks({ clipNames, animated });
  if (caseId === "air-traffic-controller") return atcChapterChecks({ clipNames, animated });
  if (caseId === "acton-survey") return actonChapterChecks({ clipNames, animated });
  if (caseId === "codebreaker") return codebreakerChapterChecks({ clipNames, animated });
  if (caseId === "cold-chain") return coldChainChapterChecks({ clipNames, animated });
  if (caseId === "navigation") return navigationChapterChecks({ clipNames, animated });
  const port = portChapterChecks(caseId, { clipNames, animated });
  if (port) return port;
  return [];
}

export function machineIntakeRows(caseId: string, clipNames: string[]): IntakeRow[] {
  return intakeChecklist({
    caseId,
    formatBuilt: hasDrivingAgeFormat(caseId),
    beats: storyBeatsForCase(caseId),
    clipNames,
    animated: ANIMATED_CASES.has(caseId),
    chapters: chaptersForDeskCase(caseId, clipNames),
    uat: uatWalk(caseId),
    presentation: presentationStatus(caseId),
  });
}

export function machineIntakeGapCount(caseId: string, clipNames: string[]): number {
  return intakeGapCount(machineIntakeRows(caseId, clipNames));
}

export function machineIntakeGreen(caseId: string, clipNames: string[]): boolean {
  return machineIntakeGapCount(caseId, clipNames) === 0;
}

export function machineIntakeAnimated(caseId: string): boolean {
  return ANIMATED_CASES.has(caseId);
}