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
import { actonPresentationGaps } from "../data/actonCase";
import { atcPresentationGaps } from "../data/atcCase";
import { codebreakerPresentationGaps } from "../data/codebreakerCase";
import { coldChainPresentationGaps } from "../data/coldChainCase";
import { navigationPresentationGaps } from "../data/navigationCase";
import { intakeChecklist, intakeGapCount, type IntakeRow } from "./intakeChecklist";
import { uatWalk } from "./uatWalk";
import { ATC_STORY, ATC_TWIST } from "../data/atcStory";
import { ACTON_STORY, ACTON_TWIST } from "../data/actonStory";
import { COACH_STORY, COACH_TWIST } from "../data/coachStory";
import { CODEBREAKER_STORY, CODEBREAKER_TWIST } from "../data/codebreakerStory";
import { COLD_CHAIN_STORY, COLD_CHAIN_TWIST } from "../data/coldChainStory";
import { NAVIGATION_STORY, NAVIGATION_TWIST } from "../data/navigationStory";
import { OVERVIEW_PARAS, TWIST_PARAS } from "../data/drivingAgeStory";

const ANIMATED_CASES = new Set([
  "a-coachs-dilemma",
  "air-traffic-controller",
  "acton-survey",
  "codebreaker",
  "cold-chain",
  "navigation",
  "driving-age",
]);

export function storyBeatsForCase(caseId: string): number {
  if (caseId === "a-coachs-dilemma") return COACH_STORY.length;
  if (caseId === "air-traffic-controller") return ATC_STORY.length;
  if (caseId === "acton-survey") return ACTON_STORY.length;
  if (caseId === "codebreaker") return CODEBREAKER_STORY.length;
  if (caseId === "cold-chain") return COLD_CHAIN_STORY.length;
  if (caseId === "navigation") return NAVIGATION_STORY.length;
  if (caseId === "driving-age") return OVERVIEW_PARAS.length;
  return 0;
}

export function presentationStatus(caseId: string): "pass" | "gap" | "not-recorded" {
  if (caseId === "air-traffic-controller") return atcPresentationGaps().length === 0 ? "pass" : "gap";
  if (caseId === "driving-age" || caseId === "a-coachs-dilemma") return "not-recorded";
  if (caseId === "acton-survey") return actonPresentationGaps().length === 0 ? "pass" : "gap";
  if (caseId === "codebreaker") return codebreakerPresentationGaps().length === 0 ? "pass" : "gap";
  if (caseId === "cold-chain") return coldChainPresentationGaps().length === 0 ? "pass" : "gap";
  if (caseId === "navigation") return navigationPresentationGaps().length === 0 ? "pass" : "gap";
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