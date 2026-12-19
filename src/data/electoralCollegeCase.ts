/** Appendix presentation for Electoral College data tab. */

import type { GlossaryEntry } from "./glossary";

export const ELECTORAL_COLLEGE_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export const ELECTORAL_COLLEGE_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Swing rate",
    kind: "math",
    def: "Percentage points of support a half-day visit is assumed to move, taken from undecided voters. It is an input, not which states to fly to.",
    href: "https://www.archives.gov/electoral-college/about",
  },
];

export const ELECTORAL_COLLEGE_SOURCES = [
  {
    id: "S1",
    label: "National Archives — Electoral College",
    href: "https://www.archives.gov/electoral-college/about",
    note: "What an electoral vote is. Not this campaign's flight order.",
  },
] as const;

export const ELECTORAL_COLLEGE_IMAGES = [
  {
    src: "/images/electoral-college/us-map.png",
    alt: "Historical electoral vote count map",
    caption: "2021 electoral-count graphic. Wall-map context — not this case's strategy totals.",
  },
] as const;

export function electoralCollegeDataText(): string {
  return [
    "Flat fee per state",
    "Half-day visit",
    "Swing rate",
    "Budget",
    "Appendix A",
    "Appendix B",
    "S1",
    ...ELECTORAL_COLLEGE_GLOSSARY.map((g) => g.label),
    ...ELECTORAL_COLLEGE_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingElectoralCollegeFigures(text: string): string[] {
  return ELECTORAL_COLLEGE_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function electoralCollegePresentationGaps(): string[] {
  return missingElectoralCollegeFigures(electoralCollegeDataText());
}
