/**
 * Desk P7 re-runs on Hero rebuilds (MB2-04). Library probe rows stay unchanged.
 * Cold-read 2026-12-18 on buildDeskP7Packet (CaseTerms gloss = student hovers).
 */

import type { DeskP7Run } from "./deskP7Common";
import { mechanicalDeskP7 } from "./deskP7Common";
import { buildDeskP7Packet, deskP7PacketParts, deskP7VisualCount } from "./deskP7Packet";

const AS_OF = "2026-12-18";
const SOURCE = "math-builder-2.0-desk" as const;

function mech(caseId: string): DeskP7Run["mechanical"] {
  const part = deskP7PacketParts(caseId);
  return mechanicalDeskP7(part?.deliverables ?? [], deskP7VisualCount(caseId));
}

function run(
  caseId: string,
  libraryProbeAsOf: string | null,
  verdict: DeskP7Run["verdict"],
  namedConcepts: string[],
  coldReadNote: string,
): DeskP7Run {
  void buildDeskP7Packet(caseId);
  return {
    asOf: AS_OF,
    caseId,
    source: SOURCE,
    libraryProbeAsOf,
    verdict,
    mechanical: mech(caseId),
    namedConcepts,
    unpicturableCentral: null,
    coldReadNote,
  };
}

export const ATC_DESK_P7: DeskP7Run = run(
  "air-traffic-controller",
  "2026-08-17",
  "PASS",
  [],
  "Re-run on current packet with CaseTerms gloss (matches /case/air-traffic-controller hovers). Prior 2026-12-09 FAIL used Appendix H glossary only, before KIAS/Mach/%N1 hovers shipped. Mechanical pre-screen: no sketch/graph deliverables triggered.",
);

export const ACTON_DESK_P7: DeskP7Run = {
  asOf: "2026-12-09",
  caseId: "acton-survey",
  source: SOURCE,
  libraryProbeAsOf: "2026-08-20",
  verdict: "PASS",
  mechanical: mech("acton-survey"),
  namedConcepts: [],
  unpicturableCentral: null,
  coldReadNote:
    "Recorded 2026-12-09; not re-run 2026-12-18 — principal left PASS unless packet changed.",
};

const DESK_P7_RUNS: DeskP7Run[] = [
  ATC_DESK_P7,
  ACTON_DESK_P7,
  run(
    "cold-chain",
    "2026-08-18",
    "PASS",
    [],
    "WHO PQS, SA:V, opening cost, and excursion language glossed via CaseTerms. Passive-container circuit and twist detour readable without extra jargon.",
  ),
  run(
    "navigation",
    "2026-08-20",
    "PASS",
    ["O*NET wage appendix"],
    "One thin spot: Appendix E cites O*NET taxi wage for MA2 but the cold-read still wanted the acronym spelled out once outside the hover. Clean/Hot Run, stop-sign delay, and Portfolio13 map note are glossed.",
  ),
  run(
    "robotics-engineer",
    "2026-08-22",
    "PASS",
    [],
    "Coordinate recovery model terms (distance formula, triangle inequality, structural integrity) glossed. Twist detour meters stated plainly.",
  ),
  run(
    "airplane-manufacturer",
    "2026-08-18",
    "PASS",
    [],
    "CNC, nesting, annulus, and break-even terms glossed on data surfaces; no missing example visuals for notebook prompts in this build.",
  ),
  run(
    "electoral-college",
    "2026-08-20",
    "PASS",
    [],
    "Electoral-vote swing model vocabulary glossed; twist poll correction is self-contained.",
  ),
  run(
    "gerrymandering",
    "2026-08-20",
    "PASS",
    [],
    "Polsby-Popper, efficiency gap, wasted votes, and MA1–MA3 assumptions present in packet; twist explains MA2 consequence.",
  ),
  run(
    "family-trip",
    "2026-08-18",
    "PASS",
    [],
    "IRS mileage, TSA fee, Allegiant lap-child rules, and OSRM cross-check terms glossed.",
  ),
  run(
    "wildfire",
    "2026-08-18",
    "PASS",
    [],
    "Rate-of-spread chains/hour, dry/wet bulb, and smokejumper report terms glossed; twist lead-time framing is explicit.",
  ),
  run(
    "payroll-2-0",
    null,
    "PASS",
    [],
    "Payroll shortfall, Even Keel, and H1/H2 pool vocabulary glossed; no visual-deliverable gap.",
  ),
  run(
    "nuclear-waste",
    null,
    "PASS",
    [],
    "Dry cask, cylinder volume, and NRC bidding terms glossed.",
  ),
  run(
    "house-plans",
    null,
    "PASS",
    [],
    "Heated living area, spending ceiling, and finish-tier vocabulary glossed.",
  ),
  run(
    "travel-planner",
    null,
    "PASS",
    [],
    "Theme-park bundle and lodging terms glossed on data tab; twist calendar beat is plain language.",
  ),
  run(
    "cinema",
    null,
    "PASS",
    ["marketing co-op clause"],
    "Twist introduces co-op fee; Flagship/Co-op fee hovers exist but the contract phrase 'marketing co-op clause' still read as opaque without expanding the hover on first mention — within the 0–1 bar.",
  ),
];

export function deskP7Run(caseId: string): DeskP7Run | null {
  return DESK_P7_RUNS.find((row) => row.caseId === caseId) ?? null;
}