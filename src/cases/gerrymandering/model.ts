/**
 * Gerrymandering notebook baselines from cases/gerrymandering/sensitivity_model.py evaluate_all(PARAMS).
 * Full map arithmetic stays in corpus Python; the app checks disclosed D1/D3 figures.
 */

export const GERRYMANDERING_BASELINE = {
  A: { worst_dev_pct: 1.03, projected_eg_pct: 12.56, counties_divided: 1 },
  B: { worst_dev_pct: 0.0, projected_eg_pct: 12.56, counties_divided: 2 },
} as const;

const TV_POP = 726072;
const WEST_POP = 569068;
const EAST_POP = 543966;
const STATE_POP = 1839106;
const ADA_POP = 494967;
const CANYON_POP = 231105;

export function gerrymanderingIdealPop() {
  return STATE_POP / 3;
}

export function gerrymanderingDistrictPops(plan: "A" | "B") {
  if (plan === "A") {
    const toW = Math.round(TV_POP * 0.056);
    const toE = Math.round(TV_POP * 0.091);
    return [WEST_POP + toW, EAST_POP + toE, TV_POP - toW - toE] as const;
  }
  const toW = 43967;
  const toE = 69069;
  return [WEST_POP + toW, EAST_POP + toE, TV_POP - toW - toE] as const;
}

export function gerrymanderingDeviations(plan: "A" | "B") {
  const ideal = gerrymanderingIdealPop();
  return gerrymanderingDistrictPops(plan).map((p) => (100 * (p - ideal)) / ideal);
}

export function gerrymanderingCountyDepth(plan: "A" | "B") {
  if (plan === "A") {
    const moved = Math.round(TV_POP * 0.056) + Math.round(TV_POP * 0.091);
    return { ada: 0, canyon: (100 * moved) / CANYON_POP };
  }
  const moved = 43967 + 69069;
  const pct = (100 * moved) / TV_POP;
  return { ada: pct, canyon: pct };
}

export function gerrymanderingBaselineEgParts() {
  const districts = [
    { r: 310736, d: 131380 },
    { r: 250669, d: 124151 },
  ];
  let dWasted = 0;
  let rWasted = 0;
  let total = 0;
  const rows = districts.map(({ r, d }) => {
    const t = r + d;
    const need = Math.floor(t / 2) + 1;
    const wastedD = r > d ? d : d - need;
    const wastedR = r > d ? r - need : r;
    dWasted += wastedD;
    rWasted += wastedR;
    total += t;
    return { twoParty: t, need, wastedD, wastedR };
  });
  return {
    rows,
    dWasted,
    rWasted,
    total,
    egPct: (100 * (dWasted - rWasted)) / total,
  };
}

export function gerrymanderingTreasureValleyUnder18() {
  return (ADA_POP * 23.53 + CANYON_POP * 27.98) / TV_POP;
}

export function evaluateGerrymandering() {
  const eg = GERRYMANDERING_BASELINE.A.projected_eg_pct;
  return { A: -eg, B: -eg };
}

export function nearGerrymandering(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}