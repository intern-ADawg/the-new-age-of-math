/** Appendix presentation for Cinema data tab. */

import type { GlossaryEntry } from "./glossary";

export const CINEMA_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "Appendix C", "S1"] as const;

export const CINEMA_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Mean",
    kind: "math",
    def: "A representative concession spend uses the midpoint of each band \u2014 a mean of the range ends \u2014 plus an assumed top-band figure. Not a profit winner.",
    href: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/mean-median-basics/v/mean-median-and-mode",
  },
];

export const CINEMA_SOURCES = [
  {
    id: "S1",
    label: "Stanford GSB \u2014 Why does movie popcorn cost so much?",
    href: "https://www.gsb.stanford.edu/insights/why-does-movie-popcorn-cost-so-much",
    note: "Concession economics for theaters. Not Majesty's weekend profit.",
  },
] as const;

export const CINEMA_IMAGES = [
  {
    src: "/images/cinema/popcorn-lobby.jpg",
    alt: "Movie theater popcorn",
    caption: "Theater popcorn. Concession context \u2014 not Majesty Cinemas and not a house winner.",
  },
] as const;

export function cinemaDataText(): string {
  return [
    "Appendix A",
    "Appendix B",
    "Appendix C",
    "S1",
    "Mean",
    ...CINEMA_GLOSSARY.map((g) => g.label),
    ...CINEMA_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingCinemaFigures(text: string): string[] {
  return CINEMA_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function cinemaPresentationGaps(): string[] {
  return missingCinemaFigures(cinemaDataText());
}
