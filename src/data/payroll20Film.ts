import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

const ASSETS = {
  beat0: {"src": "/images/payroll-2-0/nashville-skyline.jpg", "credit": "Nashville skyline, Quintin Soloviev, Wikimedia Commons, CC BY 4.0. Storefront-block stand-in — not Grampoline LLC.", "kind": "wikimedia" as const},
  beat1: {"src": "/images/payroll-2-0/coffee-cup.jpg", "credit": "Cup of coffee, Leeturtle, Wikimedia Commons, CC BY-SA 4.0. Home-brewed coffee stand-in — not Francesca's mug.", "kind": "wikimedia" as const},
  beat2: {"src": "/images/payroll-2-0/smartphone.jpg", "credit": "Woman on a phone at a table, Nenad Stojkovic, Wikimedia Commons, CC BY 2.0. Bookkeeper-call stand-in — not Francesca.", "kind": "wikimedia" as const},
  beat3: {"src": "/images/payroll-2-0/shop-sign.jpg", "credit": "Shop with an open sign, A. E. Crane / NARA, Wikimedia Commons, public domain. Storefront stand-in — not the Grampoline sign.", "kind": "wikimedia" as const},
  beat4: {"src": "/images/payroll-2-0/door-keys.jpg", "credit": "Old key in a door lock, Santeri Viinamäki, Wikimedia Commons, CC BY-SA 4.0. Opening-the-shop stand-in — not Francesca's keys.", "kind": "wikimedia" as const},
  beat5: {"src": "/images/payroll-2-0/trade-show.jpg", "credit": "Exhibition booth, Solomon203, Wikimedia Commons, CC BY-SA 4.0. Trade-show stand-in — not Grampoline's booth.", "kind": "wikimedia" as const},
  beat6: {"src": "/images/payroll-2-0/sales-floor.jpg", "credit": "Electronics shop interior, Victoriactcal, Wikimedia Commons, CC BY-SA 3.0. Sales-floor stand-in — not Christina.", "kind": "wikimedia" as const},
} as const;

export const PAYROLL_2_0_OVERVIEW_BEAT_PHOTOS = [
  ASSETS.beat0,
  ASSETS.beat1,
  ASSETS.beat2,
  ASSETS.beat3,
  ASSETS.beat4
] as const;

export const PAYROLL_2_0_TWIST_BEAT_PHOTOS = [
  ASSETS.beat5,
  ASSETS.beat6
] as const;

export const PAYROLL_2_0_OVERVIEW_LINES = ["Nashville", "Francesca", "coffee", "bookkeeper", "phone", "number", "faces", "keys"] as const;
export const PAYROLL_2_0_TWIST_FILM_LINES = ["trade-show", "Christina", "sales", "growth"] as const;

const NOTEBOOK_ON_FRAME = /option a wins|option b wins|pick option|wins the|winner is/i;

export function payroll20OverviewFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return PAYROLL_2_0_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function payroll20TwistFilmGaps(text: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return PAYROLL_2_0_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}

export function payroll20FilmText(): string {
  return [
    ...PAYROLL_2_0_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...PAYROLL_2_0_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...PAYROLL_2_0_OVERVIEW_LINES,
    ...PAYROLL_2_0_TWIST_FILM_LINES,
  ].join(" ");
}

export function payroll20PhotoFilmGaps(): string[] {
  const text = payroll20FilmText();
  return [
    ...payroll20OverviewFilmGaps(text),
    ...payroll20TwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...PAYROLL_2_0_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...PAYROLL_2_0_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}
