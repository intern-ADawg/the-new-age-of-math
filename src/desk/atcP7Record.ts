/**
 * Desk P7 re-run for Air Traffic Controller (2026-12-09).
 * Source: rebuilt case in this app. Library record from 2026-08-17 is unchanged.
 */

import type { DeskP7Run } from "./atcP7";
import { mechanicalAtcP7 } from "./atcP7";

import { ACTON_DESK_P7 } from "./actonP7Record";

export function deskP7Run(caseId: string): DeskP7Run | null {
  if (caseId === "air-traffic-controller") return ATC_DESK_P7;
  if (caseId === "acton-survey") return ACTON_DESK_P7;
  return null;
}

export const ATC_DESK_P7: DeskP7Run = {
  asOf: "2026-12-09",
  caseId: "air-traffic-controller",
  source: "math-builder-2.0-desk",
  libraryProbeAsOf: "2026-08-17",
  verdict: "FAIL",
  mechanical: mechanicalAtcP7(),
  namedConcepts: [
    "great-circle method",
    "%N1",
    "Mach number",
    "KIAS",
    "haversine",
    "indicated airspeed",
  ],
  unpicturableCentral: null,
  coldReadNote:
    "Fresh cold-read on desk-reviews/atc-p7-packet.md (packet from buildAtcP7Packet). Six unexplained real-world concepts — past the 0–1 pass bar. MCS-51: no central unpicturable invented mechanism named. Mechanical pre-screen: no sketch/graph deliverables triggered.",
};