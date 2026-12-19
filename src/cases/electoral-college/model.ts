/** Port of cases/electoral-college/sensitivity_model.py — projected EV within budget. */

export const CONTESTED = [
  ["Alaska", 3, 37, 45, 18],
  ["Arizona", 11, 39, 46, 15],
  ["Arkansas", 6, 24, 57, 19],
  ["California", 54, 54, 30, 16],
  ["Colorado", 10, 42, 38, 20],
  ["Florida", 30, 34, 45, 21],
  ["Georgia", 16, 40, 47, 13],
  ["Idaho", 4, 26, 55, 19],
  ["Illinois", 19, 43, 34, 23],
  ["Indiana", 11, 29, 48, 23],
  ["Iowa", 6, 40, 48, 12],
  ["Kansas", 6, 31, 47, 22],
  ["Kentucky", 8, 26, 55, 19],
  ["Maryland", 10, 56, 30, 14],
  ["Massachusetts", 11, 43, 21, 36],
  ["Michigan", 15, 40, 45, 15],
  ["Minnesota", 10, 45, 42, 13],
  ["Missouri", 10, 39, 52, 9],
  ["Montana", 4, 28, 49, 23],
  ["Nebraska", 5, 31, 47, 22],
  ["Nevada", 6, 45, 47, 8],
  ["New Hampshire", 4, 46, 37, 17],
  ["New Mexico", 5, 49, 41, 10],
  ["New York", 28, 46, 36, 18],
  ["North Carolina", 16, 37, 43, 20],
  ["North Dakota", 3, 17, 54, 29],
  ["Ohio", 17, 38, 50, 12],
  ["Oklahoma", 7, 27, 55, 18],
  ["Pennsylvania", 19, 43, 43, 14],
  ["South Dakota", 3, 28, 50, 22],
  ["Tennessee", 11, 29, 54, 17],
  ["Texas", 40, 39, 45, 16],
  ["Virginia", 13, 49, 43, 8],
  ["Washington", 12, 52, 38, 10],
  ["West Virginia", 4, 23, 59, 18],
  ["Wisconsin", 10, 41, 45, 14],
  ["Wyoming", 3, 15, 68, 17],
] as const;

export const ELECTORAL_PARAMS = {
  flat_fee: 500_000,
  half_day_cost: 200_000,
  swing_rate: 2,
  budget: 3_000_000,
  indiana_twist_delta: 4,
} as const;

const LOCKED_PEAKEN_EV = 50;
const ALREADY_LEANING_PEAKEN_EV = CONTESTED.reduce((sum, row) => sum + (row[2] > row[3] ? row[1] : 0), 0);
const BASE_EV = LOCKED_PEAKEN_EV + ALREADY_LEANING_PEAKEN_EV;

type Row = (typeof CONTESTED)[number];
type Params = typeof ELECTORAL_PARAMS;

export function electoralHalfDaysToFlip(peaken: number, farnsworth: number, undecided: number, swing: number) {
  return halfDaysToFlip(peaken, farnsworth, undecided, swing);
}

export function electoralVisitCost(halfDays: number, p: Params = ELECTORAL_PARAMS) {
  return p.flat_fee + halfDays * p.half_day_cost;
}

export function electoralLockedPeakenEv() {
  return LOCKED_PEAKEN_EV;
}

export function electoralAlreadyLeaningEv() {
  return ALREADY_LEANING_PEAKEN_EV;
}

export function electoralBaseEv() {
  return BASE_EV;
}

export const ELECTORAL_VOTES_NEEDED = 270;
export const ELECTORAL_QA_SAMPLE_STATES = ["Texas", "Pennsylvania", "Nevada"] as const;

export function electoralQaSampleWalkthrough(p: Params = ELECTORAL_PARAMS) {
  const rows = ELECTORAL_QA_SAMPLE_STATES.map((name) => {
    const row = CONTESTED.find((item) => item[0] === name)!;
    const eff = electoralStateEfficiency(row, p);
    return {
      name: row[0],
      ev: row[1],
      halfDays: eff.halfDays,
      cost: eff.cost,
      costPerEv: eff.costPerEv,
      costPerPoint: eff.costPerPoint,
      evGained: eff.canFlip && eff.halfDays > 0 ? row[1] : 0,
    };
  });
  let spent = 0;
  const running = rows.map((row) => {
    spent += row.cost;
    return { ...row, spent, remaining: p.budget - spent };
  });
  return {
    rows: running,
    spent,
    remaining: p.budget - spent,
    evGained: rows.reduce((sum, row) => sum + row.evGained, 0),
  };
}

export function electoralStateEfficiency(row: Row, p: Params = ELECTORAL_PARAMS) {
  const [, ev, peaken, farnsworth, undecided] = row;
  const halfDays = halfDaysToFlip(peaken, farnsworth, undecided, p.swing_rate);
  if (halfDays === null) {
    return { halfDays: -1, cost: 0, costPerEv: 0, points: 0, costPerPoint: 0, canFlip: false };
  }
  const cost = halfDays === 0 ? 0 : p.flat_fee + halfDays * p.half_day_cost;
  const points = halfDays * p.swing_rate;
  return {
    halfDays,
    cost,
    costPerEv: cost / ev,
    points,
    costPerPoint: points === 0 ? 0 : cost / points,
    canFlip: true,
  };
}

function halfDaysToFlip(peaken: number, farnsworth: number, undecided: number, swing: number) {
  const gap = farnsworth - peaken;
  if (gap < 0) return 0;
  let x = 0;
  while (true) {
    x += 1;
    if (x * swing > undecided) return null;
    if (peaken + x * swing > farnsworth) return x;
  }
}

function costToFlip(row: Row, p: Params) {
  const [, ev, peaken, farnsworth, undecided] = row;
  const x = halfDaysToFlip(peaken, farnsworth, undecided, p.swing_rate);
  if (x === null) return null;
  return { cost: p.flat_fee + x * p.half_day_cost, ev };
}

function run(orderKey: (r: Row) => number, p: Params, contested: readonly Row[]) {
  const candidates = contested.filter((r) => r[3] >= r[2]).sort((a, b) => orderKey(a) - orderKey(b));
  let spent = 0;
  let evWon = 0;
  for (const row of candidates) {
    const r = costToFlip(row, p);
    if (!r) continue;
    if (spent + r.cost <= p.budget) {
      spent += r.cost;
      evWon += r.ev;
    }
  }
  return BASE_EV + evWon;
}

export function evaluateElectoral(params: Partial<Params> = {}, contested: readonly Row[] = CONTESTED) {
  const p = { ...ELECTORAL_PARAMS, ...params };
  const a = run((r) => -r[1], p, contested);
  const b = run((r) => r[3] - r[2], p, contested);
  return { A: a, B: b };
}

export function evaluateElectoralTwist(params: Partial<Params> = {}) {
  const p = { ...ELECTORAL_PARAMS, ...params };
  const delta = p.indiana_twist_delta;
  const twisted = CONTESTED.map((row) =>
    row[0] === "Indiana"
      ? ([row[0], row[1], row[2], row[3] + delta, row[4] - delta] as Row)
      : row,
  );
  return evaluateElectoral(p, twisted);
}

export function nearElectoral(guess: number, want: number, tol = 1): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}