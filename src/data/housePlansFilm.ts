import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/house-plans/family-rv.jpg", "credit": "Caravans at a campsite, Oliver Dixon, Wikimedia Commons, CC BY-SA 2.0. Davidson RV stand-in — not their property.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/house-plans/campfire.jpg", "credit": "Campers at a campfire, Clarence R. Langstaff / MOHAI, Wikimedia Commons, public domain. Fire-pit council stand-in — not the Davidsons.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/house-plans/floor-plans.jpg", "credit": "Vaulted-ceiling architectural drawing, Wilfredor, Wikimedia Commons, CC0. Rolled-plan stand-in — not Farmhouse or Ranch drawings.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/house-plans/loan-papers.jpg", "credit": "1936 promissory note at 6% interest, Manoharprasada, Wikimedia Commons, CC0. Loan-paperwork stand-in — not the lender letter.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/house-plans/lumber-stack.jpg", "credit": "Stacked lumber, Marvin Dement Boland, Wikimedia Commons, public domain. Lumber-price stand-in — not the contractor's quote.", "kind": "wikimedia" as const},
} as const;

export const HOUSE_PLANS_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3
] as const;

export const HOUSE_PLANS_TWIST_BEAT_PHOTOS = [
  ASSETS.beat4
] as const;

export const HOUSE_PLANS_OVERVIEW_LINES = ["Rachel", "Davidson", "family", "Cooper", "plans", "loan", "bank"] as const;
export const HOUSE_PLANS_TWIST_FILM_LINES = ["contractor", "lumber", "prices"] as const;

const NOTEBOOK_ON_FRAME = /option a wins|option b wins|pick option|wins the|winner is/i;

export function housePlansOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return HOUSE_PLANS_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function housePlansTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return HOUSE_PLANS_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function housePlansFilmText(): string {
  return [
    ...HOUSE_PLANS_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...HOUSE_PLANS_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...HOUSE_PLANS_OVERVIEW_LINES,
    ...HOUSE_PLANS_TWIST_FILM_LINES,
  ].join(" ");
}

export function housePlansPhotoFilmGaps(): string[] {
  const text = housePlansFilmText();
  return [
    ...housePlansOverviewFilmGaps(text),
    ...housePlansTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...HOUSE_PLANS_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...HOUSE_PLANS_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
