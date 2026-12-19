/**
 * Desk QA for term hovers and hyperlinks.
 * A case fails when a required technical term lacks a hover definition,
 * or lacks a hyperlink when it is a named method, statute, agency, or published measure.
 */

import { CASE_TERMS, HERO_CASE_IDS, caseTermsFor, findCaseTerm } from "../data/caseTerms";

/** Terms that must be registered with hover + link on each Hero case. */
export const REQUIRED_CASE_TERMS: Record<string, string[]> = {
  "driving-age": ["VMT", "Graduated Driver License", "HB 3320", "Instruction permit", "Class D license", "Premium"],
  "air-traffic-controller": ["OGG", "SFO", "Great-circle", "ETOPS", "KIAS", "Fuel-flow"],
  "a-coachs-dilemma": ["Hack-a-Jordan", "Foul-out", "Offensive rating", "Pace", "Expected value"],
  "acton-survey": ["Simple random sampling", "Stratified sampling", "Hypergeometric", "Hamilton's method"],
  codebreaker: ["Kerckhoffs's Principle", "Frequency analysis", "Cipher", "Keyspace", "Factorial"],
  "cold-chain": ["WHO PQS", "SA:V ratio", "Opening cost", "In-spec time", "Cold life"],
  navigation: ["Clean Run", "Hot Run", "Stop-sign delay"],
  "robotics-engineer": [
    "Distance",
    "Pythagorean Theorem",
    "Triangle inequality",
    "DOD",
    "FEMA",
    "DARPA",
    "Structural integrity",
  ],
  "airplane-manufacturer": ["Cut speed", "CNC", "Fiber laser", "O-ring", "Nesting", "Break-even", "2024-T3"],
  "electoral-college": ["Electoral College", "Electoral votes", "Swing rate", "Winner-take-all", "Percentage points"],
  gerrymandering: [
    "Polsby-Popper",
    "Efficiency gap",
    "Packing",
    "Cracking",
    "Compactness",
    "Contiguous",
    "Gerrymandering",
    "Wasted votes",
    "Karcher v. Daggett",
    "Redistricting",
    "Reapportionment",
  ],
  "family-trip": ["Mileage rate", "IRS", "EPA", "TSA", "Lap child", "OSRM"],
  wildfire: ["Rate of spread", "ROS", "Chain", "Dry bulb", "Wet bulb", "Flank", "NWCG", "CDP", "NIFC"],
  "payroll-2-0": ["Payroll", "Remaining-pay pool", "Even Keel", "H1", "H2", "Shortfall"],
  "nuclear-waste": ["Cylinder", "Spent fuel rod", "Dry cask", "NRC", "High-level radioactive waste"],
  "house-plans": ["Percent", "Heated living area", "Construction loan", "Spending ceiling"],
  "travel-planner": ["Percent", "Itinerary", "List price", "Agency fee", "Discount tier"],
  cinema: ["Mean", "Matinee", "Concessions", "Turnaround", "Exhibition cost", "Co-op fee", "PG-13"],
};

export function caseTermHoverGaps(caseId: string): string[] {
  const gaps: string[] = [];
  if (!(HERO_CASE_IDS as readonly string[]).includes(caseId)) return gaps;

  const terms = caseTermsFor(caseId);
  if (terms.length === 0) {
    gaps.push("no hover terms are registered");
    return gaps;
  }

  for (const term of terms) {
    if (!term.def?.trim()) gaps.push(`${term.label} has no hover definition`);
    if (!term.href?.startsWith("https://")) gaps.push(`${term.label} has no hyperlink`);
    if (term.named && !term.href?.startsWith("https://")) {
      gaps.push(`${term.label} is a named method, statute, agency, or published measure and needs a hyperlink`);
    }
  }

  for (const label of REQUIRED_CASE_TERMS[caseId] ?? []) {
    const term = findCaseTerm(caseId, label);
    if (!term) {
      gaps.push(`${label} is missing a hover definition`);
      continue;
    }
    if (!term.def?.trim()) gaps.push(`${label} has no hover definition`);
    if (!term.href?.startsWith("https://")) gaps.push(`${label} has no hyperlink`);
  }

  if (caseId === "gerrymandering") {
    const polsby = findCaseTerm("gerrymandering", "Polsby-Popper");
    if (!polsby?.def?.trim()) gaps.push("Polsby-Popper has no hover definition");
    if (!polsby?.href?.startsWith("https://")) gaps.push("Polsby-Popper has no hyperlink");
  }

  return gaps;
}

export function caseTermHoverStatus(caseId: string): "pass" | "gap" | "not-recorded" {
  if (!(HERO_CASE_IDS as readonly string[]).includes(caseId)) return "not-recorded";
  return caseTermHoverGaps(caseId).length === 0 ? "pass" : "gap";
}

export function allHeroTermHoverGaps(): { caseId: string; gaps: string[] }[] {
  return HERO_CASE_IDS.map((caseId) => ({ caseId, gaps: caseTermHoverGaps(caseId) })).filter((row) => row.gaps.length > 0);
}

export function registeredCaseTermCount(): number {
  return Object.values(CASE_TERMS).reduce((sum, terms) => sum + terms.length, 0);
}
