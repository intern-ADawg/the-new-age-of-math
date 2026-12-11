/**
 * Story and twist film assets for Codebreaker.
 * Photographs in public/images/codebreaker/.
 */

export const CODEBREAKER_FILM_ASSETS = {
  parkBench: {
    src: "/images/codebreaker/park-bench.jpg",
    credit: "Park bench. Wikimedia Commons contributors, CC BY-SA 3.0. Standing in for Rieterpark meet — not the exact bench.",
    kind: "wikimedia" as const,
  },
  zurichLake: {
    src: "/images/codebreaker/zurich-lake-night.jpg",
    credit: "Lake Zürich at night. Wikimedia Commons, CC BY 2.0.",
    kind: "wikimedia" as const,
  },
  berlin: {
    src: "/images/codebreaker/berlin-brandenburg-gate.jpg",
    credit: "Brandenburg Gate, Berlin. Wikimedia Commons, CC BY-SA 3.0.",
    kind: "wikimedia" as const,
  },
  enigma: {
    src: "/images/codebreaker/enigma-wikimedia.jpg",
    credit: "Enigma cipher machine. Wikimedia Commons, CC BY-SA 3.0. Illustrates codebreaking history — not Klaus's gear.",
    kind: "wikimedia" as const,
  },
} as const;

export const CODEBREAKER_OVERVIEW_LINES = [
  "Rieterpark",
  "Klaus Muller",
  "dead drops",
  "handwritten",
  "Bahnhofstrasse",
  "Agent 008",
  "Berlin",
  "London",
  "zero errors",
  "Alphanumeric",
  "Circle Shift",
  "Appendix C",
] as const;

export const CODEBREAKER_TWIST_FILM_LINES = [
  "frequency analysis",
  "monoalphabetic",
  "six months",
  "sixty seconds",
] as const;

const NOTEBOOK_ON_FRAME = /circle shift wins|alphanumeric wins|11\.1%|zero-error probability|120 characters/i;

export function codebreakerOverviewFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the frame"];
  return CODEBREAKER_OVERVIEW_LINES.filter((line) => !picture.includes(line));
}

export function codebreakerTwistFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the twist frame"];
  if (/pick alphanumeric|pick circle|option [AB] wins/i.test(picture)) return ["the twist picks a cipher"];
  return CODEBREAKER_TWIST_FILM_LINES.filter((line) => !picture.includes(line));
}

export function codebreakerFilmText(): string {
  return [
    ...Object.values(CODEBREAKER_FILM_ASSETS).map((a) => a.src + a.credit),
    ...CODEBREAKER_OVERVIEW_LINES,
    ...CODEBREAKER_TWIST_FILM_LINES,
  ].join(" ");
}

export function codebreakerPhotoFilmGaps(): string[] {
  return [
    ...codebreakerOverviewFilmGaps(codebreakerFilmText()),
    ...codebreakerTwistFilmGaps(codebreakerFilmText()),
  ];
}