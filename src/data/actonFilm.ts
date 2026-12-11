/**
 * Story and twist film assets for Acton Survey.
 * Campus photographs in public/images/acton-survey/.
 */

export const ACTON_FILM_ASSETS = {
  austin: {
    src: "/images/acton-survey/austin-texas.jpg",
    credit: "Austin, Texas area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
  houston: {
    src: "/images/acton-survey/houston-texas.jpg",
    credit: "Houston, Texas area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
  dc: {
    src: "/images/acton-survey/washington-dc.jpg",
    credit: "Washington, DC area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
  grandRapids: {
    src: "/images/acton-survey/grand-rapids.jpg",
    credit: "Grand Rapids area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
  wichita: {
    src: "/images/acton-survey/wichita-kansas.jpg",
    credit: "Wichita, Kansas area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
  irving: {
    src: "/images/acton-survey/irving-texas.jpg",
    credit: "Irving, Texas area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
  guatemala: {
    src: "/images/acton-survey/guatemala-city.jpg",
    credit: "Guatemala City area. Photo in app assets.",
    kind: "wikimedia" as const,
  },
} as const;

/** Teaching lines on overview frames — no notebook totals or shutout results. */
export const ACTON_OVERVIEW_LINES = [
  "Xander",
  "Jeff",
  "4:47",
  "spreadsheet",
  "campus",
  "mascot",
  "Simple",
  "Fair",
  "1,420",
  "survey",
] as const;

export const ACTON_TWIST_FILM_LINES = [
  "20 minutes",
  "coordination",
  "60 seconds",
  "Appendix",
  "15",
  "flip",
] as const;

const NOTEBOOK_ON_FRAME = /2485|41\.5|248\.5|shutout/i;

export function actonOverviewFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the frame"];
  return ACTON_OVERVIEW_LINES.filter((line) => !picture.includes(line));
}

export function actonTwistFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the twist frame"];
  if (/choose stratified|choose simple|option [AB] wins/i.test(picture)) return ["the twist picks an option"];
  return ACTON_TWIST_FILM_LINES.filter((line) => !picture.includes(line));
}

export function actonFilmText(): string {
  return [
    ...Object.values(ACTON_FILM_ASSETS).map((a) => a.src + a.credit),
    ...ACTON_OVERVIEW_LINES,
    ...ACTON_TWIST_FILM_LINES,
  ].join(" ");
}

export function actonPhotoFilmGaps(): string[] {
  return [...actonOverviewFilmGaps(actonFilmText()), ...actonTwistFilmGaps(actonFilmText())];
}