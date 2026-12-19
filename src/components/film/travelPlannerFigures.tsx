import { PortPhotoBeat } from "./portPhotoBeat";
import {
  TRAVEL_PLANNER_OVERVIEW_BEAT_PHOTOS,
  TRAVEL_PLANNER_TWIST_BEAT_PHOTOS,
} from "../../data/travelPlannerFilm";

const OV_TITLES = [
  "Gina \u00b7 Boulder",
  "Elizabeth \u00b7 seal",
  "legal \u00b7 pad",
  "envelope \u00b7 check",
  "browser \u00b7 tabs"
] as const;

const OV_BODIES = [
  "Gina James Betteridge Boulder kitchen Christmas",
  "Elizabeth seal itinerary surprise family",
  "Gina legal pad cherished memory James",
  "envelope hotel park six people check",
  "browser tabs Wizarding World Disneyland typing"
] as const;

const TW_TITLES = [
  "Henrietta \u00b7 calendar"
] as const;

const TW_BODIES = [
  "Gina calendar envelope Henrietta turns Day"
] as const;

export function TravelPlannerBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={TRAVEL_PLANNER_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function TravelPlannerTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={TRAVEL_PLANNER_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
