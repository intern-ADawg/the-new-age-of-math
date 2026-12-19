import { PortPhotoBeat } from "./portPhotoBeat";
import {
  WILDFIRE_OVERVIEW_BEAT_PHOTOS,
  WILDFIRE_TWIST_BEAT_PHOTOS,
} from "../../data/wildfireFilm";

const OV_TITLES = [
  "sized · video",
  "governor · ready",
  "Overnight · reports",
  "office · starts"
] as const;

const OV_BODIES = [
  "sized video board National Interagency Center",
  "governor ready deploy National Guard voice",
  "Overnight reports confirmed through Dulce faster",
  "office starts walking"
] as const;

const TW_TITLES = [
  "Central · Command",
  "actually · compute"
] as const;

const TW_BODIES = [
  "Central Command radios Fernando manager wants",
  "actually compute against route distances towns"
] as const;

export function WildfireBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={WILDFIRE_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function WildfireTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={WILDFIRE_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
