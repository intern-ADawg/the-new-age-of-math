/** Port of cases/navigation/sensitivity_model.py — notebook checks in the student UI. */

export const NAVIGATION_PARAMS = {
  seg_A_dist_mi: 0.6,
  seg_A_stop_delay_s: 11,
  seg_B_dist_mi: 0.8,
  seg_B_stop_delay_s: 21,
  seg_C_dist_mi: 1.5,
  seg_C_stop_delay_s: 0,
  seg_D_dist_mi: 0.5,
  seg_D_stop_delay_s: 11,
  twist_detour1_dist_mi: 0.7,
  twist_detour1_stop_delay_s: 16,
  twist_detour2_dist_mi: 0.6,
  twist_detour2_stop_delay_s: 11,
  legal_speed_local_mph: 25,
  legal_speed_highway_mph: 45,
  speeding_mph_over: 6,
  fine_usd: 10000,
  annual_taxi_income_usd: 42100,
  license_loss_years: 1,
} as const;

export const NAVIGATION_FLEX = ["speeding_mph_over", "license_loss_years"] as const;

function legTimeS(distMi: number, speedMph: number, stopDelayS: number): number {
  return (distMi / speedMph) * 3600 + stopDelayS;
}

export function evaluateNavigation(params: Partial<typeof NAVIGATION_PARAMS> = {}) {
  const p = { ...NAVIGATION_PARAMS, ...params };
  const localA = p.legal_speed_local_mph;
  const hwyA = p.legal_speed_highway_mph;
  const localB = p.legal_speed_local_mph + p.speeding_mph_over;
  const hwyB = p.legal_speed_highway_mph + p.speeding_mph_over;
  const timeA =
    legTimeS(p.seg_A_dist_mi, localA, p.seg_A_stop_delay_s) +
    legTimeS(p.seg_B_dist_mi, localA, p.seg_B_stop_delay_s) +
    legTimeS(p.seg_C_dist_mi, hwyA, p.seg_C_stop_delay_s) +
    legTimeS(p.seg_D_dist_mi, localA, p.seg_D_stop_delay_s);
  const timeB =
    legTimeS(p.seg_A_dist_mi, localB, p.seg_A_stop_delay_s) +
    legTimeS(p.seg_B_dist_mi, localB, p.seg_B_stop_delay_s) +
    legTimeS(p.seg_C_dist_mi, hwyB, p.seg_C_stop_delay_s) +
    legTimeS(p.seg_D_dist_mi, localB, p.seg_D_stop_delay_s);
  return { A: timeA, B: timeB };
}

export function evaluateNavigationTwist(params: Partial<typeof NAVIGATION_PARAMS> = {}) {
  const p = { ...NAVIGATION_PARAMS, ...params };
  const localA = p.legal_speed_local_mph;
  const localB = p.legal_speed_local_mph + p.speeding_mph_over;
  const timeA =
    legTimeS(p.seg_A_dist_mi, localA, p.seg_A_stop_delay_s) +
    legTimeS(p.seg_B_dist_mi, localA, p.seg_B_stop_delay_s) +
    legTimeS(p.twist_detour1_dist_mi, localA, p.twist_detour1_stop_delay_s) +
    legTimeS(p.twist_detour2_dist_mi, localA, p.twist_detour2_stop_delay_s) +
    legTimeS(p.seg_D_dist_mi, localA, p.seg_D_stop_delay_s);
  const timeB =
    legTimeS(p.seg_A_dist_mi, localB, p.seg_A_stop_delay_s) +
    legTimeS(p.seg_B_dist_mi, localB, p.seg_B_stop_delay_s) +
    legTimeS(p.twist_detour1_dist_mi, localB, p.twist_detour1_stop_delay_s) +
    legTimeS(p.twist_detour2_dist_mi, localB, p.twist_detour2_stop_delay_s) +
    legTimeS(p.seg_D_dist_mi, localB, p.seg_D_stop_delay_s);
  return { A: timeA, B: timeB };
}

export function navigationMarginPct(ev: { A: number; B: number }): number {
  return ev.B === 0 ? 0 : (100 * (ev.A - ev.B)) / ev.B;
}

export function navigationRiskPerMinuteSaved(params: Partial<typeof NAVIGATION_PARAMS> = {}) {
  const p = { ...NAVIGATION_PARAMS, ...params };
  const base = evaluateNavigation(p);
  const secondsSaved = base.A - base.B;
  const minutesSaved = secondsSaved / 60;
  const totalRiskUsd = p.fine_usd + p.annual_taxi_income_usd * p.license_loss_years;
  return {
    secondsSaved,
    minutesSaved,
    totalRiskUsd,
    riskUsdPerMinuteSaved: minutesSaved > 0 ? totalRiskUsd / minutesSaved : null,
  };
}

export function nearNavigation(got: number, want: number, tol = 2): boolean {
  return Number.isFinite(got) && Math.abs(got - want) <= tol;
}