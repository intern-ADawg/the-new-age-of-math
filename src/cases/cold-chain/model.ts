/** Port of cases/cold-chain/sensitivity_model.py — notebook checks in the student UI. */

export const COLD_CHAIN_PARAMS = {
  opening_cost_h: 4.0,
  in_spec_fraction: 1.0,
  cold_life_A_h: 132.3,
  cold_life_B_h: 138.0,
  vol_per_dose_cm3: 2.1,
  litres_per_box_A: 6.0,
  litres_per_box_B: 20.0,
  twist_detour_h: 9.0,
} as const;

export const COLD_CHAIN_FLEX = ["opening_cost_h", "in_spec_fraction"] as const;

const BOXES_A_TRUCK = 3;
const BOXES_A_MOTO = 1;
const BOXES_B_TRUCK = 2;
const OPENINGS_PER_BOX = 2;

type CircuitStop = { need: number; hour: number; motorcycle: boolean };

const CIRCUIT: CircuitStop[] = [
  { need: 2100, hour: 18, motorcycle: false },
  { need: 1850, hour: 41, motorcycle: false },
  { need: 1600, hour: 67, motorcycle: false },
  { need: 1450, hour: 96, motorcycle: false },
  { need: 1200, hour: 118, motorcycle: true },
  { need: 800, hour: 134, motorcycle: true },
];

function legInSpec(
  p: typeof COLD_CHAIN_PARAMS,
  _boxes: number,
  _litres: number,
  coldLife: number,
  stops: CircuitStop[],
  detourH = 0,
): number {
  const eff = p.in_spec_fraction * coldLife - OPENINGS_PER_BOX * p.opening_cost_h;
  let total = 0;
  for (const stop of stops) {
    const h = stop.hour + (stop.motorcycle ? detourH : 0);
    if (h <= eff) total += stop.need;
  }
  return total;
}

export function evaluateColdChain(params: Partial<typeof COLD_CHAIN_PARAMS> = {}, detourH = 0) {
  const p = { ...COLD_CHAIN_PARAMS, ...params };
  const truckStops = CIRCUIT.filter((s) => !s.motorcycle);
  const motoStops = CIRCUIT.filter((s) => s.motorcycle);
  const aInSpec =
    legInSpec(p, BOXES_A_TRUCK, p.litres_per_box_A, p.cold_life_A_h, truckStops) +
    legInSpec(p, BOXES_A_MOTO, p.litres_per_box_A, p.cold_life_A_h, motoStops, detourH);
  const bInSpec = legInSpec(p, BOXES_B_TRUCK, p.litres_per_box_B, p.cold_life_B_h, truckStops);
  return { A: aInSpec, B: bInSpec };
}

export function evaluateColdChainTwist(params: Partial<typeof COLD_CHAIN_PARAMS> = {}) {
  const p = { ...COLD_CHAIN_PARAMS, ...params };
  return evaluateColdChain(p, p.twist_detour_h);
}

export function coldChainMarginPct(ev: { A: number; B: number }): number {
  return ev.B === 0 ? 0 : (100 * (ev.A - ev.B)) / ev.B;
}

export function expectedColdChainBase() {
  return evaluateColdChain();
}

export function expectedColdChainTwist() {
  return evaluateColdChainTwist();
}

export function nearColdChain(got: number, want: number, tolPct = 0.02): boolean {
  if (!Number.isFinite(got)) return false;
  return Math.abs(got - want) <= Math.max(1, Math.abs(want) * tolPct);
}