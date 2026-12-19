import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/nuclear-waste/hearing-room.jpg", "credit": "Senate hearing room, Kiko Pangilinan, Wikimedia Commons, public domain. Commission-hearing stand-in — not Region Three.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/nuclear-waste/witness-table.jpg", "credit": "Witness table before a hearing, Scott M. Ash / U.S. Air Force, Wikimedia Commons, public domain. Bid-review stand-in — not Isolation or NuStorage.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/nuclear-waste/commission-row.jpg", "credit": "Officials at a confirmation table, USDAgov, Wikimedia Commons, public domain. Commissioner-row stand-in — not this commission.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/nuclear-waste/storage-folders.jpg", "credit": "File binders on a shelf, Mattes, Wikimedia Commons, public domain. Two-bid folders stand-in — not the storage plans.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/nuclear-waste/freight-rail.jpg", "credit": "Freight train, Milan Suvajac, Wikimedia Commons, CC BY-SA 4.0. Rail-transport stand-in — not the spent-fuel route.", "kind": "wikimedia" as const},
} as const;

export const NUCLEAR_WASTE_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3
] as const;

export const NUCLEAR_WASTE_TWIST_BEAT_PHOTOS = [
  ASSETS.beat4
] as const;

export const NUCLEAR_WASTE_OVERVIEW_LINES = ["Chairman", "hearing", "CEOs", "witness", "commissioners", "folders", "decades"] as const;
export const NUCLEAR_WASTE_TWIST_FILM_LINES = ["rail", "urban", "Transportation"] as const;

const NOTEBOOK_ON_FRAME = /option a wins|option b wins|pick option|wins the|winner is/i;

export function nuclearWasteOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return NUCLEAR_WASTE_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function nuclearWasteTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return NUCLEAR_WASTE_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function nuclearWasteFilmText(): string {
  return [
    ...NUCLEAR_WASTE_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...NUCLEAR_WASTE_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...NUCLEAR_WASTE_OVERVIEW_LINES,
    ...NUCLEAR_WASTE_TWIST_FILM_LINES,
  ].join(" ");
}

export function nuclearWastePhotoFilmGaps(): string[] {
  const text = nuclearWasteFilmText();
  return [
    ...nuclearWasteOverviewFilmGaps(text),
    ...nuclearWasteTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...NUCLEAR_WASTE_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...NUCLEAR_WASTE_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
