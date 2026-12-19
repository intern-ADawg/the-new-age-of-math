import { PortPhotoBeat } from "./portPhotoBeat";
import {
  ELECTORAL_COLLEGE_OVERVIEW_BEAT_PHOTOS,
  ELECTORAL_COLLEGE_TWIST_BEAT_PHOTOS,
} from "../../data/electoralCollegeFilm";

const OV_TITLES = [
  "conference · smells",
  "Alright · folks",
  "Onerog · clicks",
  "seconds · noise",
  "looks · spreadsheet",
  "Someone · Peaken",
  "pulls · spreadsheet"
] as const;

const OV_BODIES = [
  "conference smells burnt coffee erase marker",
  "Alright folks listen doesn raise voice",
  "Onerog clicks slide without looking Sarah",
  "seconds noise useful finds doesn holds",
  "looks spreadsheet front single highlighted yellow",
  "Someone Peaken where first",
  "pulls spreadsheet closer reaches laptop"
] as const;

const TW_TITLES = [
  "Indiana · released",
  "change · seconds"
] as const;

const TW_BODIES = [
  "Indiana released corrected follow verification round",
  "change seconds changing states"
] as const;

export function ElectoralCollegeBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={ELECTORAL_COLLEGE_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function ElectoralCollegeTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={ELECTORAL_COLLEGE_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
