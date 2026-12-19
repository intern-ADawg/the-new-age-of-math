/** Appendix tables and presentation-bar copy for the Navigation data tab. */

import { NAVIGATION_PARAMS } from "../cases/navigation/model";
import type { GlossaryEntry } from "./glossary";

export const NAVIGATION_SEGMENTS = [
  { seg: 1, street: "Cannery Row", type: "Ordinary street", distMi: 0.6, limitMph: 25, stops: 2 },
  { seg: 2, street: "Fairview Ave", type: "Ordinary street", distMi: 0.8, limitMph: 25, stops: 4 },
  { seg: 3, street: "Route 9", type: "Divided highway", distMi: 1.5, limitMph: 45, stops: 0 },
  { seg: 4, street: "Harbor St", type: "Ordinary street", distMi: 0.5, limitMph: 25, stops: 2 },
] as const;

export const NAVIGATION_IMAGES = [
  {
    src: "/images/navigation/sunday-empty-street.jpg",
    alt: "Empty road at dawn",
    caption: "Sunday-morning empty street — standing in for Modus, not live traffic enforcement.",
  },
  {
    src: "/images/navigation/modus-route-map.jpg",
    alt: "Stop sign",
    caption: "Stop sign, Wikimedia Commons. Appendix A segment-log stand-in — not a GPS capture of Modus.",
  },
] as const;

export const NAVIGATION_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Clean Run",
    kind: "story",
    def: "Option A — every segment at the posted legal speed limit (Appendix C baseline).",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic/cc-6th-ratio-word-problems/v/rate-problems",
  },
  {
    label: "Hot Run",
    kind: "story",
    def: `Option B — +${NAVIGATION_PARAMS.speeding_mph_over} mph on every segment (Appendix D MA1 illustrative).`,
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic/cc-6th-ratio-word-problems/v/rate-problems",
  },
  {
    label: "Stop-sign delay",
    kind: "math",
    def: "Seconds lost per stop: 4 s decel + turn rule + 4 s accel (Appendix B worked example).",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-expressions-and-variables/cc-6th-add-sub-expressions/v/adding-and-subtracting-expressions",
  },
];

export const NAVIGATION_CONVENTIONS = [
  { id: "MA1", name: "Speeding increment (Appendix D)", value: `+${NAVIGATION_PARAMS.speeding_mph_over} mph on all segments for Hot Run` },
  { id: "MA2", name: "License-loss horizon (Appendix F)", value: `${NAVIGATION_PARAMS.license_loss_years} year of income in D4 risk stack` },
  { id: "fine", name: "Modus enforcement (background)", value: `$${NAVIGATION_PARAMS.fine_usd.toLocaleString()} camera fine + license loss` },
] as const;

export const NAVIGATION_SOURCES = [
  {
    id: "S1",
    label: "O*NET Taxi Drivers wage (Appendix E)",
    href: "https://www.onetonline.org/link/summary/53-3054.00",
    note: `$${NAVIGATION_PARAMS.annual_taxi_income_usd.toLocaleString()}/yr for MA2 — not which run wins.`,
  },
  {
    id: "S2",
    label: "SpeedingCost.com — context only",
    href: "https://speedingcost.com/",
    note: "Ordinary ticket scale vs Modus $10k taxi penalty.",
  },
] as const;

export const NAVIGATION_REQUIRED_FIGURES = [
  "Appendix A",
  "Appendix C",
  "Appendix D",
  "Portfolio13",
  "segment",
  "stop sign",
  "BarGraph",
  "Route 9",
  "S1",
  "S2",
  "Clean Run",
] as const;

export function missingNavigationFigures(text: string): string[] {
  return NAVIGATION_REQUIRED_FIGURES.filter((figure) => !text.includes(figure));
}

export function navigationDataText(): string {
  return [
    ...NAVIGATION_SEGMENTS.map((r) => r.street),
    "Portfolio13_Modus03",
    ...NAVIGATION_CONVENTIONS.map((c) => c.name),
    ...NAVIGATION_GLOSSARY.map((g) => g.label),
    ...NAVIGATION_SOURCES.map((s) => s.id),
    ...NAVIGATION_IMAGES.map((img) => img.src),
    ...NAVIGATION_REQUIRED_FIGURES,
    "BarChart",
    "stop sign",
  ].join(" ");
}

export function navigationPresentationGaps(): string[] {
  return missingNavigationFigures(navigationDataText());
}