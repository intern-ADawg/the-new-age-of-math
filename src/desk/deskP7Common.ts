/** Shared desk P7 (accessibility) helpers — MCS-48 mechanical pre-screen + cold-read packet gloss. */

import { caseTermsFor, type CaseTerm } from "../data/caseTerms";
import type { ProbeCode } from "./rules";

export const P7_VISUAL_KEYWORD =
  /\b(sketch|diagram|draw|plot|graph of|bar graph|bar chart|pie chart|histogram|scatter plot|line graph|visual display)\b/i;

export type DeskP7Mechanical = {
  status: "PASS" | "FAIL";
  matchedDeliverables: string[];
  visualCount: number;
  detail: string;
};

export type DeskP7Run = {
  asOf: string;
  caseId: string;
  source: "math-builder-2.0-desk";
  libraryProbeAsOf: string | null;
  verdict: ProbeCode;
  mechanical: DeskP7Mechanical;
  /** Verbatim concepts named by the cold-read after packet gloss — past 0–1 is FAIL. */
  namedConcepts: string[];
  unpicturableCentral: string | null;
  coldReadNote: string;
};

function termPatterns(terms: CaseTerm[]): { re: RegExp; term: CaseTerm }[] {
  const out: { re: RegExp; term: CaseTerm }[] = [];
  for (const term of terms) {
    const labels = [term.label, ...(term.aliases ?? [])];
    for (const label of labels) {
      const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out.push({ re: new RegExp(`\\b${escaped}\\b`, "i"), term });
    }
  }
  return out.sort((a, b) => b.term.label.length - a.term.label.length);
}

/** Inline gloss matching student CaseTerms hovers on the Hero route. */
export function glossCaseTerms(caseId: string, text: string): string {
  const patterns = termPatterns(caseTermsFor(caseId));
  let out = text;
  const used = new Set<string>();
  for (const { re, term } of patterns) {
    if (used.has(term.label)) continue;
    if (!re.test(out)) continue;
    used.add(term.label);
    out = out.replace(re, `${term.label} (${term.def})`);
  }
  return out;
}

export function mechanicalDeskP7(
  deliverables: { id: string; text: string }[],
  visualCount: number,
): DeskP7Mechanical {
  const matched = deliverables.filter((d) => P7_VISUAL_KEYWORD.test(d.text)).map((d) => d.id);
  if (matched.length > 0 && visualCount === 0) {
    return {
      status: "FAIL",
      matchedDeliverables: matched,
      visualCount,
      detail: `Deliverable(s) ${matched.join(", ")} ask for a sketch or graph, and this build has no real visual.`,
    };
  }
  return {
    status: "PASS",
    matchedDeliverables: matched,
    visualCount,
    detail:
      matched.length === 0
        ? "No deliverable asks for a sketch, diagram, or graph. Mechanical missing-visual check is not triggered."
        : `${visualCount} real visual(s) in this build for ${matched.length} matched deliverable(s).`,
  };
}