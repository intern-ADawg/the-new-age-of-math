import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/wildfire/nifc.jpg", "credit": "Fire-season briefing at the National Interagency Fire Center, Boise, public domain. Command context — not Commander Dobson.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/wildfire/guard-helo.jpg", "credit": "California National Guard helicopter, Wikimedia Commons, CC BY 2.0. Guard deployment stand-in — not this fire.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/wildfire/pyrocumulus.jpg", "credit": "Pyrocumulus from a Yellowstone wildfire, Wikimedia Commons, CC BY-SA 3.0. Overnight spread stand-in — not Soledad Canyon.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/wildfire/command-post.jpg", "credit": "Incident command post, Wikimedia Commons, CC BY 2.0. The office he walks toward — not NIFC's video wall.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/wildfire/san-fernando.jpg", "credit": "San Fernando Valley vista, Wikimedia Commons, CC BY-SA 3.0. The town asking if the fire arrives — not tonight's answer.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/wildfire/smoke-column.jpg", "credit": "Wildfire smoke over San Francisco Bay, Wikimedia Commons, CC BY-SA 3.0. Spread the radios are asking about — not a deployment pick.", "kind": "wikimedia" as const},
} as const;

export const WILDFIRE_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3
] as const;

export const WILDFIRE_TWIST_BEAT_PHOTOS = [
  ASSETS.beat4,
  ASSETS.beat5
] as const;

export const WILDFIRE_OVERVIEW_LINES = ["sized", "video", "board", "governor", "ready", "deploy", "Overnight", "reports", "confirmed", "office", "starts", "walking"] as const;
export const WILDFIRE_TWIST_FILM_LINES = ["Central", "Command", "radios", "actually", "compute", "against"] as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\.1%|margin.*wins/i;

export function wildfireOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return WILDFIRE_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function wildfireTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return WILDFIRE_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function wildfireFilmText(): string {
  return [
    ...WILDFIRE_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...WILDFIRE_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...WILDFIRE_OVERVIEW_LINES,
    ...WILDFIRE_TWIST_FILM_LINES,
  ].join(" ");
}

export function wildfirePhotoFilmGaps(): string[] {
  const text = wildfireFilmText();
  return [
    ...wildfireOverviewFilmGaps(text),
    ...wildfireTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...WILDFIRE_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...WILDFIRE_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
