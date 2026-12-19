import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/electoral-college/conference-room.jpg", "credit": "Conference room, Palace of Nations, Wikimedia Commons, CC BY-SA 4.0. War-room stand-in — not Jane Earl's staff.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/electoral-college/us-map.png", "credit": "Electoral vote count graphic (2021), Wikimedia Commons, CC BY-SA 4.0. Wall-map stand-in — not this case's strategy totals.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/electoral-college/hearing-room.jpg", "credit": "Conference room, Berlaymont, Wikimedia Commons, CC BY-SA 4.0. Cross-talk stand-in — not the battleground slide.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/electoral-college/spreadsheet.png", "credit": "Spreadsheet on a laptop, Wikimedia Commons, CC BY-SA 4.0. Budget-cell stand-in — not the campaign workbook.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/electoral-college/calculator.jpg", "credit": "Scientific calculator, Wikimedia Commons, CC BY-SA 2.0. Highlighted dollar figure — not a strategy winner.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/electoral-college/airliner.jpg", "credit": "Jet Airways 777 at a terminal, Wikimedia Commons, CC BY 2.0. Where to fly — not Paul Peaken's aircraft.", "kind": "wikimedia" as const},
  beat6: {"src": "/images/electoral-college/phoenix-tower.jpg", "credit": "Phoenix Sky Harbor tower, Wikimedia Commons, CC BY-SA 3.0. Airport decision stand-in — not a campaign plane.", "kind": "wikimedia" as const},
  beat7: {"src": "/images/electoral-college/indiana-capitol.jpg", "credit": "Indiana Statehouse at night, Wikimedia Commons, CC BY-SA 4.0. Corrected-poll state — not a vote total.", "kind": "wikimedia" as const},
  beat8: {"src": "/images/electoral-college/stopwatch.jpg", "credit": "Analog stopwatch, Wikimedia Commons, CC BY-SA 4.0. Sixty seconds — no state pick on the frame.", "kind": "wikimedia" as const},
} as const;

export const ELECTORAL_COLLEGE_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4,
  ASSETS.beat5,
  ASSETS.beat6
] as const;

export const ELECTORAL_COLLEGE_TWIST_BEAT_PHOTOS = [
  ASSETS.beat7,
  ASSETS.beat8
] as const;

export const ELECTORAL_COLLEGE_OVERVIEW_LINES = ["conference", "smells", "burnt", "Alright", "folks", "listen", "Onerog", "clicks", "slide", "seconds", "noise", "useful"] as const;
export const ELECTORAL_COLLEGE_TWIST_FILM_LINES = ["Indiana", "released", "corrected", "change", "seconds", "changing"] as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\.1%|margin.*wins/i;

export function electoralCollegeOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return ELECTORAL_COLLEGE_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function electoralCollegeTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return ELECTORAL_COLLEGE_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function electoralCollegeFilmText(): string {
  return [
    ...ELECTORAL_COLLEGE_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...ELECTORAL_COLLEGE_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...ELECTORAL_COLLEGE_OVERVIEW_LINES,
    ...ELECTORAL_COLLEGE_TWIST_FILM_LINES,
  ].join(" ");
}

export function electoralCollegePhotoFilmGaps(): string[] {
  const text = electoralCollegeFilmText();
  return [
    ...electoralCollegeOverviewFilmGaps(text),
    ...electoralCollegeTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...ELECTORAL_COLLEGE_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...ELECTORAL_COLLEGE_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
