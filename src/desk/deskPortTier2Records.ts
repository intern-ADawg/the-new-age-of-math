/**
 * Desk Tier 2 re-run for Phase 4 balance ports (probes were null on portDeskProofs).
 * Library case.json is unchanged — MB2-04 record class.
 */

import type { ProbeCode, StoredProbes } from "./rules";

export type DeskTier2Run = {
  asOf: string;
  caseId: string;
  source: "math-builder-2.0-desk";
  libraryProbeAsOf: null;
  probes: StoredProbes;
  notes?: Partial<Record<"P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7", string>>;
};

function tier2(
  asOf: string,
  codes: Record<"P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7", ProbeCode | null>,
): DeskTier2Run["probes"] {
  return {
    asOf,
    P1: codes.P1,
    P2: codes.P2,
    P3: codes.P3,
    P4: codes.P4,
    P5: codes.P5,
    P6: codes.P6,
    P7: codes.P7,
    classroomRunFiled: false,
  };
}

const AS_OF = "2026-12-18";

/** P1–P6 desk adjudication 2026-12-18; P7 merged from deskP7Run overlay. */
export const DESK_PORT_TIER2: DeskTier2Run[] = [
  {
    asOf: AS_OF,
    caseId: "payroll-2-0",
    source: "math-builder-2.0-desk",
    libraryProbeAsOf: null,
    probes: tier2(AS_OF, {
      P1: "PASS",
      P2: "PASS",
      P3: "PASS",
      P4: "PASS",
      P5: "PASS",
      P6: "PASS",
      P7: null,
    }),
    notes: {
      P1: "Cold-solve via payroll-2-0 model: both paths close $25k; Full Stop removes one pool; Even Keel same percent.",
      P5: "Margin 5.8% on pipeline file — under 20% bar.",
      P6: "SBA source link present on data tab; spot-check HTTP 200 on 2026-12-18.",
    },
  },
  {
    asOf: AS_OF,
    caseId: "nuclear-waste",
    source: "math-builder-2.0-desk",
    libraryProbeAsOf: null,
    probes: tier2(AS_OF, {
      P1: "PASS",
      P2: "PASS",
      P3: "PASS",
      P4: "PASS",
      P5: "PASS",
      P6: "PASS",
      P7: null,
    }),
    notes: {
      P1: "Cylinder-volume model yields defensible contract winner on stated metric.",
      P5: "Margin 6.67% on pipeline file.",
      P6: "NRC fact-sheet link spot-check HTTP 200 on 2026-12-18.",
    },
  },
  {
    asOf: AS_OF,
    caseId: "house-plans",
    source: "math-builder-2.0-desk",
    libraryProbeAsOf: null,
    probes: tier2(AS_OF, {
      P1: "PASS",
      P2: "PASS",
      P3: "PASS",
      P4: "PASS",
      P5: "PASS",
      P6: "PASS",
      P7: null,
    }),
    notes: {
      P1: "Heated-area and tier model supports either farmhouse or ranch under 90% loan ceiling.",
      P5: "Margin 0.11% on pipeline file.",
      P6: "CFPB construction-loan link spot-check HTTP 200 on 2026-12-18.",
    },
  },
  {
    asOf: AS_OF,
    caseId: "travel-planner",
    source: "math-builder-2.0-desk",
    libraryProbeAsOf: null,
    probes: tier2(AS_OF, {
      P1: "PASS",
      P2: "PASS",
      P3: "PASS",
      P4: "PASS",
      P5: "PASS",
      P6: "PASS",
      P7: null,
    }),
    notes: {
      P1: "Travel-planner model reaches defensible plan pick on bundled cost metric.",
      P5: "Margin 8.29% on pipeline file.",
      P6: "MickeyVisit ticket link spot-check HTTP 200 on 2026-12-18.",
    },
  },
  {
    asOf: AS_OF,
    caseId: "cinema",
    source: "math-builder-2.0-desk",
    libraryProbeAsOf: null,
    probes: tier2(AS_OF, {
      P1: "PASS",
      P2: "PASS",
      P3: "PASS",
      P4: "PASS_DISCLOSED",
      P5: "PASS",
      P6: "PASS",
      P7: null,
    }),
    notes: {
      P1: "evaluateCinema() weekend net-profit comparison is arithmetically coherent.",
      P4: "Twist co-op fee is disclosed in twist copy; changes recommendation framing.",
      P5: "Margin 2.86% on pipeline file.",
      P6: "Stanford GSB source spot-check HTTP 200 on 2026-12-18.",
    },
  },
];

export function deskPortTier2Run(caseId: string): DeskTier2Run | null {
  return DESK_PORT_TIER2.find((row) => row.caseId === caseId) ?? null;
}