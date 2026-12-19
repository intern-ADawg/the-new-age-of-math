import { PortPhotoBeat } from "./portPhotoBeat";
import {
  CINEMA_OVERVIEW_BEAT_PHOTOS,
  CINEMA_TWIST_BEAT_PHOTOS,
} from "../../data/cinemaFilm";

const OV_TITLES = [
  "Emily \u00b7 popcorn",
  "desk \u00b7 distributor",
  "releases \u00b7 theater",
  "showtime \u00b7 grid",
  "folders \u00b7 notes"
] as const;

const OV_BODIES = [
  "Emily Carlin popcorn box office crowd",
  "desk payroll distributor laptop email weekend",
  "animated adventure franchise theater event",
  "Emily showtime grid blank publish tonight",
  "notes knuckles folders side desk"
] as const;

const TW_TITLES = [
  "distributor \u00b7 flagship"
] as const;

const TW_BODIES = [
  "distributor email flagship placement co-op fee"
] as const;

export function CinemaBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={CINEMA_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function CinemaTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={CINEMA_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
