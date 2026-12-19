import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/family-trip/boise.jpg", "credit": "Boise, Idaho, Wikimedia Commons, CC BY-SA 4.0. The city they might leave — not the Jacksons' house.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/family-trip/kitchen-laptop.jpg", "credit": "Laptop on a kitchen counter, Wikimedia Commons, CC BY 2.0. Sale-tab stand-in — not Tom's browser.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/family-trip/kitchen-counter.jpg", "credit": "Person with a laptop in a kitchen, Wikimedia Commons, CC BY 2.0. Tom at the counter — not the Jacksons.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/family-trip/minivan.jpg", "credit": "2011 Honda Odyssey, Wikimedia Commons, public domain. The van they might load — not the Jacksons' Odyssey.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/family-trip/allegiant-cabin.jpg", "credit": "Allegiant cabin, Wikimedia Commons, CC BY 2.0. Airport-seat option — not this family's booking.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/family-trip/highway-night.jpg", "credit": "Highway at night, Wikimedia Commons, CC BY-SA 2.0. The drive that doesn't end — not their route.", "kind": "wikimedia" as const},
  beat6: {"src": "/images/family-trip/odyssey.jpg", "credit": "1996 Honda Odyssey, Wikimedia Commons, CC0. Loaded-van stand-in — not the Jacksons.", "kind": "wikimedia" as const},
  beat7: {"src": "/images/family-trip/calculator.jpg", "credit": "Pocket calculator, Wikimedia Commons, CC BY-SA 4.0. The unfinished line — not a cheaper option.", "kind": "wikimedia" as const},
  beat8: {"src": "/images/family-trip/gas-pump.jpg", "credit": "Petrol pump, Wikimedia Commons, CC0. What leaves the account at the pump — not their receipt.", "kind": "wikimedia" as const},
  beat9: {"src": "/images/family-trip/irs.jpg", "credit": "Internal Revenue Service building, Washington, Wikimedia Commons, public domain. Mileage-rate source — not a bill they receive.", "kind": "wikimedia" as const},
} as const;

export const FAMILY_TRIP_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4,
  ASSETS.beat5,
  ASSETS.beat6,
  ASSETS.beat7
] as const;

export const FAMILY_TRIP_TWIST_BEAT_PHOTOS = [
  ASSETS.beat8,
  ASSETS.beat9
] as const;

export const FAMILY_TRIP_OVERVIEW_LINES = ["Boise", "Vegas", "Gilbert", "Across", "kitchen", "hunched", "Ronaldo", "Cedric", "arguing", "looking", "Allegiant", "tonight"] as const;
export const FAMILY_TRIP_TWIST_FILM_LINES = ["stops", "number", "wrote", "Price", "every", "round"] as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\.1%|margin.*wins/i;

export function familyTripOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return FAMILY_TRIP_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function familyTripTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return FAMILY_TRIP_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function familyTripFilmText(): string {
  return [
    ...FAMILY_TRIP_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...FAMILY_TRIP_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...FAMILY_TRIP_OVERVIEW_LINES,
    ...FAMILY_TRIP_TWIST_FILM_LINES,
  ].join(" ");
}

export function familyTripPhotoFilmGaps(): string[] {
  const text = familyTripFilmText();
  return [
    ...familyTripOverviewFilmGaps(text),
    ...familyTripTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...FAMILY_TRIP_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...FAMILY_TRIP_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
