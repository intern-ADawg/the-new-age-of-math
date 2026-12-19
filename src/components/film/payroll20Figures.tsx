import { PortPhotoBeat } from "./portPhotoBeat";
import {
  PAYROLL_2_0_OVERVIEW_BEAT_PHOTOS,
  PAYROLL_2_0_TWIST_BEAT_PHOTOS,
} from "../../data/payroll20Film";

const OV_TITLES = [
  "Nashville \u00b7 Francesca",
  "coffee \u00b7 storefront",
  "bookkeeper \u00b7 phone",
  "number \u00b7 faces",
  "crosses \u00b7 keys"
] as const;

const OV_BODIES = [
  "Nashville Francesca Molianari storefront morning",
  "coffee shop machine buzzing jacket pocket",
  "bookkeeper email phone napkins invoices",
  "number walking door looking five faces",
  "Francesca crosses street keys already hand"
] as const;

const TW_TITLES = [
  "trade-show \u00b7 Christina",
  "sales \u00b7 growth"
] as const;

const TW_BODIES = [
  "trade-show organizer emails Francesca Christina booth",
  "sales share revenue growth attribution floor"
] as const;

export function Payroll20Beat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={PAYROLL_2_0_OVERVIEW_BEAT_PHOTOS}
      titleLines={OV_TITLES}
      bodyLines={OV_BODIES}
    />
  );
}

export function Payroll20TwistBeat({ index }: { index: number }) {
  return (
    <PortPhotoBeat
      index={index}
      photos={PAYROLL_2_0_TWIST_BEAT_PHOTOS}
      titleLines={TW_TITLES}
      bodyLines={TW_BODIES}
    />
  );
}
