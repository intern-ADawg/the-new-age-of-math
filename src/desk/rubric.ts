/**
 * Case-quality marks from the process sheet (26 Nov 2026).
 * A case is ready for students when Tier 1 has 0 blockers, every Tier 2 probe
 * is recorded with no FAIL, and two library confirms are given.
 * A probe that was not run is not a pass. This module does not rewrite the draft
 * and does not grade a student's badge.
 */

import type { DeskP7Run } from "./atcP7";
import { deskP7Run } from "./atcP7Record";
import { deskProbeOverlayActive, effectiveProbeCode } from "./probeOverlay";
import { checkState, numberIssues, type DeskDraft, type ProbeCode, type ScreenId } from "./rules";

export type MarkStatus = "pass" | "not-yet" | "gap" | "not-measured";

export type Mark = {
  id: string;
  group: "Tier 1" | "Tier 2" | "Tier 3" | "Publish";
  screen: ScreenId | "record";
  label: string;
  rule: string;
  status: MarkStatus;
  detail: string;
};

const MARGIN_BAR = 20;
const PROBES = ["P1", "P2", "P3", "P4", "P5", "P6", "P7"] as const;

const PROBE_COPY: Record<(typeof PROBES)[number], { label: string; rule: string }> = {
  P1: { label: "P1 Cold solve", rule: "A fresh solver reaches a defensible choice, with correct arithmetic, and names the measure used." },
  P2: { label: "P2 Both sides", rule: "Neither side collapses." },
  P3: { label: "P3 Trap", rule: "The guide already anticipates the likely mistake." },
  P4: { label: "P4 Twist", rule: "The surprise challenges a position without relying on unstated rules." },
  P5: { label: "P5 Sensitivity", rule: "The verdict and the 20% cap hold, or the instability is disclosed." },
  P6: { label: "P6 Data decay", rule: "Cited links work and still show the figure." },
  P7: { label: "P7 Accessibility", rule: "At most one unclear term, and no missing example visuals." },
};

export function grade(draft: DeskDraft, opts?: { includeDeskP7?: boolean }): Mark[] {
  const current = checkState(draft) === "stored";
  const check = current ? draft.check : null;
  const probes = current ? draft.probes : null;
  const figureIssues = numberIssues(draft.numbers);

  return [
    countMark(draft, "blockers", check?.blockers),
    countMark(draft, "gaps", check?.gaps),
    {
      id: "evidence",
      group: "Tier 1",
      screen: "numbers",
      label: "Evidence",
      rule: "Each number is sourced or declared an assumption.",
      status: figureIssues.length === 0 ? "pass" : "not-yet",
      detail: figureIssues.length === 0 ? `${draft.numbers.length} figures on this desk are marked.` : figureIssues[0],
    },
    marginMark(draft, check?.marginPct),
    rolledUp("structure", "Structure", "Required sections, fixed challenge wording, and referenced appendices are all present.", check?.checksRun),
    rolledUp("standards", "Standards", "Skills match the standards list. New coverage is required unless a waiver is on file.", check?.checksRun),
    rolledUp("teaching", "Teaching kit", "Facilitator guide, twist, timed plan, and class-size bands are present.", check?.checksRun),
    rolledUp("consistency", "Consistency", "The guide, spreadsheet, and web page agree with the case.", check?.checksRun),
    rolledUp("safety", "Student page safety", "No answers or reference values are exposed, and the page script runs.", check?.checksRun),
    ...PROBES.map((id) => {
      const desk = opts?.includeDeskP7 !== false ? deskP7Run(draft.id) : null;
      const code = id === "P7" && desk ? desk.verdict : effectiveProbeCode(draft, id);
      const asOf = id === "P7" && desk ? desk.asOf : probes?.asOf;
      return probeMark(draft, id, code, asOf, id === "P7" && desk ? desk : null);
    }),
    {
      id: "tier3",
      group: "Tier 3",
      screen: "record",
      label: "Classroom run",
      rule: "A guide files a real classroom run. Only a defect in the case itself blocks verification.",
      status: tier3Status(draft, probes?.classroomRunFiled),
      detail: tier3Detail(draft, probes?.classroomRunFiled),
    },
    {
      id: "confirms",
      group: "Publish",
      screen: "record",
      label: "Two library confirms",
      rule: "One confirm before the library write, and one before the Drive push. This desk does not give either.",
      status: "not-measured",
      detail: "Not recorded here. This desk does not write the library.",
    },
  ];
}

export function tally(marks: Mark[]) {
  const pass = marks.filter((mark) => mark.status === "pass").length;
  const notYet = marks.filter((mark) => mark.status === "not-yet").length;
  const gap = marks.filter((mark) => mark.status === "gap").length;
  const notMeasured = marks.filter((mark) => mark.status === "not-measured").length;
  const probeMarks = PROBES.map((id) => marks.find((mark) => mark.id === id));
  const blockers = marks.find((mark) => mark.id === "blockers");
  const evidence = marks.find((mark) => mark.id === "evidence");
  const balance = marks.find((mark) => mark.id === "balance");
  const tier3 = marks.find((mark) => mark.id === "tier3");
  const qaRecordPasses =
    blockers?.status === "pass" &&
    evidence?.status === "pass" &&
    balance?.status === "pass" &&
    probeMarks.every((mark) => mark?.status === "pass");
  return {
    pass,
    notYet,
    gap,
    notMeasured,
    qaRecordPasses,
    verified: tier3?.status === "pass",
    libraryPublish: false,
  };
}

export function screenStatus(marks: Mark[], screen: ScreenId): MarkStatus | "none" {
  const mine = marks.filter((mark) => mark.screen === screen);
  if (mine.some((mark) => mark.status === "not-yet")) return "not-yet";
  if (mine.some((mark) => mark.status === "gap")) return "gap";
  if (mine.some((mark) => mark.status === "pass")) return "pass";
  return "none";
}

function countMark(draft: DeskDraft, kind: "blockers" | "gaps", count: number | undefined): Mark {
  const gap = kind === "gaps";
  const base = {
    id: kind,
    group: "Tier 1" as const,
    screen: "check" as const,
    label: gap ? "Gaps" : "Blockers",
    rule: gap
      ? "A gap is recorded. It does not fail the script, and it is not a pass."
      : "Tier 1 passes this clause only when blockers are 0.",
  };
  if (checkState(draft) !== "stored" || count === undefined) {
    return { ...base, status: "not-measured", detail: "Not recorded. A check that was not run is not a pass." };
  }
  if (gap && count > 0) return { ...base, status: "gap", detail: `${count} gaps on file as of ${draft.check?.asOf}.` };
  if (!gap && count > 0) return { ...base, status: "not-yet", detail: `${count} blockers on file as of ${draft.check?.asOf}.` };
  return { ...base, status: "pass", detail: `0 ${kind} on file as of ${draft.check?.asOf}.` };
}

function marginMark(draft: DeskDraft, margin: number | null | undefined): Mark {
  const base = {
    id: "balance",
    group: "Tier 1" as const,
    screen: "check" as const,
    label: "Balance",
    rule: "The margin between the two options on the main measure is 20% or less.",
  };
  if (checkState(draft) !== "stored" || margin === undefined || margin === null) {
    return { ...base, status: "not-measured", detail: "No current margin is stored." };
  }
  if (margin > MARGIN_BAR) {
    return { ...base, status: "not-yet", detail: `Margin on file: ${margin}%. The bar is ${MARGIN_BAR}%.` };
  }
  return { ...base, status: "pass", detail: `Margin on file: ${margin}%. The bar is ${MARGIN_BAR}%.` };
}

function rolledUp(id: string, label: string, rule: string, checksRun: number | undefined): Mark {
  return {
    id,
    group: "Tier 1",
    screen: "record",
    label,
    rule,
    status: "not-measured",
    detail:
      checksRun === undefined
        ? "Not recorded. A check that was not run is not a pass."
        : `Not split out of the stored run of ${checksRun} checks. This row is not a pass.`,
  };
}

function probeMark(
  draft: DeskDraft,
  id: (typeof PROBES)[number],
  code: ProbeCode | null,
  asOf: string | undefined,
  deskP7: DeskP7Run | null = null,
): Mark {
  const copy = PROBE_COPY[id];
  const base = { id, group: "Tier 2" as const, screen: "check" as const, label: copy.label, rule: copy.rule };
  if (checkState(draft) !== "stored" || !deskProbeOverlayActive(draft) || code === null) {
    const stale = checkState(draft) === "stale";
    return {
      ...base,
      status: "not-measured",
      detail: stale ? "The case changed after the stored record. A stale probe is not a pass." : "Not recorded. A probe that was not run is not a pass.",
    };
  }
  if (code === "FAIL" && deskP7) {
    const gaps = deskP7.namedConcepts.slice(0, 4).join(", ");
    const suffix = deskP7.namedConcepts.length > 4 ? ", …" : "";
    return {
      ...base,
      status: "not-yet",
      detail: `FAIL on desk re-run ${asOf}. Cold-read named ${deskP7.namedConcepts.length} unexplained concepts (e.g. ${gaps}${suffix}). Library probes from ${deskP7.libraryProbeAsOf} unchanged.`,
    };
  }
  if (code === "FAIL") return { ...base, status: "not-yet", detail: `FAIL on ${asOf}.` };
  if (deskP7 && id === "P7") {
    return { ...base, status: "pass", detail: `PASS on desk re-run ${asOf}. Library probes from ${deskP7.libraryProbeAsOf} unchanged.` };
  }
  if (code === "PASS_DISCLOSED") return { ...base, status: "pass", detail: `PASS_DISCLOSED on ${asOf}. The instability is disclosed. This is not a FAIL.` };
  return { ...base, status: "pass", detail: `PASS on ${asOf}.` };
}

function tier3Status(draft: DeskDraft, filed: boolean | undefined): MarkStatus {
  if (checkState(draft) !== "stored" || !draft.probes || filed === undefined) return "not-measured";
  return filed ? "pass" : "not-yet";
}

function tier3Detail(draft: DeskDraft, filed: boolean | undefined): string {
  if (checkState(draft) === "stale") return "The case changed after the stored record.";
  if (!draft.probes || filed === undefined) return "Not recorded. A classroom run that was not filed is not verification.";
  return filed ? "A classroom run is on file." : "No classroom run is on file. This case is not verified.";
}
