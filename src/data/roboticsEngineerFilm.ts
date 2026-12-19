import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/robotics-engineer/alarm-clock.jpg", "credit": "Classic alarm clock, Wikimedia Commons, CC BY-SA 4.0. Bedside wake-up — not Spencer Tollson's phone.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/robotics-engineer/chimp-drc.jpg", "credit": "CHIMP at DARPA Robotics Challenge, Wikimedia Commons, CC BY-SA 3.0. Recovery-robot stand-in — not Ultron.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/robotics-engineer/train-derail.jpg", "credit": "Passenger train beside freight-derailment debris, National Archives, public domain. Crash-site stand-in.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/robotics-engineer/momaro.jpg", "credit": "Momaro humanoid robot, Wikimedia Commons, CC BY-SA 4.0. Stand-in for Ultron 2.0 — not a photograph of Ultron.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/robotics-engineer/containers.jpg", "credit": "Shipping containers, Port Elizabeth, NOAA, public domain. Sealed-cargo stand-in — not the derailment containers.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/robotics-engineer/debris-field.jpg", "credit": "Residents clearing rubble, Léogâne, Haiti, U.S. Navy, public domain. Blocked-path stand-in — not Ultron's detour.", "kind": "wikimedia" as const},
} as const;

export const ROBOTICS_ENGINEER_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4
] as const;

export const ROBOTICS_ENGINEER_TWIST_BEAT_PHOTOS = [
  ASSETS.beat5
] as const;

export const ROBOTICS_ENGINEER_OVERVIEW_LINES = ["Spencer", "Tollson", "phone", "There", "outside", "already", "classified", "cargo", "recovered", "lands", "Ultron", "nearest"] as const;
export const ROBOTICS_ENGINEER_TWIST_FILM_LINES = ["Ultron", "started", "moving"] as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\.1%|margin.*wins/i;

export function roboticsEngineerOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return ROBOTICS_ENGINEER_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function roboticsEngineerTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return ROBOTICS_ENGINEER_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function roboticsEngineerFilmText(): string {
  return [
    ...ROBOTICS_ENGINEER_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...ROBOTICS_ENGINEER_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...ROBOTICS_ENGINEER_OVERVIEW_LINES,
    ...ROBOTICS_ENGINEER_TWIST_FILM_LINES,
  ].join(" ");
}

export function roboticsEngineerPhotoFilmGaps(): string[] {
  const text = roboticsEngineerFilmText();
  return [
    ...roboticsEngineerOverviewFilmGaps(text),
    ...roboticsEngineerTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...ROBOTICS_ENGINEER_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...ROBOTICS_ENGINEER_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
