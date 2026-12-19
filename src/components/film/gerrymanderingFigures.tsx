import { PortPhotoBeat } from "./portPhotoBeat";
import {
  GERRYMANDERING_OVERVIEW_BEAT_PHOTOS,
  GERRYMANDERING_TWIST_BEAT_PHOTOS,
} from "../../data/gerrymanderingFilm";

const OV_TITLES = [
  "Boise · conference",
  "filing · deadline",
  "printout · Treasure",
  "clear · commission",
  "picks · doesn",
  "Whichever · recommends",
  "hypothetical · scenario"
] as const;

const OV_BODIES = [
  "Boise conference smells burnt coffee erase",
  "filing deadline Commission Reapportionment public draft",
  "printout Treasure Valley nearly whole district",
  "clear commission tolerance commission lawyers telling",
  "picks doesn uncap",
  "Whichever recommends tomorrow morning commissioners three",
  "hypothetical scenario built Idaho Idaho gained"
] as const;

const TW_TITLES = [
  "Whichever · picked",
  "Modeling · Assumption",
  "recommendation · cannot"
] as const;

const TW_BODIES = [
  "Whichever picked efficiency numbers baseline projection",
  "Modeling Assumption gives every region share",
  "recommendation cannot plans apart recommendation stand"
] as const;

export function GerrymanderingBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={GERRYMANDERING_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function GerrymanderingTwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={GERRYMANDERING_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
