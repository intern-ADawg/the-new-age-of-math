/** Where a case sits. Derived from the draft. This does not move the case. */

import { hasDrivingAgeFormat } from "./builtFormat";
import { probeTally } from "./probeOverlay";
import type { DeskDraft } from "./rules";
import { checkState } from "./rules";

export type StepState = "done" | "open" | "not-recorded";

export type Step = {
  id: string;
  label: string;
  state: StepState;
  detail: string;
};

export function ladder(draft: DeskDraft): Step[] {
  const current = checkState(draft) === "stored";
  const blockers = current ? draft.check?.blockers : undefined;
  const probes = current ? draft.probes : null;
  const probeOverlay = current && (probes !== null || draft.check);
  const tally = probeOverlay ? probeTally(draft) : { recorded: 0, fails: 0 };
  const started = draft.hook.trim().length > 0;

  return [
    {
      id: "draft",
      label: "Draft",
      state: started ? "done" : "open",
      detail: started ? "The case has a hook." : "The hook is still empty.",
    },
    {
      id: "format",
      label: "Driving Age format",
      state: hasDrivingAgeFormat(draft.id) ? "done" : "open",
      detail: hasDrivingAgeFormat(draft.id)
        ? "Story, video, warm-up, dilemma, data, notebook, twist, and submit are in this app."
        : "Story, video, and warm-up are not built in this app. The published page is not this format.",
    },
    {
      id: "blockers",
      label: "Tier 1 blockers",
      state: blockers === undefined ? "not-recorded" : blockers === 0 ? "done" : "open",
      detail:
        blockers === undefined
          ? "No current check is on file."
          : blockers === 0
            ? "0 blockers on file."
            : `${blockers} blockers on file.`,
    },
    {
      id: "probes",
      label: "Tier 2 probes",
      state:
        !probeOverlay || tally.recorded === 0
          ? "not-recorded"
          : tally.fails > 0 || tally.recorded < 7
            ? "open"
            : "done",
      detail:
        !probeOverlay || tally.recorded === 0
          ? "No probes are recorded. A probe that was not run is not a pass."
          : `${tally.recorded} of 7 recorded, ${tally.fails} FAIL.`,
    },
    {
      id: "published",
      label: "Published",
      state: draft.check?.publishedOn ? "done" : "not-recorded",
      detail: draft.check?.publishedOn
        ? `Published on the pipeline file: ${draft.check.publishedOn}.`
        : "Not published from this desk.",
    },
    {
      id: "verified",
      label: "Verified",
      state: probes?.classroomRunFiled ? "done" : probes ? "open" : "not-recorded",
      detail: probes?.classroomRunFiled
        ? "A classroom run is on file."
        : probes
          ? "No classroom run is on file."
          : "No classroom run is recorded.",
    },
  ];
}

/** The first step that is still open. Null when every recorded step is done. */
export function openStep(steps: Step[]): Step | null {
  return steps.find((step) => step.state === "open") ?? null;
}
