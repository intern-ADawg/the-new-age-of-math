/** Port of cases/robotics-engineer/sensitivity_model.py — notebook checks in the student UI. */

export const ROBOTICS_PARAMS = {
  site_A_x: 28.0,
  site_A_y: 25.0,
  site_B_x: 33.0,
  site_B_y: 4.0,
  site_C_x: 27.0,
  site_C_y: 13.0,
  rough_terrain_speed_mph: 0.06,
  container_B_integrity_pct: 93.0,
  container_B_decay_pct_per_hr: 1.2,
  twist_cb_detour_extra_m: 15.0,
} as const;

const MPH_TO_M_PER_HR = 1609.34;

function dist(
  p: typeof ROBOTICS_PARAMS,
  s1: "A" | "B" | "C",
  s2: "A" | "B" | "C",
): number {
  const x1 = p[`site_${s1}_x` as const];
  const y1 = p[`site_${s1}_y` as const];
  const x2 = p[`site_${s2}_x` as const];
  const y2 = p[`site_${s2}_y` as const];
  return Math.hypot(x2 - x1, y2 - y1);
}

export function roboticsDistances(p: typeof ROBOTICS_PARAMS = ROBOTICS_PARAMS) {
  return {
    ca: dist(p, "C", "A"),
    cb: dist(p, "C", "B"),
    ab: dist(p, "A", "B"),
  };
}

export function roboticsSpeedMPerHr(p: typeof ROBOTICS_PARAMS = ROBOTICS_PARAMS) {
  return p.rough_terrain_speed_mph * MPH_TO_M_PER_HR;
}

export function roboticsRouteLengths(p: typeof ROBOTICS_PARAMS = ROBOTICS_PARAMS, cbLegExtraM = 0) {
  const d = roboticsDistances(p);
  return { cab: d.ca + d.ab, cba: d.cb + cbLegExtraM + d.ab };
}

export function roboticsTriangleSums(p: typeof ROBOTICS_PARAMS = ROBOTICS_PARAMS) {
  const d = roboticsDistances(p);
  return { caCb: d.ca + d.cb, caAb: d.ca + d.ab, cbAb: d.cb + d.ab };
}

export function evaluateRobotics(params: Partial<typeof ROBOTICS_PARAMS> = {}, cbLegExtraM = 0) {
  const p = { ...ROBOTICS_PARAMS, ...params };
  const speed = p.rough_terrain_speed_mph * MPH_TO_M_PER_HR;
  const d_ca = dist(p, "C", "A");
  const d_cb = dist(p, "C", "B") + cbLegExtraM;
  const d_ab = dist(p, "A", "B");
  const timeCAB = ((d_ca + d_ab) / speed) * 60;
  const timeCBA = ((d_cb + d_ab) / speed) * 60;
  return { A: -timeCAB, B: -timeCBA, minutesA: timeCAB, minutesB: timeCBA };
}

export function evaluateRoboticsTwist(params: Partial<typeof ROBOTICS_PARAMS> = {}) {
  const p = { ...ROBOTICS_PARAMS, ...params };
  return evaluateRobotics(p, p.twist_cb_detour_extra_m);
}

export function containerBIntegrity(elapsedHr: number, params: Partial<typeof ROBOTICS_PARAMS> = {}) {
  const p = { ...ROBOTICS_PARAMS, ...params };
  return p.container_B_integrity_pct - p.container_B_decay_pct_per_hr * elapsedHr;
}

export function nearRobotics(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}