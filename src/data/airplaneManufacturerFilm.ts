import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/airplane-manufacturer/laser-cutter.jpg", "credit": "Industrial laser cutter, Wikimedia Commons, CC BY-SA 3.0. The new machine — not Stout Aviation's floor.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/airplane-manufacturer/jet-engine.jpg", "credit": "Rolls-Royce Trent 1000 nacelle, Wikimedia Commons, CC BY-SA 4.0. Inlet a passenger sees — not Stout's O-ring.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/airplane-manufacturer/aircraft-factory.jpg", "credit": "Boeing Everett factory, Wikimedia Commons, CC BY 2.0. Aircraft plant stand-in — not Stout Aviation.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/airplane-manufacturer/factory-fire.jpg", "credit": "Kentex factory fire aftermath, Wikimedia Commons, CC BY-SA 4.0. Parts-plant fire stand-in — not Boeing's supplier.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/airplane-manufacturer/cnc-shop.jpg", "credit": "CNC milling machine, Wikimedia Commons, CC BY-SA 4.0. Sprint-machine stand-in — not the fiber laser.", "kind": "wikimedia" as const},
} as const;

export const AIRPLANE_MANUFACTURER_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2
] as const;

export const AIRPLANE_MANUFACTURER_TWIST_BEAT_PHOTOS = [
  ASSETS.beat3,
  ASSETS.beat4
] as const;

export const AIRPLANE_MANUFACTURER_OVERVIEW_LINES = ["laser", "cutter", "bolted", "turns", "folders", "spread", "gives", "thumbs", "machine"] as const;
export const AIRPLANE_MANUFACTURER_TWIST_FILM_LINES = ["parts", "manufacturing", "facility", "Boeing", "needs", "whichever"] as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\.1%|margin.*wins/i;

export function airplaneManufacturerOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return AIRPLANE_MANUFACTURER_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function airplaneManufacturerTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return AIRPLANE_MANUFACTURER_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function airplaneManufacturerFilmText(): string {
  return [
    ...AIRPLANE_MANUFACTURER_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...AIRPLANE_MANUFACTURER_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...AIRPLANE_MANUFACTURER_OVERVIEW_LINES,
    ...AIRPLANE_MANUFACTURER_TWIST_FILM_LINES,
  ].join(" ");
}

export function airplaneManufacturerPhotoFilmGaps(): string[] {
  const text = airplaneManufacturerFilmText();
  return [
    ...airplaneManufacturerOverviewFilmGaps(text),
    ...airplaneManufacturerTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...AIRPLANE_MANUFACTURER_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...AIRPLANE_MANUFACTURER_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
