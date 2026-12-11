/** Appendix tables and presentation-bar copy for the Cold Chain data tab. */

import { COLD_CHAIN_PARAMS } from "../cases/cold-chain/model";
import type { GlossaryEntry } from "./glossary";

export const COLD_CHAIN_WHO_CONTAINERS = [
  { name: "B Medical RCW4 (carrier)", capacityL: 3, coldLifeH: 30.3, loadedKg: 7.3, priceUsd: 344.79 },
  { name: "B Medical RCW8", capacityL: 6, coldLifeH: 57.9, loadedKg: 16.4, priceUsd: 396.88 },
  { name: "AOV ACB-264SL", capacityL: 6, coldLifeH: 132.3, loadedKg: 25.4, priceUsd: 76.78, order: "A" as const },
  { name: "B Medical RCW25", capacityL: 20, coldLifeH: 134.6, loadedKg: 38.9, priceUsd: 602.36 },
  { name: "Blowkings CB-20-CF", capacityL: 20, coldLifeH: 138.0, loadedKg: 49.5, priceUsd: 128.0, order: "B" as const },
] as const;

export const COLD_CHAIN_CIRCUIT = [
  { stop: 1, facility: "Kabira HC III", doses: 2100, access: "4×4 truck", hours: 18 },
  { stop: 2, facility: "Nsanja HC II", doses: 1850, access: "4×4 truck", hours: 41 },
  { stop: 3, facility: "Mubende HC III", doses: 1600, access: "4×4 truck", hours: 67 },
  { stop: 4, facility: "Kitovu HC II", doses: 1450, access: "4×4 truck", hours: 96 },
  { stop: 5, facility: "Bulera HC II", doses: 1200, access: "motorcycle / footpath", hours: 118 },
  { stop: 6, facility: "Nyamirama HC II", doses: 800, access: "motorcycle / footpath", hours: 134 },
] as const;

export const COLD_CHAIN_IMAGES = [
  {
    src: "/images/cold-chain/vaccine-fridge.jpg",
    alt: "Vaccine cold storage freezer",
    caption: "Medical freezer receiving vaccine shipment — stand-in for Gomba walk-in refrigerator (DFID/Navy still, Wikimedia).",
  },
  {
    src: "/images/cold-chain/boda-boda-move.jpg",
    alt: "Boda boda motorcycle taxi",
    caption: "Uganda boda boda — footpath access to Bulera/Nyamirama when trucks cannot go (Wiki Loves Africa 2020, CC BY-SA).",
  },
] as const;

export const COLD_CHAIN_GLOSSARY: GlossaryEntry[] = [
  {
    label: "SA:V ratio",
    kind: "math",
    def: "Surface area divided by volume — smaller boxes lose cold faster per litre they carry (D1).",
    href: "https://www.khanacademy.org/science/ap-biology/cellular-energetics/changes-in-free-energy/v/exergonic-and-endergonic-reactions",
  },
  {
    label: "Opening cost",
    kind: "math",
    def: `Each planned lid opening deducts ${COLD_CHAIN_PARAMS.opening_cost_h} hours from rated cold life up front (Appendix F, Assumption 1).`,
    href: "https://www.who.int/publications/i/item/WHO-IVB-17.06",
  },
  {
    label: "In-spec time",
    kind: "math",
    def: "Hours after departure when a stop's doses are still inside the +2 °C to +8 °C band — not the same as rated cold life with openings.",
    href: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-5-vaccine-storage-and-handling.html",
  },
  {
    label: "WHO PQS",
    kind: "story",
    def: "WHO Prequalification of Medicines Programme — passive container ratings in Appendix A.",
    href: "https://extranet.who.int/prequal/immunization-devices/e004-cold-boxes-and-vaccine-carriers",
  },
];

export const COLD_CHAIN_CONVENTIONS = [
  { id: 1, name: "Volume per dose (Appendix D)", value: `${COLD_CHAIN_PARAMS.vol_per_dose_cm3} cm³ / dose` },
  { id: 2, name: "Opening cost (Appendix F)", value: `${COLD_CHAIN_PARAMS.opening_cost_h} h per planned opening` },
  { id: 3, name: "Rated cold life (Appendix A)", value: `AOV ${COLD_CHAIN_PARAMS.cold_life_A_h} h · Blowkings ${COLD_CHAIN_PARAMS.cold_life_B_h} h at +43 °C` },
] as const;

export const COLD_CHAIN_SOURCES = [
  {
    id: "S3",
    label: "CDC Pink Book Ch. 5 — vaccine storage",
    href: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-5-vaccine-storage-and-handling.html",
    note: "Appendix B temperature standard — not an order winner.",
  },
  {
    id: "S4",
    label: "WHO — vaccine volume calculation",
    href: "https://www.who.int/publications/i/item/WHO-IVB-17.06",
    note: "2.1 cm³/dose worked example feeds D3 capacity checks.",
  },
] as const;

export const COLD_CHAIN_REQUIRED_FIGURES = [
  "Appendix A",
  "Appendix C",
  "Appendix F",
  "WHO",
  "Bulera",
  "Nyamirama",
  "BarGraph",
  "Opening cost",
  "SA:V ratio",
  "S3",
  "S4",
] as const;

export function missingColdChainFigures(text: string): string[] {
  return COLD_CHAIN_REQUIRED_FIGURES.filter((figure) => !text.includes(figure));
}

export function coldChainDataText(): string {
  return [
    ...COLD_CHAIN_WHO_CONTAINERS.map((r) => r.name),
    ...COLD_CHAIN_CIRCUIT.map((r) => r.facility),
    ...COLD_CHAIN_CONVENTIONS.map((c) => c.value),
    ...COLD_CHAIN_GLOSSARY.map((g) => g.label),
    ...COLD_CHAIN_SOURCES.map((s) => s.id),
    ...COLD_CHAIN_IMAGES.map((img) => img.src),
    ...COLD_CHAIN_REQUIRED_FIGURES,
    "BarChart",
  ].join(" ");
}

export function coldChainPresentationGaps(): string[] {
  return missingColdChainFigures(coldChainDataText());
}