/**
 * Desk-facing metrics beyond library pipeline totals (D-022, D-048).
 */

import { gradeDilemmaContext } from "./dilemmaContext";
import { dilemmaContextBundle } from "./dilemmaContextBundles";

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

export function deskMetricsForCase(caseId: string): DeskMetricRow[] {
  return [dilemmaContextMetric(caseId)];
}