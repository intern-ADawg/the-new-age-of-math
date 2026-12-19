/** Port of cases/nuclear-waste/sensitivity_model.py — notebook checks in the student UI. */

export const NUCLEAR_WASTE_PARAMS = {
  rod_length_in: 19.0,
  rod_diameter_in: 2.5,
  barrel_height_ft: 7.0,
  barrel_diameter_ft: 3.0,
  isolation_usable_acres: 16.8,
  isolation_transport_per_barrel: 164.92,
  isolation_storage_per_barrel_yr: 1419.43,
  isolation_lining_rate_per_sqft: 12.5,
  safety_rating_isolation: 4.8,
  crate_side_ft: 5.0,
  nustorage_stack_factor: 3,
  nustorage_sqft: 168539.0,
  nustorage_transport_per_crate: 103.57,
  nustorage_storage_per_crate_yr: 983.69,
  safety_rating_nustorage: 4.5,
  rods_needed: 250000,
  packing_efficiency: 1.0,
  site_fill_efficiency: 1.0,
} as const;

const SQFT_PER_ACRE = 43560.0;

type Params = typeof NUCLEAR_WASTE_PARAMS;

function rodVolumeCuft(p: Params): number {
  const rFt = p.rod_diameter_in / 2.0 / 12.0;
  const hFt = p.rod_length_in / 12.0;
  return Math.PI * rFt ** 2 * hFt;
}

function barrelVolumeCuft(p: Params): number {
  const r = p.barrel_diameter_ft / 2.0;
  return Math.PI * r ** 2 * p.barrel_height_ft;
}

function barrelFootprintSqft(p: Params): number {
  const r = p.barrel_diameter_ft / 2.0;
  return Math.PI * r ** 2;
}

export function barrelSurfaceAreaSqft(p: Params = NUCLEAR_WASTE_PARAMS): number {
  const r = p.barrel_diameter_ft / 2.0;
  return 2 * Math.PI * r ** 2 + 2 * Math.PI * r * p.barrel_height_ft;
}

function crateVolumeCuft(p: Params): number {
  return p.crate_side_ft ** 3;
}

function crateFootprintSqft(p: Params): number {
  return p.crate_side_ft ** 2;
}

export function nuclearVolumes(p: Params = NUCLEAR_WASTE_PARAMS) {
  return {
    rod: rodVolumeCuft(p),
    barrel: barrelVolumeCuft(p),
    crate: crateVolumeCuft(p),
  };
}

export function d1RodsPerContainer(p: Params = NUCLEAR_WASTE_PARAMS) {
  const rodV = rodVolumeCuft(p);
  const eff = Math.max(0, p.packing_efficiency);
  return {
    rodsPerBarrel: Math.floor((eff * barrelVolumeCuft(p)) / rodV),
    rodsPerCrate: Math.floor((eff * crateVolumeCuft(p)) / rodV),
  };
}

export function d2OrderCost(p: Params = NUCLEAR_WASTE_PARAMS) {
  const { rodsPerBarrel, rodsPerCrate } = d1RodsPerContainer(p);
  const barrelsNeeded = Math.ceil(p.rods_needed / rodsPerBarrel);
  const cratesNeeded = Math.ceil(p.rods_needed / rodsPerCrate);
  const isolationCost =
    barrelsNeeded * p.isolation_transport_per_barrel + barrelsNeeded * p.isolation_storage_per_barrel_yr;
  const nustorageCost =
    cratesNeeded * p.nustorage_transport_per_crate + cratesNeeded * p.nustorage_storage_per_crate_yr;
  return { barrelsNeeded, cratesNeeded, isolationCost, nustorageCost };
}

export function d3MaxCapacity(p: Params = NUCLEAR_WASTE_PARAMS) {
  const eff = Math.max(0, p.site_fill_efficiency);
  const isoUsableSqft = p.isolation_usable_acres * SQFT_PER_ACRE;
  const isolationMaxBarrels = Math.floor((eff * isoUsableSqft) / barrelFootprintSqft(p));
  const nustorageMaxCrates =
    Math.floor((eff * p.nustorage_sqft) / crateFootprintSqft(p)) * p.nustorage_stack_factor;
  return {
    isolationMaxBarrels,
    nustorageMaxCrates,
    isolationRevenue: isolationMaxBarrels * p.isolation_storage_per_barrel_yr,
    nustorageRevenue: nustorageMaxCrates * p.nustorage_storage_per_crate_yr,
  };
}

export function d6LiningCost(p: Params = NUCLEAR_WASTE_PARAMS) {
  const sa = barrelSurfaceAreaSqft(p);
  const perBarrel = sa * p.isolation_lining_rate_per_sqft;
  const { barrelsNeeded } = d2OrderCost(p);
  return { surfaceArea: sa, perBarrel, total: perBarrel * barrelsNeeded };
}

export function evaluateNuclearWaste(params: Partial<Params> = {}) {
  const p = { ...NUCLEAR_WASTE_PARAMS, ...params };
  return { A: p.safety_rating_isolation, B: p.safety_rating_nustorage };
}

export function safetyRatingPercentDiff(params: Partial<Params> = {}): number {
  const { A, B } = evaluateNuclearWaste(params);
  return (100 * (A - B)) / B;
}

export function nearNuclearWaste(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}
