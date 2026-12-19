/**
 * Phase 4 balance ports — desk proof decks for `/desk/library/:id`.
 * Pipeline totals and case.json gap counts are stored library records.
 * Tier 2 probes are null here: this rebuild did not re-run probes on the desk.
 */

import { contentStamp, type DeskDraft, type StoredProbes } from "./rules";
import type { CheckRecord, LibraryProof } from "./libraryProofs";

const PORT_HOOK =
  "Hero rebuild on the Driving Age path in this app. Stored pipeline totals are below. Tier 2 probes are not refreshed on this desk.";

function proof(draft: DeskDraft, records: CheckRecord[]): LibraryProof {
  draft.checkStamp = contentStamp(draft);
  return { draft, records };
}

export const PORT_DESK_CASE_IDS = [
  "payroll-2-0",
  "nuclear-waste",
  "house-plans",
  "travel-planner",
  "cinema",
] as const;

export type PortDeskCaseId = (typeof PORT_DESK_CASE_IDS)[number];

export function isPortDeskCaseId(caseId: string): caseId is PortDeskCaseId {
  return (PORT_DESK_CASE_IDS as readonly string[]).includes(caseId);
}

const NO_DESK_PROBES: StoredProbes | null = null;

export const PORT_DESK_PROOFS: LibraryProof[] = [
  proof(
    {
      id: "payroll-2-0",
      title: "Payroll 2.0",
      readOnly: true,
      libraryWrite: false,
      hook: PORT_HOOK,
      protagonist: "Francesca Molianari, founder and owner of Grampoline LLC",
      optionA: "Full Stop -- let one employee go, closing the $25,000 shortfall in a single cut",
      optionB: "Even Keel -- cut every remaining employee's pay by the same percentage, closing the same $25,000 shortfall",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 7,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 5.8,
        marginAsOf: "2026-08-17",
        publishedOn: "2026-08-17",
      },
      checkStamp: "",
      probes: NO_DESK_PROBES,
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 7, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-17", checksRun: null, checksPass: null, gaps: 1, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "nuclear-waste",
      title: "Nuclear Waste",
      readOnly: true,
      libraryWrite: false,
      hook: PORT_HOOK,
      protagonist: "The Nuclear Regulatory Commissioners",
      optionA: "Award the contract to Isolation International",
      optionB: "Award the contract to NuStorage, LLC",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 26,
        gaps: 7,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 6.67,
        marginAsOf: "2026-08-22",
        publishedOn: "2026-08-22",
      },
      checkStamp: "",
      probes: NO_DESK_PROBES,
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 26, gaps: 7, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-22", checksRun: null, checksPass: null, gaps: 1, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "house-plans",
      title: "House Plans",
      readOnly: true,
      libraryWrite: false,
      hook: PORT_HOOK,
      protagonist: "The Davidson family",
      optionA: "Build the Country Farmhouse",
      optionB: "Build the Ranch Estate",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 26,
        gaps: 7,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 0.11,
        marginAsOf: "2026-08-20",
        publishedOn: "2026-08-22",
      },
      checkStamp: "",
      probes: NO_DESK_PROBES,
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 26, gaps: 7, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-20", checksRun: null, checksPass: null, gaps: 2, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "travel-planner",
      title: "Travel Planner",
      readOnly: true,
      libraryWrite: false,
      hook: PORT_HOOK,
      protagonist: "Gina Nesbit, the Betteridge family's travel agent",
      optionA:
        "The Wizarding World Plan -- 3 days at Universal Studios Hollywood, 1 day at San Diego Zoo, 1 beach day, a more modest hotel farther from the park",
      optionB:
        "The Disney Classic Plan -- 2 days at Disneyland, 1 day at LEGOLAND California, 1 beach day, a divided executive suite near the park",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 27,
        gaps: 6,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 8.29,
        marginAsOf: "2026-08-20",
        publishedOn: "2026-08-20",
      },
      checkStamp: "",
      probes: NO_DESK_PROBES,
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 27, gaps: 6, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-20", checksRun: null, checksPass: null, gaps: 1, blockers: 0 },
    ],
  ),
  proof(
    {
      id: "cinema",
      title: "Cinema",
      readOnly: true,
      libraryWrite: false,
      hook: PORT_HOOK,
      protagonist: "Emily Carlin, manager of Majesty Cinemas",
      optionA:
        "The Unicorn House -- schedule the large 150-seat theater for only Lizzie And The Last Unicorn, opening weekend (Thu-Sun); The Revengers runs only in the 85-seat theaters",
      optionB:
        "The Revengers House -- schedule the large 150-seat theater for only The Revengers, opening weekend (Thu-Sun); Lizzie And The Last Unicorn runs only in the 85-seat theaters",
      numbers: [],
      check: {
        asOf: "2026-11-24",
        checksRun: 33,
        checksPass: 28,
        gaps: 5,
        blockers: 0,
        verdict: "TIER1_PASS",
        verified: false,
        marginPct: 2.86,
        marginAsOf: "2026-08-17",
        publishedOn: "2026-08-17",
      },
      checkStamp: "",
      probes: NO_DESK_PROBES,
      confirmStay: false,
      confirmNoLibraryWrite: false,
    },
    [
      { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 28, gaps: 5, blockers: 0 },
      { source: "case.json qa", asOf: "2026-08-17", checksRun: null, checksPass: null, gaps: 1, blockers: 0 },
    ],
  ),
];

export function portDeskProof(id: string): LibraryProof | null {
  return PORT_DESK_PROOFS.find((item) => item.draft.id === id) ?? null;
}