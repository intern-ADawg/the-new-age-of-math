/**
 * Desk P7 (accessibility) for Air Traffic Controller — run on the case rebuilt in this app.
 * Does not read or write the Math Builder library. MCS-48 shape: mechanical pre-screen + cold-read.
 */

import { ATC_BACKGROUND, ATC_GLOSSARY, ATC_IMAGES, atcDataText } from "../data/atcCase";
import { ATC_STORY, ATC_TWIST } from "../data/atcStory";
import { WARMUPS } from "../data/warmup";
import type { ProbeCode } from "./rules";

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

function glossInline(text: string): string {
  let out = text;
  const used = new Set<string>();
  for (const term of ATC_GLOSSARY) {
    if (used.has(term.label)) continue;
    const re = new RegExp(`\\b${term.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (!re.test(out)) continue;
    used.add(term.label);
    out = out.replace(re, `${term.label} (${term.def})`);
  }
  return out;
}

/** Student-facing packet from this app's published surfaces (story, data, warm-up, notebook prompts, twist). */
export function buildAtcP7Packet(): string {
  const warmup = (WARMUPS["air-traffic-controller"] ?? []).map((item) =>
    [item.skill, item.prompt, ...item.choices, item.explain].join(" "),
  );
  const notebook = ATC_DELIVERABLES.map((d) => `${d.id}: ${d.text}`).join("\n");
  const blocks = [
    "# Air Traffic Controller — student packet (Math Builder 2.0 desk build)",
    "",
    "## Overview",
    ...ATC_STORY.map((p) => glossInline(p)),
    "",
    "## Background and data",
    ...ATC_BACKGROUND.map((p) => glossInline(p)),
    glossInline(atcDataText()),
    "",
    "## Warm-up",
    ...warmup.map(glossInline),
    "",
    "## Notebook deliverables",
    notebook,
    "",
    "## Twist",
    ...ATC_TWIST.map((p) => glossInline(p)),
    "",
    "## Visuals present in this app build",
    `Photographs and diagrams: ${ATC_IMAGES.length} credited images on the data and story surfaces; route track map; instrument and cruise tables; bar chart on the data page; animated story and twist frames with airport and aircraft photographs.`,
  ];
  return blocks.join("\n");
}

export type AtcP7Mechanical = {
  status: "PASS" | "FAIL";
  matchedDeliverables: string[];
  visualCount: number;
  detail: string;
};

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

export type DeskP7Run = {
  asOf: string;
  caseId: "air-traffic-controller" | "acton-survey";
  source: "math-builder-2.0-desk";
  libraryProbeAsOf: string;
  verdict: ProbeCode;
  mechanical: AtcP7Mechanical;
  /** Verbatim concepts named by the cold-read (question 1). */
  namedConcepts: string[];
  /** MCS-51: central unpicturable mechanism quoted, or null if none. */
  unpicturableCentral: string | null;
  coldReadNote: string;
};
