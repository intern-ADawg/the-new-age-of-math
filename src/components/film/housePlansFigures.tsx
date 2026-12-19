import { PortPhotoBeat } from "./portPhotoBeat";
import {
  HOUSE_PLANS_OVERVIEW_BEAT_PHOTOS,
  HOUSE_PLANS_TWIST_BEAT_PHOTOS,
} from "../../data/housePlansFilm";

const OV_TITLES = [
  "Rachel \u00b7 RV",
  "family \u00b7 fire",
  "Cooper \u00b7 plans",
  "loan \u00b7 bank"
] as const;

const OV_BODIES = [
  "Rachel Davidson RV kids creek property",
  "family fire pit Cooper house plans",
  "Cooper floor plans picnic table stones",
  "Rachel loan paperwork coffee mug bank"
] as const;

const TW_TITLES = [
  "contractor \u00b7 lumber"
] as const;

const TW_BODIES = [
  "contractor calls lumber prices jumped build"
] as const;

export function HousePlansBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={HOUSE_PLANS_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function HousePlansTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={HOUSE_PLANS_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
