/**
 * Chapter rows the review can show. A row is a pass only when the chapter
 * rubric returns pass. A case with no grader result stays not recorded.
 */

import { gradeChapters, type ChapterGrade } from "./chapterRubric";
import { drivingAgeEvidence } from "./drivingAgeChapterEvidence";

export type { ChapterGrade, ChapterStatus } from "./chapterRubric";

export function chapterChecks(caseId?: string): ChapterGrade[] {
  if (caseId === "driving-age") return gradeChapters(drivingAgeEvidence());
  return gradeChapters(null);
}
