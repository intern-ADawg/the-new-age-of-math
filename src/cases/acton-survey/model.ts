/** Port of cases/acton-survey/sensitivity_model.py — notebook checks only in the UI. */

import campuses from "../../data/actonCampuses.json";

export const ACTON_CAMPUSES = campuses as { name: string; n: number }[];

export const ACTON_TOTAL_POPULATION = 1420;
export const ACTON_CAMPUS_COUNT = ACTON_CAMPUSES.length;

export const ACTON_PARAMS = {
  sample_fraction: 0.1,
  learner_call_min: 17.5,
  coordination_call_min: 15.0,
};

function sampleSize(p: typeof ACTON_PARAMS) {
  return Math.round(p.sample_fraction * ACTON_TOTAL_POPULATION);
}

export function pZeroFromCampus(Ni: number, N: number, n: number) {
  if (N - Ni < n) return 0;
  let p = 1;
  for (let k = 0; k < n; k++) p *= (N - Ni - k) / (N - k);
  return p;
}

export function expectedCampusesReached(n: number) {
  const N = ACTON_TOTAL_POPULATION;
  if (n <= 0) return 0;
  if (n >= N) return ACTON_CAMPUS_COUNT;
  let expectedShutout = 0;
  for (const c of ACTON_CAMPUSES) {
    expectedShutout += pZeroFromCampus(c.n, N, n);
  }
  return ACTON_CAMPUS_COUNT - expectedShutout;
}

function hoursFor(n: number, campusesReached: number, p: typeof ACTON_PARAMS) {
  const learnerMinutes = n * p.learner_call_min;
  const coordinationMinutes = campusesReached * p.coordination_call_min;
  return (learnerMinutes + coordinationMinutes) / 60;
}

export function evaluateActon(params: Partial<typeof ACTON_PARAMS> = {}, detourH = 0) {
  const p = { ...ACTON_PARAMS, ...params };
  const n = sampleSize(p);
  const reachedA = expectedCampusesReached(n);
  const reachedB = ACTON_CAMPUSES.length;
  return {
    n,
    hoursA: round(hoursFor(n, reachedA, p) + detourH, 2),
    hoursB: round(hoursFor(n, reachedB, p) + detourH, 2),
    reachedA: round(reachedA, 1),
    reachedB,
  };
}

export function evaluateActonTwist() {
  return evaluateActon({ coordination_call_min: 20 });
}

function round(value: number, digits: number) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function nearActon(found: number, expected: number, tolerance: number) {
  return Math.abs(found - expected) <= tolerance;
}

export function pZeroPercent(Ni: number, n = sampleSize(ACTON_PARAMS)) {
  return 100 * pZeroFromCampus(Ni, ACTON_TOTAL_POPULATION, n);
}

export type CampusRow = { name: string; n: number; pct: number; ni: number };

/** Largest-remainder allocation to exactly 142 interviews (Hamilton method). */
export function stratifiedCampusRows(): CampusRow[] {
  const target = sampleSize(ACTON_PARAMS);
  const N = ACTON_TOTAL_POPULATION;
  const base = ACTON_CAMPUSES.map((c) => {
    const exact = (target * c.n) / N;
    return { ...c, pct: (100 * c.n) / N, floor: Math.floor(exact), remainder: exact - Math.floor(exact) };
  });
  let sum = base.reduce((s, row) => s + row.floor, 0);
  let left = target - sum;
  const order = [...base].sort((a, b) => b.remainder - a.remainder);
  const extra = new Map<string, number>();
  for (const row of order) {
    if (left <= 0) break;
    extra.set(row.name, (extra.get(row.name) ?? 0) + 1);
    left -= 1;
  }
  return base.map((row) => ({
    name: row.name,
    n: row.n,
    pct: Math.round(row.pct * 100) / 100,
    ni: row.floor + (extra.get(row.name) ?? 0),
  }));
}

export function evaluateD5(twistApplied: boolean) {
  const p = twistApplied ? { ...ACTON_PARAMS, coordination_call_min: 20 } : ACTON_PARAMS;
  const n = sampleSize(p);
  const reachedA = expectedCampusesReached(n);
  const learnMin = n * p.learner_call_min;
  const coordA = reachedA * p.coordination_call_min;
  const coordB = ACTON_CAMPUSES.length * p.coordination_call_min;
  const result = evaluateActon(p);
  return { n, reachedA, learnMin, coordA, coordB, hoursA: result.hoursA, hoursB: result.hoursB };
}