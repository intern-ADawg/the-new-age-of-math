/** Port of cases/travel-planner/sensitivity_model.py — notebook checks in the student UI. */

export const TRAVEL_PLANNER_PARAMS = {
  universal_1day_family_list: 533.0,
  zoo_1day_family_list: 370.0,
  disneyland_2day_family_list: 1635.0,
  legoland_1day_family_list: 345.0,
  tier_2pct: 0.02,
  tier_6pct: 0.06,
  hotel_discount: 0.085,
  agency_fee_pct: 0.04,
  plan_a_hotel_rate: 139.0,
  plan_b_hotel_rate: 210.0,
  budget_cap: 3950.0,
} as const;

const PLAN_A_NIGHTS = 5;
const PLAN_B_NIGHTS = 4;

type Params = typeof TRAVEL_PLANNER_PARAMS;

export function travelFamilyLists(p: Params = TRAVEL_PLANNER_PARAMS) {
  return {
    universal: p.universal_1day_family_list,
    zoo: p.zoo_1day_family_list,
    disneyland: p.disneyland_2day_family_list,
    legoland: p.legoland_1day_family_list,
  };
}

export function travelAgencyFees(params: Partial<Params> = {}) {
  const p = { ...TRAVEL_PLANNER_PARAMS, ...params };
  const base = evaluateTravelPlanner(p);
  return {
    a: (base.aTickets + base.aHotel) * p.agency_fee_pct,
    b: (base.bTickets + base.bHotel) * p.agency_fee_pct,
    aHeadroom: p.budget_cap - base.A,
    bHeadroom: p.budget_cap - base.B,
    aHeadroomPct: (100 * (p.budget_cap - base.A)) / p.budget_cap,
    bHeadroomPct: (100 * (p.budget_cap - base.B)) / p.budget_cap,
  };
}

export function evaluateTravelPlanner(params: Partial<Params> = {}) {
  const p = { ...TRAVEL_PLANNER_PARAMS, ...params };
  const universalTotal = 3 * p.universal_1day_family_list * (1 - p.tier_6pct);
  const zooTotal = p.zoo_1day_family_list * (1 - p.tier_2pct);
  const aTickets = universalTotal + zooTotal;
  const aHotel = PLAN_A_NIGHTS * p.plan_a_hotel_rate * (1 - p.hotel_discount);
  const aTotal = (aTickets + aHotel) * (1 + p.agency_fee_pct);

  const disneylandTotal = p.disneyland_2day_family_list * (1 - p.tier_2pct);
  const legolandTotal = p.legoland_1day_family_list * (1 - p.tier_2pct);
  const bTickets = disneylandTotal + legolandTotal;
  const bHotel = PLAN_B_NIGHTS * p.plan_b_hotel_rate * (1 - p.hotel_discount);
  const bTotal = (bTickets + bHotel) * (1 + p.agency_fee_pct);

  return { A: aTotal, B: bTotal, aTickets, bTickets, aHotel, bHotel };
}

/** Henrietta turns 3 on Day 3 — extra child tickets after Day 2, priced at the 2% standalone tier. */
export function evaluateTravelPlannerTwist(params: Partial<Params> = {}) {
  const p = { ...TRAVEL_PLANNER_PARAMS, ...params };
  const base = evaluateTravelPlanner(p);
  const extraATickets = 103.0 * (1 - p.tier_2pct) + 68.0 * (1 - p.tier_2pct);
  const extraBTickets = 69.0 * (1 - p.tier_2pct);
  return {
    A: base.A + extraATickets * (1 + p.agency_fee_pct),
    B: base.B + extraBTickets * (1 + p.agency_fee_pct),
  };
}

export function nearTravelPlanner(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}
