export type CheckSummary = {
  attempted: number;
  passed: number;
  failed: number;
};

/** Marks from Wave 5 notebook components (✓ / try again). */
export function summarizeNotebookMarks(marks: Record<string, string>): CheckSummary {
  const values = Object.values(marks).filter((v) => v !== "");
  const passed = values.filter((v) => v === "✓" || v === "ok").length;
  const failed = values.length - passed;
  return { attempted: values.length, passed, failed };
}

/** Driving-age style ok/bad check map. */
export function summarizeOkBadChecks(checks: Record<string, "ok" | "bad" | null | undefined>): CheckSummary {
  const keys = Object.keys(checks);
  const attempted = keys.filter((k) => checks[k] != null).length;
  const passed = keys.filter((k) => checks[k] === "ok").length;
  const failed = keys.filter((k) => checks[k] === "bad").length;
  return { attempted, passed, failed };
}

export function workflowNudge(summary: CheckSummary | undefined, pick: string | null): string | null {
  if (!pick) return "Choose your dilemma pick before you submit.";
  if (!summary || summary.attempted === 0) {
    return "Run at least one notebook check so your guide sees your reasoning.";
  }
  if (summary.failed > 0) {
    return `${summary.failed} check${summary.failed === 1 ? "" : "s"} need another look — you can still submit, but fix what you can.`;
  }
  if (summary.passed > 0 && summary.failed === 0) {
    return `${summary.passed} notebook check${summary.passed === 1 ? "" : "s"} look good. Add a note on Submit when you're ready.`;
  }
  return null;
}