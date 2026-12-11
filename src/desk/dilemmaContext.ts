/**
 * Desk QA — dilemma must read as a real decision with stakes, not only A/B labels.
 * MB2-11; PROCESS.md §3 step 2b; D-048.
 *
 * A case with no bundle is not-recorded (prior ports are not rescored).
 */

export type DilemmaContextBundle = {
  /** What the principal / world is deciding (business or policy stake). */
  principalDecision: string;
  /** What the protagonist is designing or arguing — not the same as principalDecision. */
  heroTask: string;
  /** What the Hero explicitly does NOT decide in this case. */
  notDeciding: string;
  /** When two layers exist (e.g. local nickname vs network policy), name the distinction. */
  distinguishesLayers?: string;
  /** Why option A is for — insight or constraint, not the method name alone. */
  optionAInsight: string;
  /** Why option B is for — different insight or constraint. */
  optionBInsight: string;
  /** Why the math still matters even if the topic sounds small emotionally. */
  stakesWhyMath: string;
};

export const DILEMMA_CONTEXT_CRITERIA = [
  "Principal stake — a reader knows what decision the case is about.",
  "Hero task — separate from the stake; what the student designs or defends.",
  "Boundary — what the student does not decide (e.g. mascot winner vs sample plan).",
  "Optional — distinguish confusable layers (local vs network, survey question vs method).",
  "Options — A and B each name the insight or constraint, not only SRS/stratified labels.",
  "Importance — why representation, time, or defensibility matters, not only arithmetic.",
] as const;

export type DilemmaContextGrade = {
  status: "pass" | "gap" | "not-recorded";
  detail: string;
  gaps: string[];
};

const MIN_LEN = 36;

export function gradeDilemmaContext(bundle: DilemmaContextBundle | null): DilemmaContextGrade {
  if (!bundle) {
    return {
      status: "not-recorded",
      detail: "No dilemma-context bundle is filed for this case. Intake does not fail prior ports; new ports must add one.",
      gaps: ["bundle"],
    };
  }

  const gaps: string[] = [];
  const need = (
    key: keyof DilemmaContextBundle,
    label: string,
    extra?: (text: string) => boolean,
  ) => {
    const text = bundle[key]?.trim() ?? "";
    if (text.length < MIN_LEN) gaps.push(`${label} (too short or missing)`);
    else if (extra && !extra(text)) gaps.push(`${label} (does not meet bar)`);
  };

  need("principalDecision", "principal stake");
  need("heroTask", "hero task");
  need("notDeciding", "boundary", (t) => /\bnot\b|does not|do not|you are not/i.test(t));
  need("optionAInsight", "option A insight");
  need("optionBInsight", "option B insight");
  need(
    "stakesWhyMath",
    "importance",
    (t) => /\b(voice|represent|sample|defend|shutout|hour|budget|proportion|fair|campus|constraint)/i.test(t),
  );

  if (
    bundle.optionAInsight.trim().toLowerCase() === bundle.optionBInsight.trim().toLowerCase()
  ) {
    gaps.push("options A and B must differ");
  }

  if (gaps.length === 0) {
    return {
      status: "pass",
      detail:
        "Stake, hero task, boundary, option insights, and why the math matters are on file for the dilemma tab.",
      gaps: [],
    };
  }

  return {
    status: "gap",
    detail: `Dilemma context is incomplete: ${gaps.join("; ")}.`,
    gaps,
  };
}