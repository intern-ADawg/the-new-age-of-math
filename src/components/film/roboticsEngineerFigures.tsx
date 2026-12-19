import { PortPhotoBeat } from "./portPhotoBeat";
import {
  ROBOTICS_ENGINEER_OVERVIEW_BEAT_PHOTOS,
  ROBOTICS_ENGINEER_TWIST_BEAT_PHOTOS,
} from "../../data/roboticsEngineerFilm";

const OV_TITLES = [
  "Spencer · Tollson",
  "There · outside",
  "classified · cargo",
  "Spencer · lands",
  "already · Ultron"
] as const;

const OV_BODIES = [
  "Spencer Tollson phone vibrates across bedside",
  "There outside already begun loading Ultron",
  "classified cargo recovered being allowed crash",
  "Spencer lands already reached staging Ultron",
  "already Ultron nearest container still there"
] as const;

const TW_TITLES = [
  "Ultron · started"
] as const;

const TW_BODIES = [
  "Ultron started moving secondary explosion sends"
] as const;

export function RoboticsEngineerBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={ROBOTICS_ENGINEER_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function RoboticsEngineerTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={ROBOTICS_ENGINEER_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
