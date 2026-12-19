import { PortPhotoBeat } from "./portPhotoBeat";
import {
  NUCLEAR_WASTE_OVERVIEW_BEAT_PHOTOS,
  NUCLEAR_WASTE_TWIST_BEAT_PHOTOS,
} from "../../data/nuclearWasteFilm";

const OV_TITLES = [
  "Chairman \u00b7 hearing",
  "CEOs \u00b7 witness",
  "questioning \u00b7 commissioners",
  "folders \u00b7 decades"
] as const;

const OV_BODIES = [
  "Chairman hearing commission bids Region Three",
  "CEOs witness table storage method safety",
  "questioning Chairman commissioners decision session",
  "room empties folders storage plans decades"
] as const;

const TW_TITLES = [
  "rail \u00b7 urban"
] as const;

const TW_BODIES = [
  "Transportation reactor sites rail urban centers"
] as const;

export function NuclearWasteBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={NUCLEAR_WASTE_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function NuclearWasteTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={NUCLEAR_WASTE_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
