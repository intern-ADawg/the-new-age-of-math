/** Port of cases/family-trip/sensitivity_model.py — cost basis checks (lower is better). */

export const FAMILY_TRIP_PARAMS = {
  fare_per_leg_usd: 237.0,
  paying_passengers: 4,
  tsa_fee_roundtrip_usd: 11.2,
  bag_fee_total_usd: 0.0,
  roundtrip_miles: 1888,
  irs_mileage_rate_usd: 0.76,
  gas_price_per_gal_usd: 4.17,
  mpg_highway: 27,
  hotel_rate_per_night_usd: 80.0,
  hotel_rooms: 2,
  hotel_nights: 2,
} as const;

function flyTotal(p: typeof FAMILY_TRIP_PARAMS) {
  return (
    p.paying_passengers * (2 * p.fare_per_leg_usd) +
    p.paying_passengers * p.tsa_fee_roundtrip_usd +
    p.bag_fee_total_usd
  );
}

function hotelTotal(p: typeof FAMILY_TRIP_PARAMS) {
  return p.hotel_rooms * p.hotel_nights * p.hotel_rate_per_night_usd;
}

function driveFullyLoaded(p: typeof FAMILY_TRIP_PARAMS) {
  return p.roundtrip_miles * p.irs_mileage_rate_usd + hotelTotal(p);
}

function driveGasOnly(p: typeof FAMILY_TRIP_PARAMS) {
  const gallons = Math.round((p.roundtrip_miles / p.mpg_highway) * 100) / 100;
  return Math.round(gallons * p.gas_price_per_gal_usd * 100) / 100 + hotelTotal(p);
}

export function familyTripItemized(params: Partial<typeof FAMILY_TRIP_PARAMS> = {}) {
  const p = { ...FAMILY_TRIP_PARAMS, ...params };
  const fares = p.paying_passengers * (2 * p.fare_per_leg_usd);
  const tsa = p.paying_passengers * p.tsa_fee_roundtrip_usd;
  const bags = p.bag_fee_total_usd;
  const hotel = hotelTotal(p);
  const gallons = Math.round((p.roundtrip_miles / p.mpg_highway) * 100) / 100;
  const fuel = Math.round(gallons * p.gas_price_per_gal_usd * 100) / 100;
  const irs = p.roundtrip_miles * p.irs_mileage_rate_usd;
  const fly = flyTotal(p);
  const driveIrs = driveFullyLoaded(p);
  const driveGas = driveGasOnly(p);
  return {
    paying: p.paying_passengers,
    fares,
    tsa,
    bags,
    hotel,
    gallons,
    fuel,
    irs,
    fly,
    driveIrs,
    driveGas,
    leftFly: 2500 - fly,
    leftDrive: 2500 - driveIrs,
    hoursFly: 2 * (2 + 18 / 60),
    hoursDrive: 2 * (9 + 34 / 60 + 4 + 55 / 60),
    nightsFly: 10,
    nightsDrive: 8,
    vacationDays: 5,
  };
}

export function evaluateFamilyTrip(params: Partial<typeof FAMILY_TRIP_PARAMS> = {}) {
  const p = { ...FAMILY_TRIP_PARAMS, ...params };
  return { A: flyTotal(p), B: driveFullyLoaded(p) };
}

export function evaluateFamilyTripTwist(params: Partial<typeof FAMILY_TRIP_PARAMS> = {}) {
  const p = { ...FAMILY_TRIP_PARAMS, ...params };
  return { A: flyTotal(p), B: driveGasOnly(p) };
}

export function nearFamilyTrip(guess: number, want: number, tol = 2): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}