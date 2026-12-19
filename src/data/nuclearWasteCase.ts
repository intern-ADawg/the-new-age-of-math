/** Appendix presentation for Nuclear Waste data tab. */

import type { GlossaryEntry } from "./glossary";

export const NUCLEAR_WASTE_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "Appendix C", "S1"] as const;

export const NUCLEAR_WASTE_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Cylinder",
    kind: "math",
    def: "A solid with two parallel circular bases. Isolation's barrels and each fuel rod are cylinders \u2014 volume uses \u03c0r\u00b2h.",
    href: "https://www.khanacademy.org/math/geometry/hs-geo-solids/hs-geo-volume-cylinders/v/cylinder-volume",
  },
];

export const NUCLEAR_WASTE_SOURCES = [
  {
    id: "S1",
    label: "NRC \u2014 Dry cask storage of spent nuclear fuel",
    href: "https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/dry-cask-storage",
    note: "How dry casks are built and monitored. Not this award.",
  },
] as const;

export const NUCLEAR_WASTE_IMAGES = [
  {
    src: "/images/nuclear-waste/hearing-room.jpg",
    alt: "Hearing room",
    caption: "Hearing-room photograph. Commission context \u2014 not Region Three and not a bid winner.",
  },
] as const;

export function nuclearWasteDataText(): string {
  return [
    "Appendix A",
    "Appendix B",
    "Appendix C",
    "S1",
    "Cylinder",
    ...NUCLEAR_WASTE_GLOSSARY.map((g) => g.label),
    ...NUCLEAR_WASTE_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingNuclearWasteFigures(text: string): string[] {
  return NUCLEAR_WASTE_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function nuclearWastePresentationGaps(): string[] {
  return missingNuclearWasteFigures(nuclearWasteDataText());
}
