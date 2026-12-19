import { PortPhotoBeat } from "./portPhotoBeat";
import {
  FAMILY_TRIP_OVERVIEW_BEAT_PHOTOS,
  FAMILY_TRIP_TWIST_BEAT_PHOTOS,
} from "../../data/familyTripFilm";

const OV_TITLES = [
  "Boise · Vegas",
  "Across · kitchen",
  "Ronaldo · Cedric",
  "looking · Allegiant",
  "Patricia · doesn",
  "glances · looks",
  "Somewhere · pocket",
  "Someone · close"
] as const;

const OV_BODIES = [
  "Boise Vegas Gilbert Odyssey overnight Allegiant",
  "Across kitchen hunched laptop browser refreshed",
  "Ronaldo Cedric arguing about noise nothing",
  "looking Allegiant tonight",
  "Patricia doesn answer right already piece",
  "glances looks nothing",
  "Somewhere pocket calculator still unfinished cursor",
  "Someone close"
] as const;

const TW_TITLES = [
  "stops · number",
  "Price · every"
] as const;

const TW_BODIES = [
  "stops number wrote under driving leaves",
  "Price every round miles Vegas hotel"
] as const;

export function FamilyTripBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={FAMILY_TRIP_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function FamilyTripTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={FAMILY_TRIP_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
