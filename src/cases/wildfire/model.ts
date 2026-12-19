/** Port of cases/wildfire/sensitivity_model.py — D3 lead-time checks. */

export const WILDFIRE_PARAMS = {
  ros_head_ch_per_hr: 35.0,
  ros_flank_ch_per_hr: 27.0,
  elapsed_hours: 18 + 59 / 60,
  sector_deg: 45.0,
  dist_to_san_fernando_mi: 25.3,
  dist_to_santa_clarita_mi: 19.3,
  agua_dulce_units: 1303.0,
  agua_dulce_sqmi: 22.85,
  agua_dulce_occupied_pct: 95.0,
  agua_dulce_household_size: 2.79,
  twist_wind_accel_factor: 1.6,
} as const;

const CH_TO_FT = 66.0;
const SQCHAIN_PER_ACRE = 10.0;
const FT_PER_MILE = 5280.0;

function mph(chainsPerHr: number) {
  return (chainsPerHr * CH_TO_FT) / FT_PER_MILE;
}

type WildfireParams = { [K in keyof typeof WILDFIRE_PARAMS]: number };

export function wildfireMph(chainsPerHr: number) {
  return mph(chainsPerHr);
}

export function wildfireMarginPct(params: Partial<WildfireParams> = {}) {
  const lead = evaluateWildfire(params);
  return (100 * Math.abs(lead.A - lead.B)) / Math.min(lead.A, lead.B);
}

export function evaluateWildfire(params: Partial<WildfireParams> = {}) {
  const p = { ...WILDFIRE_PARAMS, ...params };
  const head = mph(p.ros_head_ch_per_hr);
  const flank = mph(p.ros_flank_ch_per_hr);
  return {
    A: p.dist_to_san_fernando_mi / head,
    B: p.dist_to_santa_clarita_mi / flank,
  };
}

export function evaluateWildfireTwist(params: Partial<WildfireParams> = {}) {
  const p = { ...WILDFIRE_PARAMS, ...params };
  const f = p.twist_wind_accel_factor;
  return evaluateWildfire({
    ...p,
    ros_head_ch_per_hr: p.ros_head_ch_per_hr * f,
    ros_flank_ch_per_hr: p.ros_flank_ch_per_hr * f,
  });
}

export function evaluateWildfireD1D2(params: Partial<WildfireParams> = {}) {
  const p = { ...WILDFIRE_PARAMS, ...params };
  const radiusChains = p.ros_head_ch_per_hr * p.elapsed_hours;
  const acresFull = (Math.PI * radiusChains ** 2) / SQCHAIN_PER_ACRE;
  const acresSector = acresFull * (p.sector_deg / 360);
  const unitsPerAcre = p.agua_dulce_units / p.agua_dulce_sqmi / 640;
  const newUnits = acresSector * unitsPerAcre;
  const people = newUnits * (p.agua_dulce_occupied_pct / 100) * p.agua_dulce_household_size;
  return { acres: acresSector, units: newUnits, people };
}

export function nearWildfire(guess: number, want: number, tol = 0.15): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}