/**
 * Desk P7 (accessibility) for Air Traffic Controller — run on the case rebuilt in this app.
 * Does not read or write the Math Builder library. MCS-48 shape: mechanical pre-screen + cold-read.
 */

import { ATC_IMAGES } from "../data/atcCase";
import { buildDeskP7Packet } from "./deskP7Packet";
import type { DeskP7Mechanical } from "./deskP7Common";
export type { DeskP7Mechanical, DeskP7Run } from "./deskP7Common";

const VISUAL_KEYWORD =
  /\b(sketch|diagram|draw|plot|graph of|bar graph|bar chart|pie chart|histogram|scatter plot|line graph)\b/i;

/** Same deliverable wording as the library case.json (2026-08-17). */
export const ATC_DELIVERABLES: { id: string; text: string }[] = [
  {
    id: "D1",
    text: "A steady-state fuel-flow rate: the mean of Appendix E's plateaued readings (5 m 05 s onward), rounded to one decimal place.",
  },
  {
    id: "D2",
    text: "A total-fuel-burned calculation for Option A (return to OGG): pre-failure burn (Appendix F) plus D1's rate over the 1,200-mile return distance (Appendix A).",
  },
  {
    id: "D3",
    text: "The same total-fuel-burned calculation for Option B (divert to SFO), using the 1,214-mile distance from the current position to SFO (Appendix A).",
  },
  {
    id: "D4",
    text: "A side-by-side comparison table, in both gallons and liters, of the fuel remaining at touchdown for Option A vs. Option B.",
  },
  {
    id: "D5",
    text: "Using Appendix C, the recommended long-range cruise setting (KIAS) at the aircraft's current weight and altitude after the engine failure.",
  },
];

/** Student-facing packet — CaseTerms gloss on the Hero route (desk P7 re-run 2026-12-18). */
export function buildAtcP7Packet(): string {
  return buildDeskP7Packet("air-traffic-controller");
}

export type AtcP7Mechanical = DeskP7Mechanical;

export function mechanicalAtcP7(): AtcP7Mechanical {
  const matched = ATC_DELIVERABLES.filter((d) => VISUAL_KEYWORD.test(d.text)).map((d) => d.id);
  const visualCount = ATC_IMAGES.length + 2; // data bar chart + film surfaces with photographs
  if (matched.length > 0 && visualCount === 0) {
    return {
      status: "FAIL",
      matchedDeliverables: matched,
      visualCount,
      detail: `Deliverable(s) ${matched.join(", ")} ask for a sketch or graph, and this build has no real visual.`,
    };
  }
  return {
    status: "PASS",
    matchedDeliverables: matched,
    visualCount,
    detail:
      matched.length === 0
        ? "No deliverable asks for a sketch, diagram, or graph. Mechanical missing-visual check is not triggered."
        : `${visualCount} real visual(s) in this build for ${matched.length} matched deliverable(s).`,
  };
}

