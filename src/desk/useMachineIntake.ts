import { useEffect, useState } from "react";
import { api } from "../lib/api";
import type { IntakeRow } from "./intakeChecklist";
import { machineIntakeGapCount, machineIntakeRows } from "./machineIntake";

export function useMachineIntake(caseId: string): {
  gapCount: number | null;
  rows: IntakeRow[] | null;
} {
  const [clipNames, setClipNames] = useState<string[] | null>(null);

  useEffect(() => {
    let live = true;
    setClipNames(null);
    api<{ clips: string[] }>(`/api/desk/story-audio/${caseId}`)
      .then((payload) => {
        if (live) setClipNames(payload.clips ?? []);
      })
      .catch(() => {
        if (live) setClipNames([]);
      });
    return () => {
      live = false;
    };
  }, [caseId]);

  if (clipNames === null) {
    return { gapCount: null, rows: null };
  }
  const rows = machineIntakeRows(caseId, clipNames);
  return { gapCount: machineIntakeGapCount(caseId, clipNames), rows };
}