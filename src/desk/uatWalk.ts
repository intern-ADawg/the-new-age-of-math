import type { UatWalk } from "./intakeChecklist";

/** Filled only after a browser walk. An empty list means the walk is not done. */
export const UAT_WALKS: UatWalk[] = [
  {
    caseId: "a-coachs-dilemma",
    played: true,
    note: "Browser 27 Nov 2026: Play started overview-0.mp3, the voice was not paused, and the clock had reached 1.31 seconds. A scene layer was running the pulse animation.",
  },
  {
    caseId: "air-traffic-controller",
    played: true,
    note: "Browser 27 Nov 2026: Play started overview-0.mp3, the voice was not paused, and the clock had reached 1.37 seconds. A scene layer was running the pulse animation.",
  },
];

export function uatWalk(caseId: string): UatWalk | null {
  return UAT_WALKS.find((walk) => walk.caseId === caseId) ?? null;
}
