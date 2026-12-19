/** Appendix presentation for House Plans data tab. */

import type { GlossaryEntry } from "./glossary";

export const HOUSE_PLANS_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "Appendix C", "Appendix D", "S1"] as const;

export const HOUSE_PLANS_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Percent",
    kind: "math",
    def: "The loan covers 90% of total project cost. Finding the whole from a part and a percent is the ceiling step \u2014 not a floor-plan winner.",
    href: "https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-fractions-decimals/cc-7th-percent-word-problems/v/another-percent-word-problem",
  },
];

export const HOUSE_PLANS_SOURCES = [
  {
    id: "S1",
    label: "CFPB \u2014 What is a construction loan?",
    href: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-construction-loan-en-108/",
    note: "How construction loans pay out. Not the Davidsons' ceiling.",
  },
] as const;

export const HOUSE_PLANS_IMAGES = [
  {
    src: "/images/house-plans/family-rv.jpg",
    alt: "Family RV at a campsite",
    caption: "RV at a campsite. Temporary-housing context \u2014 not the Davidson lot and not a plan pick.",
  },
] as const;

export function housePlansDataText(): string {
  return [
    "Appendix A",
    "Appendix B",
    "Appendix C",
    "Appendix D",
    "S1",
    "Percent",
    ...HOUSE_PLANS_GLOSSARY.map((g) => g.label),
    ...HOUSE_PLANS_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingHousePlansFigures(text: string): string[] {
  return HOUSE_PLANS_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function housePlansPresentationGaps(): string[] {
  return missingHousePlansFigures(housePlansDataText());
}
