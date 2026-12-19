/** Port of cases/house-plans/sensitivity_model.py — notebook checks in the student UI. */

export const HOUSE_PLANS_PARAMS = {
  farmhouse_sqft: 2912.0,
  ranch_sqft: 4494.0,
  tier_standard: 101.2,
  tier_plus: 122.63,
  tier_luxury: 148.57,
  loan_amount: 495000.0,
  loan_pct_of_total: 0.9,
  amenity_pool: 35000.0,
  amenity_home_theater: 14530.0,
  amenity_landscaping: 17250.0,
  amenity_detached_shop: 23265.0,
  amenity_putting_green: 17465.0,
  amenity_sport_court: 32890.0,
  amenity_custom_gate: 16125.0,
  amenity_outdoor_kitchen: 8580.0,
  twist_lumber_increase_pct: 6.0,
} as const;

const AMENITY_KEYS = [
  "amenity_pool",
  "amenity_home_theater",
  "amenity_landscaping",
  "amenity_detached_shop",
  "amenity_putting_green",
  "amenity_sport_court",
  "amenity_custom_gate",
  "amenity_outdoor_kitchen",
] as const;

type Params = typeof HOUSE_PLANS_PARAMS;

export function trueCeiling(p: Params = HOUSE_PLANS_PARAMS): number {
  return p.loan_amount / p.loan_pct_of_total;
}

function bestTierCost(p: Params, sqft: number, lumberMult: number) {
  const ceiling = trueCeiling(p);
  for (const tier of ["tier_luxury", "tier_plus", "tier_standard"] as const) {
    const cost = sqft * p[tier] * lumberMult;
    if (cost <= ceiling) return { tier, cost };
  }
  return { tier: "tier_standard" as const, cost: sqft * p.tier_standard * lumberMult };
}

function bestAmenityPackage(p: Params, budget: number) {
  const items = AMENITY_KEYS.map((k) => ({ k, cost: p[k] }));
  let bestTotal = 0;
  const n = items.length;
  for (let mask = 0; mask < 1 << n; mask++) {
    let total = 0;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) total += items[i].cost;
    }
    if (total <= budget && total > bestTotal) bestTotal = total;
  }
  return bestTotal;
}

function pctOfCeiling(p: Params, sqft: number, lumberMult = 1) {
  const ceiling = trueCeiling(p);
  const { cost: buildCost } = bestTierCost(p, sqft, lumberMult);
  const remaining = ceiling - buildCost;
  const amenityTotal = bestAmenityPackage(p, remaining);
  return (100 * (buildCost + amenityTotal)) / ceiling;
}

export function housePlansTierCosts(lumberMult = 1, p: Params = HOUSE_PLANS_PARAMS) {
  return {
    farmhouse: {
      standard: p.farmhouse_sqft * p.tier_standard * lumberMult,
      plus: p.farmhouse_sqft * p.tier_plus * lumberMult,
      luxury: p.farmhouse_sqft * p.tier_luxury * lumberMult,
    },
    ranch: {
      standard: p.ranch_sqft * p.tier_standard * lumberMult,
      plus: p.ranch_sqft * p.tier_plus * lumberMult,
      luxury: p.ranch_sqft * p.tier_luxury * lumberMult,
    },
  };
}

export function housePlansAmenityFits(lumberMult = 1, p: Params = HOUSE_PLANS_PARAMS) {
  const ceiling = trueCeiling(p);
  const builds = housePlansBuildCosts(lumberMult, p);
  const farmRemain = ceiling - builds.farmhouse.cost;
  const ranchRemain = ceiling - builds.ranch.cost;
  const farmAmenity = bestAmenityPackage(p, farmRemain);
  const ranchAmenity = bestAmenityPackage(p, ranchRemain);
  return {
    farmRemain,
    ranchRemain,
    farmAmenity,
    ranchAmenity,
    farmTotal: builds.farmhouse.cost + farmAmenity,
    ranchTotal: builds.ranch.cost + ranchAmenity,
    farmTier: builds.farmhouse.tier === "tier_luxury" ? 3 : builds.farmhouse.tier === "tier_plus" ? 2 : 1,
    ranchTier: builds.ranch.tier === "tier_luxury" ? 3 : builds.ranch.tier === "tier_plus" ? 2 : 1,
  };
}

export function housePlansBuildCosts(lumberMult = 1, p: Params = HOUSE_PLANS_PARAMS) {
  return {
    farmhouse: bestTierCost(p, p.farmhouse_sqft, lumberMult),
    ranch: bestTierCost(p, p.ranch_sqft, lumberMult),
  };
}

export function evaluateHousePlans(params: Partial<Params> = {}) {
  const p = { ...HOUSE_PLANS_PARAMS, ...params };
  return { A: pctOfCeiling(p, p.farmhouse_sqft, 1), B: pctOfCeiling(p, p.ranch_sqft, 1) };
}

export function evaluateHousePlansTwist(params: Partial<Params> = {}) {
  const p = { ...HOUSE_PLANS_PARAMS, ...params };
  const mult = 1 + p.twist_lumber_increase_pct / 100;
  return { A: pctOfCeiling(p, p.farmhouse_sqft, mult), B: pctOfCeiling(p, p.ranch_sqft, mult) };
}

export function nearHousePlans(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}
