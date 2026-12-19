import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/gerrymandering/idaho-house.jpg", "credit": "Idaho House chamber, Wikimedia Commons, CC BY-SA 4.0. Commission-room stand-in — not Dana Whitfield.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/gerrymandering/idaho-senate.jpg", "credit": "Idaho Senate chamber, Wikimedia Commons, CC BY-SA 4.0. Other commissioners' desks — not the midnight vote.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/gerrymandering/treasure-valley.jpg", "credit": "Treasure Valley retail sign, Wikimedia Commons, CC BY-SA 4.0. The valley in the case — not either district plan.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/gerrymandering/idaho-density.jpg", "credit": "Idaho county population density, 2020, Wikimedia Commons, CC BY-SA 4.0. Ada and Canyon context — not a plan pick.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/gerrymandering/red-marker.jpg", "credit": "Red marker, Wikimedia Commons, CC BY 4.0. The pen she has not uncapped — not a winning line.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/gerrymandering/idaho-steps.jpg", "credit": "Idaho State Capitol steps, Wikimedia Commons, CC BY-SA 4.0. Tomorrow morning's vote — not a court ruling.", "kind": "wikimedia" as const},
  beat6: {"src": "/images/gerrymandering/boise-skyline.jpg", "credit": "Boise skyline, Wikimedia Commons, CC BY-SA 4.0. The city the maps will be judged in — not a district winner.", "kind": "wikimedia" as const},
  beat7: {"src": "/images/gerrymandering/district-lines.jpg", "credit": "Gerrymandering schematic, Wikimedia Commons, CC BY-SA 4.0. How lines change a picture — not Idaho's draft.", "kind": "wikimedia" as const},
  beat8: {"src": "/images/gerrymandering/packing-diagram.png", "credit": "District-packing diagram, Wikimedia Commons, public domain. Efficiency-gap teaching picture — not this case's D3.", "kind": "wikimedia" as const},
  beat9: {"src": "/images/gerrymandering/idaho-map.jpg", "credit": "Idaho locator map, Wikimedia Commons, CC BY-SA 3.0. Hypothetical third seat — Idaho has not gained one.", "kind": "wikimedia" as const},
} as const;

export const GERRYMANDERING_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4,
  ASSETS.beat5,
  ASSETS.beat6
] as const;

export const GERRYMANDERING_TWIST_BEAT_PHOTOS = [
  ASSETS.beat7,
  ASSETS.beat8,
  ASSETS.beat9
] as const;

export const GERRYMANDERING_OVERVIEW_LINES = ["Boise", "conference", "smells", "filing", "deadline", "Commission", "printout", "Treasure", "Valley", "clear", "commission", "tolerance"] as const;
export const GERRYMANDERING_TWIST_FILM_LINES = ["Whichever", "picked", "efficiency", "Modeling", "Assumption", "gives", "recommendation", "cannot"] as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\.1%|margin.*wins/i;

export function gerrymanderingOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return GERRYMANDERING_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function gerrymanderingTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return GERRYMANDERING_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function gerrymanderingFilmText(): string {
  return [
    ...GERRYMANDERING_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...GERRYMANDERING_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...GERRYMANDERING_OVERVIEW_LINES,
    ...GERRYMANDERING_TWIST_FILM_LINES,
  ].join(" ");
}

export function gerrymanderingPhotoFilmGaps(): string[] {
  const text = gerrymanderingFilmText();
  return [
    ...gerrymanderingOverviewFilmGaps(text),
    ...gerrymanderingTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...GERRYMANDERING_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...GERRYMANDERING_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
