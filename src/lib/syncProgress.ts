import { api } from "./api";
import { patchCaseJourney, type CaseJourney } from "./journey";
import { updateProgress, type CaseProgress } from "./storage";

export type ServerAssignmentProgress = {
  case_id: string;
  pick?: string | null;
  progress: {
    story: boolean;
    skill: boolean;
    read: boolean;
    notebook: boolean;
    decision: boolean;
    submitted: boolean;
    updated?: string;
  };
};

/** Overwrite local journey + catalog progress from Neon (signed-in hydrate). */
export function hydrateProgressFromServer(assignments: ServerAssignmentProgress[]) {
  for (const row of assignments) {
    const p = row.progress;
    patchCaseJourney(row.case_id, {
      story: p.story,
      skill: p.skill,
      read: p.read,
      notebook: p.notebook,
      decision: p.decision,
      submitted: p.submitted,
      pick: row.pick ?? null,
      updated: p.updated,
    });
    const curStatus: CaseProgress["status"] = p.submitted
      ? "submitted"
      : p.story || p.skill || p.notebook || p.decision
        ? "in-progress"
        : "not-started";
    updateProgress(row.case_id, {
      status: curStatus,
      updatedAt: p.updated ?? new Date().toISOString(),
      ...(p.submitted && p.updated ? { submittedAt: p.updated } : {}),
    });
  }
}

/** Persist journey locally and to Neon (when signed in). */
export async function syncProgress(
  caseId: string,
  patch: Partial<CaseJourney> & {
    pick?: string | null;
    submitted?: boolean;
    payload?: Record<string, unknown>;
  },
) {
  patchCaseJourney(caseId, patch);
  try {
    await api("/api/student/progress", {
      method: "POST",
      json: { caseId, ...patch },
    });
  } catch {
    // Offline / unsigned — local journey still updated.
  }
}
