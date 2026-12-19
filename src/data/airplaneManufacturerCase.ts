/** Appendix presentation for Airplane Manufacturer data tab. */

import type { GlossaryEntry } from "./glossary";

export const AIRPLANE_MANUFACTURER_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export const AIRPLANE_MANUFACTURER_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Cut speed",
    kind: "math",
    def: "How fast the laser travels along a cut path, in meters per minute. Path length divided by this speed is cut time — not which part wins.",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic/cc-6th-rate/v/introduction-to-rates",
  },
];

export const AIRPLANE_MANUFACTURER_SOURCES = [
  {
    id: "S1",
    label: "Khan Academy — Rates",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic/cc-6th-rate/v/introduction-to-rates",
    note: "Cut time is path length divided by cut speed. Not the D8 pick.",
  },
] as const;

export const AIRPLANE_MANUFACTURER_IMAGES = [
  {
    src: "/images/airplane-manufacturer/laser-cutter.jpg",
    alt: "Industrial laser cutting metal",
    caption: "Fiber-laser cutter. The machine in the pitch — not a parts-per-sheet answer.",
  },
] as const;

export function airplaneManufacturerDataText(): string {
  return [
    "Cut speed",
    "Load time",
    "Sheet size",
    "Appendix A",
    "Appendix B",
    "S1",
    ...AIRPLANE_MANUFACTURER_GLOSSARY.map((g) => g.label),
    ...AIRPLANE_MANUFACTURER_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingAirplaneManufacturerFigures(text: string): string[] {
  return AIRPLANE_MANUFACTURER_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function airplaneManufacturerPresentationGaps(): string[] {
  return missingAirplaneManufacturerFigures(airplaneManufacturerDataText());
}
