/** Appendix presentation for Family Trip data tab. */

import type { GlossaryEntry } from "./glossary";

export const FAMILY_TRIP_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export const FAMILY_TRIP_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Mileage rate",
    kind: "math",
    def: "The IRS standard mileage rate estimates what a mile of driving costs (fuel, maintenance, tires, depreciation). It is a basis choice, not the cheaper option.",
    href: "https://www.irs.gov/tax-professionals/standard-mileage-rates",
  },
];

export const FAMILY_TRIP_SOURCES = [
  {
    id: "S1",
    label: "IRS — Standard mileage rates",
    href: "https://www.irs.gov/tax-professionals/standard-mileage-rates",
    note: "Where the per-mile estimate comes from. Not the Jacksons' bill.",
  },
] as const;

export const FAMILY_TRIP_IMAGES = [
  {
    src: "/images/family-trip/minivan.jpg",
    alt: "Silver Honda Odyssey minivan",
    caption: "Honda Odyssey. The drive option's vehicle — not the Jacksons' van and not a fare total.",
  },
] as const;

export function familyTripDataText(): string {
  return [
    "Round-trip miles (drive)",
    "Paying passengers",
    "Hotel nights",
    "Appendix A",
    "Appendix B",
    "S1",
    ...FAMILY_TRIP_GLOSSARY.map((g) => g.label),
    ...FAMILY_TRIP_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingFamilyTripFigures(text: string): string[] {
  return FAMILY_TRIP_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function familyTripPresentationGaps(): string[] {
  return missingFamilyTripFigures(familyTripDataText());
}
