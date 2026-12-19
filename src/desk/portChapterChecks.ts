/** Wave 0–2 port cases — shared chapter check dispatch for desk intake. */

import { airplaneManufacturerChapterChecks } from "./airplaneManufacturerChapters";
import { electoralCollegeChapterChecks } from "./electoralCollegeChapters";
import { familyTripChapterChecks } from "./familyTripChapters";
import { gerrymanderingChapterChecks } from "./gerrymanderingChapters";
import { roboticsEngineerChapterChecks } from "./roboticsEngineerChapters";
import { wildfireChapterChecks } from "./wildfireChapters";
import { payroll20ChapterChecks } from "./payroll20Chapters";
import { nuclearWasteChapterChecks } from "./nuclearWasteChapters";
import { housePlansChapterChecks } from "./housePlansChapters";
import { travelPlannerChapterChecks } from "./travelPlannerChapters";
import { cinemaChapterChecks } from "./cinemaChapters";
import type { ChapterGrade } from "./chapterRubric";

const PORT_CASE_IDS = new Set([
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

type Evidence = { clipNames: string[]; animated: boolean };

const BY_ID: Record<string, (evidence: Evidence) => ChapterGrade[]> = {
  "robotics-engineer": roboticsEngineerChapterChecks,
  "airplane-manufacturer": airplaneManufacturerChapterChecks,
  "electoral-college": electoralCollegeChapterChecks,
  gerrymandering: gerrymanderingChapterChecks,
  "family-trip": familyTripChapterChecks,
  wildfire: wildfireChapterChecks,
  "payroll-2-0": payroll20ChapterChecks,
  "nuclear-waste": nuclearWasteChapterChecks,
  "house-plans": housePlansChapterChecks,
  "travel-planner": travelPlannerChapterChecks,
  cinema: cinemaChapterChecks,
};

export function isPortWaveScaffoldCaseId(caseId: string): boolean {
  return PORT_CASE_IDS.has(caseId);
}

export function portChapterChecks(caseId: string, evidence: Evidence): ChapterGrade[] | null {
  const fn = BY_ID[caseId];
  return fn ? fn(evidence) : null;
}