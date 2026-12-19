import { PortPhotoBeat } from "./portPhotoBeat";
import {
  AIRPLANE_MANUFACTURER_OVERVIEW_BEAT_PHOTOS,
  AIRPLANE_MANUFACTURER_TWIST_BEAT_PHOTOS,
} from "../../data/airplaneManufacturerFilm";

const OV_TITLES = [
  "laser · cutter",
  "turns · folders",
  "gives · thumbs"
] as const;

const OV_BODIES = [
  "laser cutter bolted floor Larson already",
  "turns folders spread across steel table",
  "gives thumbs machine picks folders walks"
] as const;

const TW_TITLES = [
  "parts · manufacturing",
  "Boeing · needs"
] as const;

const TW_BODIES = [
  "parts manufacturing facility China burned ground",
  "Boeing needs whichever component pitch chose"
] as const;

export function AirplaneManufacturerBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={AIRPLANE_MANUFACTURER_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function AirplaneManufacturerTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={AIRPLANE_MANUFACTURER_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
