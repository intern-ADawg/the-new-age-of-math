/**
 * Two library cases brought onto the desk on 26 Nov 2026.
 * Counts are copied. The student pages are not. Named gaps are not in these records.
 * Pipeline file generated 2026-11-24. Probe codes are from each case.json qa.tier2.
 * A probe string is a pass only when it is PASS or PASS_DISCLOSED. A missing key is not a pass.
 */

import { contentStamp, type DeskDraft, type ProbeCode, type StoredProbes } from "./rules";
import { PORT_DESK_PROOFS } from "./portDeskProofs";

export type CheckRecord = {
  source: string;
  asOf: string;
  checksRun: number | null;
  checksPass: number | null;
  gaps: number;
  blockers: number;
};

export type LibraryProof = {
  draft: DeskDraft;
  records: CheckRecord[];
};

function code(value: string | undefined): ProbeCode | null {
  if (!value) return null;
  const head = value.split(" -- ")[0].trim();
  if (head === "PASS" || head === "PASS_DISCLOSED" || head === "FAIL") return head;
  return null;
}

function probes(asOf: string, raw: Record<string, string | undefined>): StoredProbes {
  return {
    asOf,
    P1: code(raw.P1),
    P2: code(raw.P2),
    P3: code(raw.P3),
    P4: code(raw.P4),
    P5: code(raw.P5),
    P6: code(raw.P6),
    P7: code(raw.P7),
    classroomRunFiled: false,
  };
}

function proof(draft: DeskDraft, records: CheckRecord[]): LibraryProof {
  draft.checkStamp = contentStamp(draft);
  return { draft, records };
}

const NOTE = "Stored library record. The student page is not in this app.";

export const LIBRARY_PROOFS: LibraryProof[] = [
  proof(
    {
      id: "a-coachs-dilemma",
      title: "A Coach's Dilemma",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "",
      optionA: "",
      optionB: "",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 28,
        gaps: 5,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: null,
        publishedOn: "2026-09-03",
      },
      checkStamp: "",
      probes: probes("2026-09-01", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
        P7: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 28, gaps: 5, blockers: 0 },
      { source: "case.json qa", asOf: "2026-09-01", checksRun: null, checksPass: null, gaps: 3, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "acton-survey",
      title: "Acton Survey",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "",
      optionA: "",
      optionB: "",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 7,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: null,
        publishedOn: "2026-08-20",
      },
      checkStamp: "",
      probes: probes("2026-08-20", {
        P1: "PASS -- cold-solve reaches a defensible position",
        P2: "PASS -- re-verified after Defect 2 fix",
        P3: "PASS -- trap the case contains",
        P4: "PASS -- re-verified after Defect 1 fix",
        P5: "PASS -- machine-run via tier2_probes.py",
        P6: "PASS -- data-decay check on all 3 cited sources",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 7, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-20", checksRun: null, checksPass: null, gaps: 1, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "air-traffic-controller",
      title: "Air Traffic Controller",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Desirae Underwood",
      optionA: "Order the plane to return to OGG",
      optionB: "Divert the plane to SFO",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 25,
        gaps: 9,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 5.6,
        marginAsOf: "2026-08-17",
        publishedOn: "2026-08-18",
      },
      checkStamp: "",
      probes: probes("2026-08-17", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS_DISCLOSED",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 25, gaps: 9, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-17", checksRun: null, checksPass: null, gaps: 2, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "codebreaker",
      title: "Codebreaker",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "James Charmichael, Agent 008 (British Secret Service)",
      optionA: "Alphanumeric Cipher (letter-value × secret multiplier)",
      optionB: "Circle Shift Cipher (every-third-letter transposition)",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 30,
        gaps: 3,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 11.1,
        marginAsOf: "2026-08-18",
        publishedOn: "2026-09-03",
      },
      checkStamp: "",
      probes: probes("2026-08-18", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
        P7: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 30, gaps: 3, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-18", checksRun: null, checksPass: null, gaps: 1, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "cold-chain",
      title: "Cold Chain",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Adaeze Okonkwo, District Vaccine Logistics Officer",
      optionA: "Four AOV light boxes — all six facilities",
      optionB: "Two Blowkings heavy boxes — truck route only",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 17.1,
        marginAsOf: "2026-08-18",
        publishedOn: "2026-08-18",
      },
      checkStamp: "",
      probes: probes("2026-08-18", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS_DISCLOSED",
        P5: "PASS_DISCLOSED",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-18", checksRun: null, checksPass: null, gaps: 4, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "navigation",
      title: "Navigation",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Filberto, Modus City taxi driver",
      optionA: "The Clean Run — at or under posted limits",
      optionB: "The Hot Run — over limit on every segment",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 18.15,
        marginAsOf: "2026-08-20",
        publishedOn: "2026-08-20",
      },
      checkStamp: "",
      probes: probes("2026-08-20", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS_DISCLOSED",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-20", checksRun: null, checksPass: null, gaps: 3, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "robotics-engineer",
      title: "Robotics Engineer",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Ultron 2.0 recovery planner (corpus)",
      optionA: "Recovery Site A, then Recovery Site B",
      optionB: "Recovery Site B, then Recovery Site A",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 3.78,
        marginAsOf: "2026-08-22",
        publishedOn: "2026-08-22",
      },
      checkStamp: "",
      probes: probes("2026-08-22", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-22", checksRun: null, checksPass: null, gaps: 6, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "airplane-manufacturer",
      title: "Airplane Manufacturer",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Contract shop pitch lead (corpus)",
      optionA: "Pitch to produce turbine disks",
      optionB: "Pitch to produce inlet O-rings",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 24,
        gaps: 9,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 19.4,
        marginAsOf: "2026-08-18",
        publishedOn: "2026-08-18",
      },
      checkStamp: "",
      probes: probes("2026-08-18", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 24, gaps: 9, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-18", checksRun: null, checksPass: null, gaps: 9, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "electoral-college",
      title: "Electoral College",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Campaign travel strategist (corpus)",
      optionA: "Big-Prize Strategy — high EV swing states",
      optionB: "Margin Strategy — narrowest-margin swing states",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 13.4,
        marginAsOf: "2026-08-20",
        publishedOn: "2026-08-20",
      },
      checkStamp: "",
      probes: probes("2026-08-20", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-20", checksRun: null, checksPass: null, gaps: 6, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "gerrymandering",
      title: "Gerrymandering",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Redistricting analyst (corpus)",
      optionA: "Whole Valley Plan — intact Treasure Valley district",
      optionB: "Balanced Split Plan — split Ada/Canyon population",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 0,
        marginAsOf: "2026-08-20",
        publishedOn: "2026-08-20",
      },
      checkStamp: "",
      probes: probes("2026-08-20", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-20", checksRun: null, checksPass: null, gaps: 6, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "family-trip",
      title: "Family Trip",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Family travel planner (corpus)",
      optionA: "Fly Allegiant — Boise to Phoenix-Mesa Gateway",
      optionB: "Drive the Odyssey — Boise to Gilbert",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 10.6,
        marginAsOf: "2026-08-18",
        publishedOn: "2026-08-18",
      },
      checkStamp: "",
      probes: probes("2026-08-18", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-18", checksRun: null, checksPass: null, gaps: 6, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "wildfire",
      title: "Wildfire",
      readOnly: true,
      libraryWrite: false,
      hook: NOTE,
      protagonist: "Incident command advisor (corpus)",
      optionA: "Deploy rapid response to San Fernando",
      optionB: "Deploy rapid response to Santa Clarita",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 1.1,
        marginAsOf: "2026-08-18",
        publishedOn: "2026-08-18",
      },
      checkStamp: "",
      probes: probes("2026-08-18", {
        P1: "PASS",
        P2: "PASS",
        P3: "PASS",
        P4: "PASS",
        P5: "PASS",
        P6: "PASS",
      }),
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-18", checksRun: null, checksPass: null, gaps: 6, blockers: 0 },
    ],
  ),
];

LIBRARY_PROOFS.push(...PORT_DESK_PROOFS);

export function libraryProof(id: string): LibraryProof | null {
  return LIBRARY_PROOFS.find((item) => item.draft.id === id) ?? null;
}
