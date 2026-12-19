/**
 * Desk-facing metrics beyond library pipeline totals (D-022, D-048).
 */

import { isPortInProgressCaseId } from "../lib/shippedCases";
import { caseTermHoverGaps, caseTermHoverStatus } from "./caseTermHovers";
import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";
import { hasDrivingAgeFormat } from "./builtFormat";
import { uatWalk } from "./uatWalk";

export type DeskMetricRow = {
  id: string;
  label: string;
  value: string;
  status: "pass" | "gap" | "not-recorded";
  title: string;
  body: string;
};

export function dilemmaContextMetric(caseId: string): DeskMetricRow {
  const grade = gradeDilemmaContext(dilemmaContextBundle(caseId));
  const value =
    grade.status === "pass" ? "Pass" : grade.status === "gap" ? "Gap" : "—";
  return {
    id: "dilemma-context",
    label: "dilemma context",
    value,
    status: grade.status,
    title: "Dilemma context",
    body: `${grade.detail} Criteria: principal stake; hero task; what the Hero does not decide; option insights; why the math matters. See dilemmaContextBundles.ts for filed copy.`,
  };
}

export function termHoverMetric(caseId: string): DeskMetricRow {
  const status = caseTermHoverStatus(caseId);
  const gaps = caseTermHoverGaps(caseId);
  const value = status === "pass" ? "Pass" : status === "gap" ? "Gap" : "—";
  return {
    id: "term-hovers",
    label: "term hovers",
    value,
    status,
    title: "Term hovers",
    body:
      status === "pass"
        ? "Required technical terms on the data tab have hover definitions and HTTPS links."
        : status === "gap"
          ? `Missing hover or link: ${gaps.slice(0, 4).join("; ")}.`
          : "Term-hover QA is not recorded for this id.",
  };
}

export function uatWalkMetric(caseId: string): DeskMetricRow {
  const walk = uatWalk(caseId);
  const status: DeskMetricRow["status"] =
    walk === null ? "not-recorded" : walk.played ? "pass" : "gap";
  const value = status === "pass" ? "Pass" : status === "gap" ? "Gap" : "—";
  return {
    id: "uat-walk",
    label: "browser UAT",
    value,
    status,
    title: "Browser UAT",
    body:
      walk === null
        ? "No walk is filed in uatWalk.ts for this case."
        : walk.played
          ? walk.note
          : "A walk is on file but played is false.",
  };
}

export function deskMetricsForCase(caseId: string): DeskMetricRow[] {
  const rows = [dilemmaContextMetric(caseId)];
  if (hasDrivingAgeFormat(caseId)) {
    rows.push(termHoverMetric(caseId));
    if (isPortInProgressCaseId(caseId) || uatWalk(caseId)) {
      rows.push(uatWalkMetric(caseId));
    }
  }
  return rows;
}