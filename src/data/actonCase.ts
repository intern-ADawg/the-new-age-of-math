import type { GlossaryEntry } from "./glossary";

export const ACTON_IMAGES = [
  {
    src: "/images/acton-survey/austin-texas.jpg",
    alt: "Austin, Texas area",
    caption: "Acton Academy main campus area — Austin, Texas.",
  },
  {
    src: "/images/acton-survey/boise-idaho.jpg",
    alt: "Boise, Idaho area",
    caption: "Heroes Academy — Boise, Idaho region.",
  },
  {
    src: "/images/acton-survey/irving-texas.jpg",
    alt: "Irving, Texas area",
    caption: "The Humanist Academy — Irving, Texas region.",
  },
  {
    src: "/images/acton-survey/wichita-kansas.jpg",
    alt: "Wichita, Kansas area",
    caption: "Wonder — Wichita, Kansas region.",
  },
  {
    src: "/images/acton-survey/grand-rapids.jpg",
    alt: "Grand Rapids, Michigan area",
    caption: "Journey Academy — Grand Rapids, Michigan region.",
  },
  {
    src: "/images/acton-survey/guatemala-city.jpg",
    alt: "Guatemala City area",
    caption: "Acton Academy Guatemala — Guatemala City region.",
  },
  {
    src: "/images/acton-survey/tegucigalpa.jpg",
    alt: "Tegucigalpa, Honduras area",
    caption: "Acton Academy Honduras — Tegucigalpa region.",
  },
  {
    src: "/images/acton-survey/houston-texas.jpg",
    alt: "Houston, Texas area",
    caption: "Acton Woodlands — Houston, Texas region.",
  },
  {
    src: "/images/acton-survey/washington-dc.jpg",
    alt: "Washington, DC area",
    caption: "Acton Academy Washington DC region.",
  },
] as const;

export const ACTON_BACKGROUND = [
  "Each campus already has its own learner nickname — Eagles, Heroes, Explorers, and others. That local name is not the debate. Jeff and Laura want a network-wide answer before they step back: should every Acton campus adopt one common learner mascot on top of those nicknames, and if so which one?",
  "The survey asks each reached learner two questions by phone — (1) adopt one common mascot? (2) if yes, which mascot? You design how 142 learners are chosen; you do not pick the mascot in this case. Jeff dials personally, with a guide on every campus helping schedule.",
  "Jeff will conduct the survey by personal phone call — he calls each campus guide, who puts a learner on the line. Every guide coordination call and every learner interview runs 15–20 minutes (Appendix A).",
  "The roster is restricted to campuses with at least two studios: fifty campuses, 1,420 learners total (Appendix B). The sample target is 142 learners — exactly 10% of the population.",
  "Xander Morgan must choose how those 142 learners are drawn: simple random sample across all IDs, or stratified sample with proportionate draws from each campus. Jeff places every call personally — total call time must fit the three-month runway (Appendix D).",
] as const;

export const ACTON_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Population",
    kind: "math",
    def: "The whole group being studied — here, all 1,420 learners across the 50 eligible campuses.",
    href: "https://www.mathsisfun.com/definitions/population.html",
  },
  {
    label: "Sample",
    kind: "math",
    def: "A selection taken from a larger population, used to learn about the whole group.",
    href: "https://www.mathsisfun.com/definitions/sample.html",
  },
  {
    label: "Sample Size",
    kind: "math",
    def: "How many members are included in the sample — 142 in this case.",
    href: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
  },
  {
    label: "Simple Random Sampling",
    kind: "math",
    def: "Every possible group of n individuals is equally likely to be chosen.",
    href: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
  },
  {
    label: "Stratified Sampling",
    kind: "math",
    def: "Divide the population into strata and take a proportionate number from each group.",
    href: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
  },
  {
    label: "Combination",
    kind: "math",
    def: "A selection where order does not matter — the basis of the hypergeometric shutout formula.",
    href: "https://www.mathsisfun.com/combinatorics/combinations-permutations.html",
  },
  {
    label: "Percent",
    kind: "math",
    def: "A ratio compared to 100 — per hundred.",
    href: "https://www.khanacademy.org/math/get-ready-for-6th-grade/x55793c7ff6b02d3d:get-ready-for-ratios-rates-and-percentages",
  },
  {
    label: "Proportion",
    kind: "math",
    def: "A statement that two ratios (or fractions) are equal.",
    href: "https://www.mathsisfun.com/definitions/proportion.html",
  },
  {
    label: "Bar Graph",
    kind: "math",
    def: "Rectangular bars compare values across categories.",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-data-statistics",
  },
  {
    label: "Time",
    kind: "math",
    def: "Hours and minutes — used here to total Jeff's call-time budget.",
    href: "https://www.mathsisfun.com/time.html",
  },
];

export const ACTON_HOWTO: { phrase: string; term: string }[] = [
  { phrase: "how to find the percent of a number", term: "Percent" },
  { phrase: "how to convert numbers to percents", term: "Percent" },
  { phrase: "how to find a missing amount in a proportion", term: "Proportion" },
  { phrase: "how to round a number to a specified place value", term: "Rounding" },
  { phrase: "how to convert between units of time", term: "Time" },
  { phrase: "how to multiply any two numbers", term: "Multiplication" },
];

export const ACTON_SOURCES = [
  {
    id: "S1",
    claim: "2021 Acton learner roster",
    href: "https://www.actonacademy.org/",
    detail: "Internal Journey Tracker export — 1,420 learners, 50 campuses",
  },
  {
    id: "S2",
    claim: "Hypergeometric distribution",
    href: "https://stats.libretexts.org/Bookshelves/Statistics/Mostly_Harmless_Statistics_(Webb)/05%3A_Probability_Distributions/5.05%3A_Hypergeometric_Distribution",
    detail: "Mostly Harmless Statistics §5.5",
  },
  {
    id: "S3",
    claim: "Hamilton apportionment",
    href: "https://math.libretexts.org/Bookshelves/Precalculus/Ready%2C_Set%2C_Go%3A_Trigonometry/07%3A_Percents_and_Apportionment/7.12%3A_Apportionment_-_Hamiltons_Method",
    detail: "Largest-remainder method for stratified nᵢ",
  },
] as const;

/** Published figures that must remain visible on the data surfaces. */
export const ACTON_REQUIRED_FIGURES = [
  "1,420",
  "142",
  "50",
  "15–20",
  "17.5",
  "3 months",
  "S1",
  "S2",
  "S3",
  "MA1",
  "MA2",
  "Hamilton",
  "hypergeometric",
  "Appendix A",
  "Appendix B",
  "Appendix C",
  "Appendix D",
  "Appendix E",
  "Appendix F",
  "Appendix G",
] as const;

export const ACTON_SAMPLE_N = 142;

export function missingActonFigures(text: string): string[] {
  return ACTON_REQUIRED_FIGURES.filter((figure) => !text.includes(figure));
}

export function actonDataText(): string {
  return [
    ...ACTON_BACKGROUND,
    ...ACTON_IMAGES.map((img) => img.src),
    ...ACTON_GLOSSARY.map((g) => g.label),
    ...ACTON_SOURCES.map((s) => s.id),
    ...ACTON_REQUIRED_FIGURES,
    "BarGraph",
    "campus roster",
  ].join(" ");
}

export function actonPresentationGaps(): string[] {
  return missingActonFigures(actonDataText());
}