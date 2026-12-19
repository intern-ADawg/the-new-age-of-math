/** Appendix presentation for Wildfire data tab. */

import type { GlossaryEntry } from "./glossary";

export const WILDFIRE_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export const WILDFIRE_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Rate of spread",
    kind: "math",
    def: "How fast the fire line moves, here in chains per hour. Miles to town divided by that rate is lead time — not which town to deploy to.",
    href: "https://www.nwcg.gov/term/glossary/rate-of-spread",
  },
];

export const WILDFIRE_SOURCES = [
  {
    id: "S1",
    label: "NWCG — Rate of spread",
    href: "https://www.nwcg.gov/term/glossary/rate-of-spread",
    note: "The spread term the hours calculation uses. Not a deployment pick.",
  },
] as const;

export const WILDFIRE_IMAGES = [
  {
    src: "/images/wildfire/nifc.jpg",
    alt: "Fire season briefing at the National Interagency Fire Center",
    caption: "National Interagency Fire Center briefing, Boise. Command context — not Dobson's pick.",
  },
] as const;

export function wildfireDataText(): string {
  return [
    "San Fernando",
    "Santa Clarita",
    "Appendix A",
    "Appendix B",
    "S1",
    ...WILDFIRE_GLOSSARY.map((g) => g.label),
    ...WILDFIRE_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingWildfireFigures(text: string): string[] {
  return WILDFIRE_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function wildfirePresentationGaps(): string[] {
  return missingWildfireFigures(wildfireDataText());
}
