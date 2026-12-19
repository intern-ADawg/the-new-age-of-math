/**
 * Ordered Hero port backlog — mirror of `decisions/CASE_PORT_BACKLOG.md`.
 * Update this file when backlog order or titles change (keep MD footnote in sync).
 */

import { LIBRARY_BATCH } from "./libraryBatch";
import { PORT_IN_PROGRESS, SHIPPED_CASES } from "../lib/shippedCases";

/**
 * `shipped` = in registry, machine intake green, and principal sign-off yes.
 * `awaiting_signoff` = in registry and machine green, but sign-off is not yes.
 * `in_registry` = listed in shippedCases but intake gaps (or live counts unknown).
 */
export type PortBacklogStatus = "shipped" | "awaiting_signoff" | "in_registry" | "in_progress" | "queued";

export type PortIntakeGaps = Record<string, number | null | undefined>;

/** Live desk-reviews answers keyed by case id (`yes` | `not-yet` | `unset`). */
export type PortSignOffs = Record<string, string | null | undefined>;

/** Operational fields mirrored in `decisions/PORT_RUNBOOK.md` — update together. */
export type PortQueueMeta = {
  wave: string;
  machineQa: string;
  buildDepth: string;
  humanLadder: string;
  nextAction: string;
};

export type PortBacklogRow = {
  id: string;
  title: string;
  status: PortBacklogStatus;
  phase: string;
} & PortQueueMeta;

/** Per-case port status for desk / guide queue (keys = full backlog ids). */
export const PORT_QUEUE_META: Record<string, PortQueueMeta> = {
  "driving-age": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Verified; desk sign-off not in repo",
    nextAction: "Optional principal desk yes",
  },
  "air-traffic-controller": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Tier 2 probes (library P7)",
    nextAction: "Library P7 hygiene or accept ladder",
  },
  "a-coachs-dilemma": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Verified; sign-off open",
    nextAction: "Principal desk sign-off (Dilemma tab)",
  },
  "acton-survey": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Verified; sign-off open",
    nextAction: "Principal desk sign-off (best candidate)",
  },
  codebreaker: {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Notebook D2–D8 optional",
    nextAction: "Pilot assign; optional notebook depth",
  },
  "cold-chain": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Tier 2 probes (library P7)",
    nextAction: "Library P7 hygiene",
  },
  navigation: {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + submit",
    humanLadder: "Tier 2 probes (library P7)",
    nextAction: "Library P7 hygiene",
  },
  "robotics-engineer": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off optional",
    nextAction: "Pilot assign; optional desk yes",
  },
  "airplane-manufacturer": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off optional",
    nextAction: "Pilot assign; optional desk yes",
  },
  "electoral-college": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off optional",
    nextAction: "Pilot assign; optional desk yes",
  },
  gerrymandering: {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off optional",
    nextAction: "Pilot assign; optional desk yes",
  },
  "family-trip": {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off optional",
    nextAction: "Pilot assign; optional desk yes",
  },
  wildfire: {
    wave: "5",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off optional",
    nextAction: "Pilot assign; optional desk yes",
  },
  "payroll-2-0": {
    wave: "3–4",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off yes",
    nextAction: "Pilot assign; optional desk yes",
  },
  "nuclear-waste": {
    wave: "3–4",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off yes",
    nextAction: "Pilot assign; optional desk yes",
  },
  "house-plans": {
    wave: "3–4",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off yes",
    nextAction: "Pilot assign; optional desk yes",
  },
  "travel-planner": {
    wave: "3–4",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off yes",
    nextAction: "Pilot assign; optional desk yes",
  },
  cinema: {
    wave: "3–4",
    machineQa: "Green",
    buildDepth: "Film + audio + data + notebook + submit",
    humanLadder: "Principal desk sign-off yes",
    nextAction: "Pilot assign; optional desk yes",
  },
};

const EMPTY_META: PortQueueMeta = {
  wave: "—",
  machineQa: "—",
  buildDepth: "—",
  humanLadder: "—",
  nextAction: "—",
};

const SHIPPED_IDS = new Set(SHIPPED_CASES.map((c) => c.id));
const IN_PROGRESS_IDS = new Set(PORT_IN_PROGRESS.map((c) => c.id));
const LIBRARY_BATCH_IDS = new Set(LIBRARY_BATCH.map((r) => r.id));

/** Phase 0 shipped + Phase 2–3 registry + Phase 4 balance ports (human priority order). */
const ORDERED: { id: string; title: string; phase: string }[] = [
  { id: "driving-age", title: "Driving Age", phase: "Phase 0" },
  { id: "air-traffic-controller", title: "Air Traffic Controller", phase: "Phase 0" },
  { id: "a-coachs-dilemma", title: "A Coach's Dilemma", phase: "Phase 0" },
  { id: "acton-survey", title: "Acton Survey", phase: "Phase 0" },
  { id: "codebreaker", title: "Codebreaker", phase: "Phase 2" },
  { id: "cold-chain", title: "Cold Chain", phase: "Phase 2" },
  { id: "navigation", title: "Navigation", phase: "Phase 2" },
  { id: "robotics-engineer", title: "Robotics Engineer", phase: "Phase 2" },
  { id: "airplane-manufacturer", title: "Airplane Manufacturer", phase: "Phase 3 · P1" },
  { id: "electoral-college", title: "Electoral College", phase: "Phase 3 · P2" },
  { id: "gerrymandering", title: "Gerrymandering", phase: "Phase 3 · P3" },
  { id: "family-trip", title: "Family Trip", phase: "Phase 3 · P4" },
  { id: "wildfire", title: "Wildfire", phase: "Phase 3 · P5" },
  { id: "payroll-2-0", title: "Payroll 2.0", phase: "Phase 4 · balance" },
  { id: "nuclear-waste", title: "Nuclear Waste", phase: "Phase 4 · balance" },
  { id: "house-plans", title: "House Plans", phase: "Phase 4 · balance" },
  { id: "travel-planner", title: "Travel Planner", phase: "Phase 4 · balance" },
  { id: "cinema", title: "Cinema", phase: "Phase 4 · balance" },
];

export const PORT_BACKLOG_IDS = ORDERED.map((row) => row.id);

export const PORT_BACKLOG_SHIPPED_IDS = ORDERED.filter((row) => SHIPPED_IDS.has(row.id)).map((row) => row.id);

/** Next ports after all shipped Hero cases in the backlog (empty when Phase 0–3 queue is fully shipped). */
export const PORT_BACKLOG_NEXT_QUEUE_IDS = ORDERED.filter((row) => !SHIPPED_IDS.has(row.id)).map((row) => row.id);

export function portMachineQaLabel(gaps: number | null | undefined, _fallback: string): string {
  if (gaps === 0) return "Green";
  if (gaps != null && gaps > 0) return `Gap (${gaps})`;
  return "Unknown";
}

export function portBacklogStatus(
  caseId: string,
  intakeGaps?: number | null,
  signOff?: string | null,
): PortBacklogStatus {
  if (SHIPPED_IDS.has(caseId)) {
    if (intakeGaps == null) return "in_registry";
    if (intakeGaps > 0) return "in_registry";
    if (signOff === "yes") return "shipped";
    return "awaiting_signoff";
  }
  if (IN_PROGRESS_IDS.has(caseId)) return "in_progress";
  return "queued";
}

export function portQueueMeta(caseId: string): PortQueueMeta {
  return PORT_QUEUE_META[caseId] ?? EMPTY_META;
}

export function portBacklogRows(intakeGaps?: PortIntakeGaps, signOffs?: PortSignOffs): PortBacklogRow[] {
  return ORDERED.map((row) => {
    const gaps = intakeGaps?.[row.id];
    const meta = portQueueMeta(row.id);
    return {
      ...row,
      ...meta,
      machineQa: portMachineQaLabel(gaps, meta.machineQa),
      status: portBacklogStatus(row.id, gaps, signOffs?.[row.id]),
    };
  });
}

export function portBacklogLabel(status: PortBacklogStatus): string {
  if (status === "shipped") return "Shipped";
  if (status === "awaiting_signoff") return "Awaiting sign-off";
  if (status === "in_registry") return "In registry";
  if (status === "in_progress") return "In progress";
  return "Queued";
}

/** Desk, student route, or ops view — per backlog linking rules. */
export function portBacklogHref(id: string, status: PortBacklogStatus): string {
  if (status === "shipped" || status === "awaiting_signoff" || status === "in_registry") {
    return id === "driving-age" ? "/desk/driving-age" : `/desk/library/${id}`;
  }
  if (status === "in_progress") {
    return id === "driving-age" ? "/desk/driving-age" : `/desk/library/${id}`;
  }
  if (LIBRARY_BATCH_IDS.has(id)) return `/desk/library/${id}`;
  return "/guide/curriculum?view=ops";
}