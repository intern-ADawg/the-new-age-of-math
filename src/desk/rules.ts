/** Desk rules for Math Builder 2.0. These judge a draft. They never rewrite it. */

export type Disposition = "cited" | "assumption" | "dropped";

export type NumberRow = {
  id: string;
  claim: string;
  value: string;
  disposition: Disposition | "";
  sourceId: string;
  sourceUrl: string;
};

export type StoredCheck = {
  asOf: string;
  checksRun: number;
  checksPass: number;
  gaps: number;
  blockers: number;
  verdict: string;
  verified: false;
  marginPct: number | null;
  /** When the margin was recorded, if that date is not the check date. */
  marginAsOf?: string;
  publishedOn: string | null;
};

export type ProbeCode = "PASS" | "PASS_DISCLOSED" | "FAIL";

/** A recorded Tier 2 run. A null probe was not run, and that is not a pass. */
export type StoredProbes = {
  asOf: string;
  P1: ProbeCode | null;
  P2: ProbeCode | null;
  P3: ProbeCode | null;
  P4: ProbeCode | null;
  P5: ProbeCode | null;
  P6: ProbeCode | null;
  P7: ProbeCode | null;
  classroomRunFiled: boolean;
};

export type DeskDraft = {
  id: string;
  title: string;
  readOnly: boolean;
  libraryWrite: false;
  hook: string;
  protagonist: string;
  optionA: string;
  optionB: string;
  numbers: NumberRow[];
  check: StoredCheck | null;
  /** Content stamp at the time the stored check was recorded. Null means never checked. */
  checkStamp: string | null;
  /** Tier 2 probes and the classroom-run flag. Null means none are recorded. */
  probes: StoredProbes | null;
  confirmStay: boolean;
  confirmNoLibraryWrite: boolean;
};

export type ScreenId = "hook" | "choice" | "numbers" | "check" | "publish";

export const SCREENS: { id: ScreenId; label: string }[] = [
  { id: "hook", label: "Hook" },
  { id: "choice", label: "Choice" },
  { id: "numbers", label: "Numbers" },
  { id: "check", label: "Check" },
  { id: "publish", label: "Publish" },
];

export function contentStamp(draft: DeskDraft): string {
  return JSON.stringify({
    hook: draft.hook,
    protagonist: draft.protagonist,
    optionA: draft.optionA,
    optionB: draft.optionB,
    numbers: draft.numbers,
  });
}

export function hookIssues(hook: string): string[] {
  const issues: string[] = [];
  if (!hook.trim()) issues.push("The hook is empty.");
  if (/\d/.test(hook)) {
    issues.push("The hook contains a digit. Needed numbers belong on the Numbers screen.");
  }
  return issues;
}

export function choiceIssues(draft: Pick<DeskDraft, "protagonist" | "optionA" | "optionB">): string[] {
  const issues: string[] = [];
  if (!draft.protagonist.trim()) issues.push("Name the person who has to choose.");
  if (!draft.optionA.trim() || !draft.optionB.trim()) issues.push("Write both options.");
  if (draft.optionA.trim() && draft.optionA.trim() === draft.optionB.trim()) {
    issues.push("The two options are the same. A case needs a real fork.");
  }
  return issues;
}

export function numberIssues(rows: NumberRow[]): string[] {
  if (rows.length === 0) return ["There are no figures yet."];
  const issues: string[] = [];
  rows.forEach((row, i) => {
    const where = `Figure ${i + 1}`;
    if (!row.disposition) issues.push(`${where} is not cited, an assumption, or dropped.`);
    if (!row.claim.trim()) issues.push(`${where} needs a description.`);
    if (row.disposition === "cited" && !row.sourceId.trim() && !row.sourceUrl.trim()) {
      issues.push(`${where} is cited but has no source.`);
    }
    if (row.disposition !== "dropped" && row.disposition && !row.value.trim()) {
      issues.push(`${where} is kept but has no value.`);
    }
  });
  return issues;
}

export type CheckState = "stored" | "not-run" | "stale";

export function checkState(draft: DeskDraft): CheckState {
  if (!draft.check || !draft.checkStamp) return "not-run";
  if (draft.checkStamp !== contentStamp(draft)) return "stale";
  return "stored";
}

export function checkLines(draft: DeskDraft): string[] {
  const state = checkState(draft);
  if (state === "not-run") {
    return ["This draft has not been checked. This desk does not invent a pass and does not rewrite the case."];
  }
  if (state === "stale") {
    return ["The case changed after the stored check. That check is stale. This desk will not repair it."];
  }
  const check = draft.check;
  if (!check) return ["This draft has not been checked."];
  return [
    `Stored result as of ${check.asOf}.`,
    `${check.checksRun} checks were run, ${check.checksPass} passed, ${check.gaps} gaps, ${check.blockers} blockers.`,
    `Verdict on file: ${check.verdict}.`,
    "Verified with a class: no.",
    check.publishedOn ? `Published in the library on ${check.publishedOn}.` : "Not published in the library.",
    check.marginPct === null ? "No margin is stored on this draft." : `Margin on file: ${check.marginPct}%.`,
  ];
}

export function screenIssues(screen: ScreenId, draft: DeskDraft): string[] {
  if (screen === "hook") return hookIssues(draft.hook);
  if (screen === "choice") return choiceIssues(draft);
  if (screen === "numbers") return numberIssues(draft.numbers);
  if (screen === "check") {
    const state = checkState(draft);
    if (state === "stored") return [];
    return checkLines(draft);
  }
  return canPublish(draft).ok ? [] : [canPublish(draft).reason];
}

export function canPublish(draft: DeskDraft): { ok: boolean; reason: string } {
  if (draft.readOnly) {
    return {
      ok: false,
      reason: "This case is already in the library. This desk will not write it back.",
    };
  }
  const earlier = [...hookIssues(draft.hook), ...choiceIssues(draft), ...numberIssues(draft.numbers)];
  if (earlier.length) return { ok: false, reason: earlier[0] };
  if (checkState(draft) !== "stored") {
    return { ok: false, reason: checkLines(draft)[0] };
  }
  if (!draft.confirmStay || !draft.confirmNoLibraryWrite) {
    return { ok: false, reason: "Both confirms are required, and neither one writes the library." };
  }
  return { ok: true, reason: "Ready to keep in this app. The library is not changed." };
}

/** A ready draft is marked kept here. libraryWrite stays false. */
export function markKept(draft: DeskDraft): DeskDraft {
  const gate = canPublish(draft);
  if (!gate.ok) throw new Error(gate.reason);
  return { ...draft, libraryWrite: false, readOnly: false };
}

export function blankDraft(id: string): DeskDraft {
  return {
    id,
    title: "Untitled case",
    readOnly: false,
    libraryWrite: false,
    hook: "",
    protagonist: "",
    optionA: "",
    optionB: "",
    numbers: [],
    check: null,
    checkStamp: null,
    probes: null,
    confirmStay: false,
    confirmNoLibraryWrite: false,
  };
}
