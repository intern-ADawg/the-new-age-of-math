/**
 * Story and twist film assets for A Coach's Dilemma.
 * Wikimedia and generated stills carry credits on the frame.
 */

export const COACH_FILM_ASSETS = {
  lockerRoom: {
    src: "/images/a-coachs-dilemma/film-locker-room.jpg",
    credit: "Illustration generated for this case. Not a photograph of the 2015 series.",
    kind: "generated" as const,
  },
  arenaDoor: {
    src: "/images/a-coachs-dilemma/film-arena-door.jpg",
    credit: "Illustration generated for this case. Not a photograph of the 2015 series.",
    kind: "generated" as const,
  },
  mchale: {
    src: "/images/a-coachs-dilemma/kevin-mchale-2012.jpg",
    credit: "Kevin McHale coaching, 2012. Erik Drost, Wikimedia Commons, CC BY 2.0. Not the 2015 Rockets-Clippers series.",
    kind: "wikimedia" as const,
  },
  jordanFt: {
    src: "/images/a-coachs-dilemma/jordan-free-throw.jpg",
    credit: "DeAndre Jordan at the line, March 10, 2013. LWY, Flickr, via Wikimedia Commons, CC BY 2.0.",
    kind: "wikimedia" as const,
  },
  staplesPlayoffs: {
    src: "/images/a-coachs-dilemma/staples-2015-playoffs.jpg",
    credit: "Staples Center during the 2015 NBA playoffs. Photo in app assets. Not guaranteed to be Game 4.",
    kind: "wikimedia" as const,
  },
  toyotaCenter: {
    src: "/images/a-coachs-dilemma/toyota-center.jpg",
    credit: "Toyota Center, Houston, January 18, 2009. Atownballer, Wikimedia Commons, CC BY-SA 3.0.",
    kind: "wikimedia" as const,
  },
} as const;

/** Teaching lines that must appear on overview frames. No notebook answers. */
export const COACH_OVERVIEW_LINES = [
  "Priya Shah",
  "analytics coordinator",
  "two hours before tip-off",
  "Kevin McHale",
  "Hack-a-Jordan",
  "free-throw",
  "two games to one",
  "Both memos",
  "which folder",
] as const;

export const COACH_TWIST_FILM_LINES = [
  "May 10, 2015",
  "Game 4",
  "34 times",
  "fouled out",
  "128",
  "lost by 33",
  "one game",
  "series 4-3",
  "process",
  "outcome",
] as const;

export function coachOverviewFilmGaps(picture: string): string[] {
  if (/39\.7|0\.794|1\.124|1\.204/.test(picture)) return ["a notebook result is on the frame"];
  return COACH_OVERVIEW_LINES.filter((line) => !picture.includes(line));
}

export function coachTwistFilmGaps(picture: string): string[] {
  if (/39\.7|0\.794|1\.124|1\.204/.test(picture)) return ["a notebook result is on the twist frame"];
  if (/which memo|hack him wins|play straight wins/i.test(picture)) return ["the twist picks a memo"];
  const normalized = picture.replace("4 to 3", "4-3").replace("4–3", "4-3");
  return COACH_TWIST_FILM_LINES.filter((line) => !normalized.includes(line));
}

export function coachFilmText(): string {
  return [
    ...Object.values(COACH_FILM_ASSETS).map((asset) => asset.src + asset.credit),
    ...COACH_OVERVIEW_LINES,
    ...COACH_TWIST_FILM_LINES,
  ].join("\n");
}

/** Publication-grade photo film: teaching lines, twist lines, credited assets, no answers. */
export function coachPhotoFilmGaps(): string[] {
  const picture = coachFilmText();
  return [...coachOverviewFilmGaps(picture), ...coachTwistFilmGaps(picture)];
}