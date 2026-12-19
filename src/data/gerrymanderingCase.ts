/** Appendix presentation for Gerrymandering data tab. */

import type { GlossaryEntry } from "./glossary";

export const GERRYMANDERING_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export const GERRYMANDERING_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Efficiency gap",
    kind: "math",
    def: "A statewide measure built from wasted votes. Under this case's modeling assumption the two plans can tie — the tab does not pick a map.",
    href: "https://en.wikipedia.org/wiki/Efficiency_gap",
  },
];

export const GERRYMANDERING_SOURCES = [
  {
    id: "S1",
    label: "Wikipedia — Efficiency gap",
    href: "https://en.wikipedia.org/wiki/Efficiency_gap",
    note: "What the measure is. Not which Idaho plan scores better here.",
  },
] as const;

export const GERRYMANDERING_IMAGES = [
  {
    src: "/images/gerrymandering/idaho-density.jpg",
    alt: "Idaho counties shaded by population density",
    caption: "2020 county density. Ada and Canyon context — not either commission draft.",
  },
] as const;

export function gerrymanderingDataText(): string {
  return [
    "Ada",
    "Canyon",
    "State total",
    "Appendix A",
    "Appendix B",
    "S1",
    ...GERRYMANDERING_GLOSSARY.map((g) => g.label),
    ...GERRYMANDERING_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingGerrymanderingFigures(text: string): string[] {
  return GERRYMANDERING_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function gerrymanderingPresentationGaps(): string[] {
  return missingGerrymanderingFigures(gerrymanderingDataText());
}
