import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/cinema/popcorn-lobby.jpg", "credit": "Popcorn buckets, Office of Governor Deval Patrick, Wikimedia Commons, public domain. Lobby-concession stand-in — not Majesty Cinemas.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/cinema/cinema-office.jpg", "credit": "Public office desk with a laptop, Ashley Andujar, Wikimedia Commons, public domain. Manager-office stand-in — not Emily's desk.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/cinema/theater-seats.jpg", "credit": "Cinema seats, Wolfmann, Wikimedia Commons, CC BY-SA 4.0. Large-theater stand-in — not the 150-seat room.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/cinema/showtime-board.jpg", "credit": "Theater marquee with showtimes, Rick Obst, Wikimedia Commons, CC BY 2.0. Showtime-board stand-in — not Majesty's website.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/cinema/film-folders.jpg", "credit": "Desk with folders and papers, Los Angeles Times, Wikimedia Commons, CC BY 4.0. Two-plan folders stand-in — not Emily's notes.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/cinema/distributor-mail.jpg", "credit": "Email inbox in Thunderbird, Mozilla community, Wikimedia Commons, MPL 2. Distributor-email stand-in — not the co-op clause.", "kind": "wikimedia" as const},
} as const;

export const CINEMA_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4
] as const;

export const CINEMA_TWIST_BEAT_PHOTOS = [
  ASSETS.beat5
] as const;

export const CINEMA_OVERVIEW_LINES = ["Emily", "popcorn", "distributor", "theater", "showtime", "folders"] as const;
export const CINEMA_TWIST_FILM_LINES = ["distributor", "flagship", "co-op"] as const;

const NOTEBOOK_ON_FRAME = /option a wins|option b wins|pick option|wins the|winner is/i;

export function cinemaOverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return CINEMA_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function cinemaTwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return CINEMA_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function cinemaFilmText(): string {
  return [
    ...CINEMA_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...CINEMA_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...CINEMA_OVERVIEW_LINES,
    ...CINEMA_TWIST_FILM_LINES,
  ].join(" ");
}

export function cinemaPhotoFilmGaps(): string[] {
  const text = cinemaFilmText();
  return [
    ...cinemaOverviewFilmGaps(text),
    ...cinemaTwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...CINEMA_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...CINEMA_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
