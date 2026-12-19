import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/travel-planner/boulder-kitchen.jpg", "credit": "Home kitchen, NPS Photo, Wikimedia Commons, public domain. Boulder-kitchen stand-in — not the Betteridge house.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/travel-planner/christmas-tree.jpg", "credit": "Decorating a Christmas tree, Nenad Stojkovic, Wikimedia Commons, CC BY 2.0. Gift-card morning stand-in — not their tree.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/travel-planner/legal-pad.jpg", "credit": "Blank page and a pen, Asadabbas, Wikimedia Commons, CC BY-SA 3.0. Planning-pad stand-in — not Gina's legal pad.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/travel-planner/sealed-envelope.jpg", "credit": "Sealed envelope, Oleg Yunakov, Wikimedia Commons, CC BY-SA 4.0. Surprise-itinerary stand-in — not the Betteridge envelope.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/travel-planner/theme-park.jpg", "credit": "Theme-park entrance, DimiTalen, Wikimedia Commons, CC0. California-park stand-in — not Universal or Disneyland tickets.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/travel-planner/birthday-cake.jpg", "credit": "Birthday cake with candles, Annie Spratt, Wikimedia Commons, CC0. Henrietta-turns-3 stand-in — not her cake.", "kind": "wikimedia" as const},
} as const;

export const TRAVEL_PLANNER_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4
] as const;

export const TRAVEL_PLANNER_TWIST_BEAT_PHOTOS = [
  ASSETS.beat5
] as const;

export const TRAVEL_PLANNER_OVERVIEW_LINES = ["Gina", "Boulder", "Elizabeth", "legal", "envelope", "browser", "tabs"] as const;
export const TRAVEL_PLANNER_TWIST_FILM_LINES = ["Henrietta", "calendar", "Day"] as const;

const NOTEBOOK_ON_FRAME = /option a wins|option b wins|pick option|wins the|winner is/i;

export function travelPlannerOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return TRAVEL_PLANNER_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function travelPlannerTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return TRAVEL_PLANNER_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function travelPlannerFilmText(): string {
  return [
    ...TRAVEL_PLANNER_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...TRAVEL_PLANNER_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...TRAVEL_PLANNER_OVERVIEW_LINES,
    ...TRAVEL_PLANNER_TWIST_FILM_LINES,
  ].join(" ");
}

export function travelPlannerPhotoFilmGaps(): string[] {
  const text = travelPlannerFilmText();
  return [
    ...travelPlannerOverviewFilmGaps(text),
    ...travelPlannerTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...TRAVEL_PLANNER_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...TRAVEL_PLANNER_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
