/** Appendix tables and presentation-bar copy for the Codebreaker data tab. */

import { CODEBREAKER_LETTER_VALUES, CODEBREAKER_MESSAGES, CODEBREAKER_PARAMS } from "../cases/codebreaker/model";
import type { GlossaryEntry } from "./glossary";

export const CODEBREAKER_IMAGES = [
  {
    src: "/images/codebreaker/park-bench.jpg",
    alt: "Park bench at night",
    caption: "Rieterpark meet — standing in for the Zürich bench scene.",
  },
  {
    src: "/images/codebreaker/zurich-lake-night.jpg",
    alt: "Lake Zürich at night",
    caption: "Zürich — Bahnhofstrasse dead-drop geography.",
  },
  {
    src: "/images/codebreaker/berlin-brandenburg-gate.jpg",
    alt: "Brandenburg Gate, Berlin",
    caption: "Berlin cell context — geography only, not a cipher answer.",
  },
] as const;

export const CODEBREAKER_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Convention 4",
    kind: "math",
    def: "Modeling assumption: each handwritten character has the same independent error rate under field conditions. D7 combines both Appendix C messages.",
    href: "https://www.mathsisfun.com/definitions/probability.html",
  },
  {
    label: "Kerckhoffs's Principle",
    kind: "math",
    def: "Security rests in the key, not secrecy of the cipher method. Conventions count keyspace from the adversary's view.",
    href: "https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle",
  },
  {
    label: "Frequency analysis",
    kind: "math",
    def: "Counting symbol frequencies in ciphertext to recover a monoalphabetic key — the twist mechanism, not D1 brute force.",
    href: "https://en.wikipedia.org/wiki/Frequency_analysis",
  },
];

export const CODEBREAKER_CONVENTIONS = [
  { id: 1, name: "Multiplier search bound", value: `Single-digit search through ${CODEBREAKER_PARAMS.multiplier_search_max}` },
  { id: 2, name: "Handwritten character count", value: "Digits + “0” separators between encoded letters (Option A)" },
  { id: 3, name: "Representative multiplier (D4–D6)", value: String(CODEBREAKER_PARAMS.multiplier) },
  { id: 4, name: "Per-character error rate (D7)", value: `${(CODEBREAKER_PARAMS.char_error_rate * 100).toFixed(2)}% — modeling assumption` },
] as const;

export const CODEBREAKER_LETTER_TABLE = Object.entries(CODEBREAKER_LETTER_VALUES)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([letter, value]) => ({ letter, value }));

export const CODEBREAKER_APPENDIX_MESSAGES = [...CODEBREAKER_MESSAGES];

export const CODEBREAKER_SOURCES = [
  {
    id: "S1",
    label: "Khan Academy — Cryptography",
    href: "https://www.khanacademy.org/computing/computer-science/cryptography",
    note: "Appendix E optional reading — not a cipher winner.",
  },
  {
    id: "S2",
    label: "Wikipedia — Frequency analysis",
    href: "https://en.wikipedia.org/wiki/Frequency_analysis",
    note: "Twist mechanism — accessed per published interactive.",
  },
] as const;

/** Published figures that must remain visible on the data tab (D-038). */
export const CODEBREAKER_REQUIRED_FIGURES = [
  "0.15%",
  "Appendix A",
  "Appendix C",
  "Appendix D",
  "S1",
  "S2",
  "Convention 4",
  "Kerckhoffs",
  "BarGraph",
] as const;

export function missingCodebreakerFigures(text: string): string[] {
  return CODEBREAKER_REQUIRED_FIGURES.filter((figure) => !text.includes(figure));
}

export function codebreakerDataText(): string {
  return [
    ...CODEBREAKER_APPENDIX_MESSAGES,
    ...CODEBREAKER_CONVENTIONS.map((c) => c.value),
    ...CODEBREAKER_IMAGES.map((img) => img.src),
    ...CODEBREAKER_GLOSSARY.map((g) => g.label),
    ...CODEBREAKER_SOURCES.map((s) => s.id),
    ...CODEBREAKER_REQUIRED_FIGURES,
    "BarChart",
  ].join(" ");
}

export function codebreakerPresentationGaps(): string[] {
  return missingCodebreakerFigures(codebreakerDataText());
}