/**
 * Story and twist film assets for Cold Chain.
 * One credited Wikimedia still per narration beat (D-055).
 */

import { beatPhotoFilmReuseGaps } from "../desk/photoFilmBeatAssets";

export const COLD_CHAIN_FILM_ASSETS = {
  generatorDiesel: {
    src: "/images/cold-chain/generator-diesel.jpg",
    credit: "Diesel generators. Aurora Generators, Wikimedia Commons, CC BY 4.0. Stand-in for backup power dying in rain — not Adaeze's district plant.",
    kind: "wikimedia" as const,
  },
  vaccineFridge: {
    src: "/images/cold-chain/vaccine-fridge.jpg",
    credit: "Vaccine shipment into medical freezer, U.S. Naval Hospital Naples, Jan. 2021. U.S. Navy / Wikimedia Commons, public domain. Stand-in for Gomba walk-in refrigerator.",
    kind: "wikimedia" as const,
  },
  rainyMudRoad: {
    src: "/images/cold-chain/rainy-mud-road.jpg",
    credit: "Vehicle stuck on muddy rural road after rain, Vihiga, Kenya, Apr. 2019. Endesia94, Wikimedia Commons, CC BY-SA 4.0. Illustrates soup roads before drivers arrive.",
    kind: "wikimedia" as const,
  },
  coldBoxCarriers: {
    src: "/images/cold-chain/cold-box-carriers.jpg",
    credit: "UNICEF cold-chain carriers for vaccination sites, Ukraine, Oct. 2021. UNICEF Ukraine / Wikimedia Commons, CC BY 2.0. Stand-in for four small cold boxes on the desk.",
    kind: "wikimedia" as const,
  },
  truckDirtRoad: {
    src: "/images/cold-chain/truck-dirt-road.jpg",
    credit: "Truck off a dirt road near Kilimanjaro, Tanzania. Chris 73, Wikimedia Commons, CC BY-SA 3.0. Illustrates truck limits reaching Bulera/Nyamirama.",
    kind: "wikimedia" as const,
  },
  truckYardLorries: {
    src: "/images/cold-chain/truck-yard-lorries.jpg",
    credit: "Lorries and boda bodas in Uganda. Fiktube, Wikimedia Commons, CC BY-SA 4.0. Yard engines turning over before load-out.",
    kind: "wikimedia" as const,
  },
  floodedBridge: {
    src: "/images/cold-chain/flooded-bridge.jpg",
    credit: "Pedestrian bridge during flood after heavy rain, Russia, Jun. 2020. Stolbovsky, Wikimedia Commons, CC BY-SA 4.0. Stand-in for Bulera road bridge under water.",
    kind: "wikimedia" as const,
  },
  measlesEthiopia: {
    src: "/images/cold-chain/measles-ethiopia.jpg",
    credit: "Measles vaccine prepared at Merawi health centre, Ethiopia, May 2011. Pete Lewis / DFID, Wikimedia Commons, CC BY 2.0. Stand-in for Nyamirama outbreak pressure.",
    kind: "wikimedia" as const,
  },
  temperatureLogger: {
    src: "/images/cold-chain/temperature-logger.jpg",
    credit: "Portable temperature and humidity data logger (Testo). Cjp24, Wikimedia Commons, GFDL / CC BY-SA 3.0. Cold-life and excursion timing — teaching frame only.",
    kind: "wikimedia" as const,
  },
  bodaBodaMove: {
    src: "/images/cold-chain/boda-boda-move.jpg",
    credit: "Boda boda motorcycle taxi in Uganda, Dec. 2019. Ndahiro derrick, Wikimedia Commons, CC BY-SA 4.0. Footpath delivery when the truck cannot go.",
    kind: "wikimedia" as const,
  },
} as const;

/** One asset per overview beat (indices 0–5). */
export const COLD_CHAIN_OVERVIEW_BEAT_PHOTOS = [
  COLD_CHAIN_FILM_ASSETS.generatorDiesel,
  COLD_CHAIN_FILM_ASSETS.vaccineFridge,
  COLD_CHAIN_FILM_ASSETS.rainyMudRoad,
  COLD_CHAIN_FILM_ASSETS.coldBoxCarriers,
  COLD_CHAIN_FILM_ASSETS.truckDirtRoad,
  COLD_CHAIN_FILM_ASSETS.truckYardLorries,
] as const;

/** One asset per twist beat (indices 0–2). */
export const COLD_CHAIN_TWIST_BEAT_PHOTOS = [
  COLD_CHAIN_FILM_ASSETS.floodedBridge,
  COLD_CHAIN_FILM_ASSETS.measlesEthiopia,
  COLD_CHAIN_FILM_ASSETS.temperatureLogger,
] as const;

export const COLD_CHAIN_BEAT_PHOTO_SRCS = [
  ...COLD_CHAIN_OVERVIEW_BEAT_PHOTOS.map((asset) => asset.src),
  ...COLD_CHAIN_TWIST_BEAT_PHOTOS.map((asset) => asset.src),
] as const;

export const COLD_CHAIN_OVERVIEW_LINES = [
  "Adaeze",
  "4:40",
  "generator",
  "rain",
  "walk-in refrigerator",
  "twenty-two minutes",
  "measles vaccine",
  "purchase order",
  "four small cold boxes",
  "motorcycle",
  "Bulera",
  "Nyamirama",
  "truck",
  "footpaths",
] as const;

export const COLD_CHAIN_TWIST_FILM_LINES = [
  "hour 96",
  "nine hours",
  "bridge",
  "thirty-one",
  "excursions",
  "sixty seconds",
  "detour",
] as const;

const NOTEBOOK_ON_FRAME = /8200|7000|17\.1%|order [AB] wins|dead tie/i;

export function coldChainOverviewFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the frame"];
  return COLD_CHAIN_OVERVIEW_LINES.filter((line) => !picture.includes(line));
}

export function coldChainTwistFilmGaps(picture: string): string[] {
  if (NOTEBOOK_ON_FRAME.test(picture)) return ["a notebook result is on the twist frame"];
  if (/pick order|choose order/i.test(picture)) return ["the twist picks an order"];
  return COLD_CHAIN_TWIST_FILM_LINES.filter((line) => !picture.includes(line));
}

export function coldChainFilmText(): string {
  return [
    ...Object.values(COLD_CHAIN_FILM_ASSETS).map((a) => a.src + a.credit),
    ...COLD_CHAIN_OVERVIEW_LINES,
    ...COLD_CHAIN_TWIST_FILM_LINES,
  ].join(" ");
}

export function coldChainPhotoFilmGaps(): string[] {
  return [
    ...coldChainOverviewFilmGaps(coldChainFilmText()),
    ...coldChainTwistFilmGaps(coldChainFilmText()),
    ...beatPhotoFilmReuseGaps(COLD_CHAIN_BEAT_PHOTO_SRCS),
  ];
}