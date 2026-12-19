/**
 * Story and twist film assets for Navigation.
 * One credited still per narration beat (D-055).
 */

import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

export const NAVIGATION_FILM_ASSETS = {
  taxiCurbHail: {
    src: "/images/navigation/taxi-curb-hail.jpg",
    credit:
      "Man hailing a taxi, Flushing Meadows, Queens. National Park Service, Wikimedia Commons, public domain. Sunday-morning curb hail — not Filberto.",
    kind: "wikimedia" as const,
  },
  hospitalLabor: {
    src: "/images/navigation/hospital-labor.jpg",
    credit:
      "Patient and cab lane under the awning, Inova Mount Vernon Hospital, Virginia. Wikimedia Commons. Hotel-awning / hospital drop-off — not Rachel and Thomas.",
    kind: "wikimedia" as const,
  },
  taxiVeteran: {
    src: "/images/navigation/taxi-veteran-driver.jpg",
    credit:
      "Taxi driver portrait. Mojtabagolestani97, Wikimedia Commons, CC BY-SA 4.0. Twenty years behind the wheel — not Filberto.",
    kind: "wikimedia" as const,
  },
  taxiBackSeat: {
    src: "/images/navigation/taxi-back-seat.jpg",
    credit:
      "Illustration generated for this case. Rear-seat couple holding hands — not a photograph of Rachel and Thomas.",
    kind: "generated" as const,
  },
  sundayEmptyStreet: {
    src: "/images/navigation/sunday-empty-street.jpg",
    credit: "Empty urban road at dawn. Austin Neill, Unsplash via Wikimedia Commons. Sunday-morning empty street — not Modus.",
    kind: "wikimedia" as const,
  },
  speedLimitRoad: {
    src: "/images/navigation/speed-limit-road.jpg",
    credit:
      "Posted 25 mph speed limit sign, Arab, Alabama. Wikimedia Commons. Clean Run at the limit — not the Modus table segment photo.",
    kind: "wikimedia" as const,
  },
  routeMap: {
    src: "/images/navigation/modus-route-map.jpg",
    credit: "Stop sign, Wikimedia Commons. Appendix A segment-log stand-in — not a GPS capture of Modus, and not a beat still.",
    kind: "wikimedia" as const,
  },
  routeNineClosed: {
    src: "/images/navigation/route-nine-closed.jpg",
    credit:
      "Construction detour signs (“veg stengt / Følg omskiltning”), Stavanger, Norway. Wikimedia Commons. Route 9 overnight closure — not Filberto's radio log.",
    kind: "wikimedia" as const,
  },
  twistDetourClock: {
    src: "/images/navigation/twist-detour-clock.jpg",
    credit:
      "Analog stopwatch. Srini297 (or RiazACU), Wikimedia Commons, CC BY-SA 4.0. Sixty seconds to recompute — no Hot/Clean winner on frame.",
    kind: "wikimedia" as const,
  },
} as const;

export const NAVIGATION_OVERVIEW_BEAT_PHOTOS = [
  NAVIGATION_FILM_ASSETS.taxiCurbHail,
  NAVIGATION_FILM_ASSETS.hospitalLabor,
  NAVIGATION_FILM_ASSETS.taxiVeteran,
  NAVIGATION_FILM_ASSETS.taxiBackSeat,
  NAVIGATION_FILM_ASSETS.sundayEmptyStreet,
  NAVIGATION_FILM_ASSETS.speedLimitRoad,
] as const;

export const NAVIGATION_TWIST_BEAT_PHOTOS = [
  NAVIGATION_FILM_ASSETS.routeNineClosed,
  NAVIGATION_FILM_ASSETS.twistDetourClock,
] as const;

export const NAVIGATION_BEAT_PHOTO_SRCS = [
  ...NAVIGATION_OVERVIEW_BEAT_PHOTOS.map((asset) => asset.src),
  ...NAVIGATION_TWIST_BEAT_PHOTOS.map((asset) => asset.src),
] as const;

export const NAVIGATION_OVERVIEW_LINES = [
  "Filberto",
  "hospital",
  "Rachel",
  "Thomas",
  "labor",
  "taxi",
  "Sunday",
  "speed limit",
  "twenty years",
  "mirrors",
] as const;

export const NAVIGATION_TWIST_FILM_LINES = [
  "Route 9",
  "Fifth",
  "Ridge",
  "closed",
  "detour",
  "sixty seconds",
  "balance cap",
] as const;

const NOTEBOOK_ON_FRAME = /18\.15|seconds saved|hot run wins|clean run wins|total time/i;

export function navigationOverviewFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the frame"];
  return NAVIGATION_OVERVIEW_LINES.filter((line) => !picture.includes(line));
}

export function navigationTwistFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the twist frame"];
  if (/pick the hot|pick the clean|option [AB] wins/i.test(picture)) return ["the twist picks a run"];
  return NAVIGATION_TWIST_FILM_LINES.filter((line) => !picture.includes(line));
}

export function navigationFilmText(): string {
  return [
    ...Object.values(NAVIGATION_FILM_ASSETS).map((a) => a.src + a.credit),
    ...NAVIGATION_OVERVIEW_LINES,
    ...NAVIGATION_TWIST_FILM_LINES,
  ].join(" ");
}

export function navigationPhotoFilmGaps(): string[] {
  return [
    ...navigationOverviewFilmGaps(navigationFilmText()),
    ...navigationTwistFilmGaps(navigationFilmText()),
    ...beatPhotoFilmReuseGaps(NAVIGATION_BEAT_PHOTO_SRCS),
  ];
}