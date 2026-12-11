import type { DeskP7Run } from "./atcP7";
import { mechanicalActonP7 } from "./actonP7";

/** Desk P7 re-run 2026-12-09 — library left P7 unrecorded; this run is on the 2.0 rebuild. */
export const ACTON_DESK_P7: DeskP7Run = {
  asOf: "2026-12-09",
  caseId: "acton-survey",
  source: "math-builder-2.0-desk",
  libraryProbeAsOf: "2026-08-20",
  verdict: "PASS",
  mechanical: mechanicalActonP7(),
  namedConcepts: [],
  unpicturableCentral: null,
  coldReadNote:
    "Packet glosses sampling terms via Appendix G. Hypergeometric and Hamilton methods appear on the data tab with source links. No unexplained jargon beyond the pass bar.",
};