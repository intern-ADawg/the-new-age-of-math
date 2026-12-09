/** Notebook surface the student sees. Feedback is a mark, not the answer. */

export const NOTEBOOK = {
  empty: "" as string,
  slopeLabel: "Your slope",
  interceptLabel: "Your intercept",
  d4Title: "Step 4 — Net two-year cost (D4)",
  d4Goal: "Option A = chauffeuring only; Option B = insurance only. Flex MA1 if you challenge it.",
  feedbackOk: "✓",
  feedbackBad: "try again",
} as const;

export function notebookPlain(): string {
  return [
    NOTEBOOK.slopeLabel,
    NOTEBOOK.interceptLabel,
    NOTEBOOK.d4Title,
    NOTEBOOK.d4Goal,
    NOTEBOOK.feedbackOk,
    NOTEBOOK.feedbackBad,
  ].join(" ");
}
