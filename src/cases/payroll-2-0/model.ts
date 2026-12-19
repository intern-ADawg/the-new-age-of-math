/** Port of cases/payroll-2-0/sensitivity_model.py — notebook checks in the student UI. */

export const PAYROLL_2_0_PARAMS = {
  martha_h2: 23400.0,
  paul_h2: 20500.0,
  christina_h2: 26450.0,
  tiago_h2: 18500.0,
  irene_h2: 23400.0,
  shortfall_target: 25000.0,
  revenue_2017: 261000.0,
  revenue_2018: 275000.0,
  christina_growth_attribution_pct: 0.41,
  option_a_employee: "christina",
} as const;

export const PAYROLL_EMPLOYEES = ["martha", "paul", "christina", "tiago", "irene"] as const;

export function payrollPool(p: typeof PAYROLL_2_0_PARAMS = PAYROLL_2_0_PARAMS): number {
  return PAYROLL_EMPLOYEES.reduce((sum, name) => sum + p[`${name}_h2`], 0);
}

export function evenKeelPercent(p: typeof PAYROLL_2_0_PARAMS = PAYROLL_2_0_PARAMS): number {
  return (100 * p.shortfall_target) / payrollPool(p);
}

export function evaluatePayroll20(
  params: Partial<typeof PAYROLL_2_0_PARAMS> & { option_a_employee?: string } = {},
) {
  const p = { ...PAYROLL_2_0_PARAMS, ...params };
  const emp = p.option_a_employee as (typeof PAYROLL_EMPLOYEES)[number];
  const aRemoved = p[`${emp}_h2`];
  return { A: Math.round(aRemoved * 100) / 100, B: Math.round(p.shortfall_target * 100) / 100 };
}

export function evaluatePayroll20Twist(
  params: Partial<typeof PAYROLL_2_0_PARAMS> & { option_a_employee?: string } = {},
) {
  const p = { ...PAYROLL_2_0_PARAMS, ...params };
  const base = evaluatePayroll20(p);
  if (p.option_a_employee === "christina") {
    const growth = p.revenue_2018 - p.revenue_2017;
    const atRisk = growth * p.christina_growth_attribution_pct;
    base.A = Math.round((base.A - atRisk) * 100) / 100;
  }
  return base;
}

export function payrollH2(name: (typeof PAYROLL_EMPLOYEES)[number], p: typeof PAYROLL_2_0_PARAMS = PAYROLL_2_0_PARAMS) {
  return p[`${name}_h2`];
}

export function evenKeelRemaining(p: typeof PAYROLL_2_0_PARAMS = PAYROLL_2_0_PARAMS) {
  const pct = evenKeelPercent(p) / 100;
  return {
    martha: p.martha_h2 * (1 - pct),
    paul: p.paul_h2 * (1 - pct),
    christina: p.christina_h2 * (1 - pct),
    tiago: p.tiago_h2 * (1 - pct),
    irene: p.irene_h2 * (1 - pct),
  };
}

export function payrollFullYear() {
  return { revenue: 127000 * 2, expenses: 32500 * 2, h1Payroll: 104390, h2AllSix: 125000 };
}

export function payrollProjectedProfit(kind: "keel" | "stop", removed = 26450) {
  const y = payrollFullYear();
  const h2 = kind === "keel" ? y.h2AllSix - 25000 : y.h2AllSix - removed;
  return y.revenue - y.expenses - y.h1Payroll - h2;
}

export function payrollTrendSlope() {
  return (-6500 - 7150) / 7;
}

export function payrollTrend2020Precut() {
  return -6500 + 2 * payrollTrendSlope();
}

export function payrollAtRiskGrowth(p: typeof PAYROLL_2_0_PARAMS = PAYROLL_2_0_PARAMS): number {
  return (p.revenue_2018 - p.revenue_2017) * p.christina_growth_attribution_pct;
}

export function nearPayroll20(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}
