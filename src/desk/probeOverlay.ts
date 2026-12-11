/** Merge a desk P7 re-run onto the stored library probes for display only. */

import { deskP7Run } from "./atcP7Record";
import type { DeskDraft, ProbeCode, StoredProbes } from "./rules";

export function effectiveProbeCode(draft: DeskDraft, id: keyof StoredProbes): ProbeCode | null {
  if (id === "asOf" || id === "classroomRunFiled") return null;
  const desk = deskP7Run(draft.id);
  if (id === "P7" && desk) return desk.verdict;
  return draft.probes?.[id] ?? null;
}

export function probeTally(draft: DeskDraft): { recorded: number; failed: number; fails: number } {
  const ids = ["P1", "P2", "P3", "P4", "P5", "P6", "P7"] as const;
  const probes = draft.probes;
  if (!probes) return { recorded: 0, failed: 0, fails: 0 };
  let recorded = 0;
  let fails = 0;
  for (const id of ids) {
    const code = effectiveProbeCode(draft, id);
    if (code !== null) recorded += 1;
    if (code === "FAIL") fails += 1;
  }
  return { recorded, failed: fails, fails };
}