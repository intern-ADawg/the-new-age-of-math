import { useEffect, useState } from "react";
import { api } from "../lib/api";
import type { IntakeRow } from "./intakeChecklist";
import { machineIntakeGapCount, machineIntakeRows } from "./machineIntake";

export function useMachineIntake(caseId: string): {
  gapCount: number | null;
  rows: IntakeRow[] | null;
  audioLoadError: boolean;
} {
  const [clipNames, setClipNames] = useState<string[] | null>(null);
  const [audioLoadError, setAudioLoadError] = useState(false);

  useEffect(() => {
    let live = true;
    setClipNames(null);
    setAudioLoadError(false);
    api<{ clips: string[] }>(`/api/desk/story-audio/${caseId}`)
      .then((payload) => {
        if (!live) return;
        setClipNames(payload.clips ?? []);
        setAudioLoadError(false);
      })
      .catch(() => {
        if (!live) return;
        setClipNames(null);
        setAudioLoadError(true);
      });
    return () => {
      live = false;
    };
  }, [caseId]);

  if (clipNames === null) {
    return { gapCount: null, rows: null, audioLoadError };
  }
  const rows = machineIntakeRows(caseId, clipNames);
  return {
    gapCount: machineIntakeGapCount(caseId, clipNames),
    rows,
    audioLoadError: false,
  };
}