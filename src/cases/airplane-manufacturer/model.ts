/** Port of cases/airplane-manufacturer/sensitivity_model.py — D8 efficiency checks. */

const IN = 0.0254;

export const AIRPLANE_PARAMS = {
  sheet_w_m: 7.0,
  sheet_h_m: 5.0,
  aluminum_cost_per_m2: 76.8,
  scrap_resale_per_m2: 23.45,
  wage_per_hr_per_employee: 45.0,
  employees_running_machine: 2,
  hours_per_day: 20.0,
  days_per_week: 5.0,
  machine_cost: 136500.0,
  cut_speed_m_per_min: 3.0,
  load_time_min: 35.0,
  oring_outer_d_in: 72.0,
  oring_inner_d_in: 54.0,
  oring_sell_price: 5498.0,
  oring_bend_cost: 4870.0,
  disk_square_side_in: 28.0,
  disk_overall_h_in: 36.0,
  disk_teeth_per_side: 3,
  disk_hole_d_in: 9.0,
  disk_sell_price: 657.0,
  twist_bonus_per_part: 114.0,
  twist_bonus_flat: 200000.0,
  twist_target_units: 5000,
  twist_sprint_days: 10,
  twist_hours_per_day: 20.0,
} as const;

type Params = typeof AIRPLANE_PARAMS;

function oringPart(p: Params) {
  const outer = p.oring_outer_d_in * IN;
  const inner = p.oring_inner_d_in * IN;
  const cutPath = Math.PI * (outer + inner);
  const cutTime = cutPath / p.cut_speed_m_per_min;
  const netArea = Math.PI * ((outer / 2) ** 2 - (inner / 2) ** 2);
  const bbox = outer;
  const perRow = Math.floor(p.sheet_w_m / bbox);
  const perCol = Math.floor(p.sheet_h_m / bbox);
  const perSheet = Math.max(1, perRow * perCol);
  return { cutTime, netArea, perSheet };
}

function diskPart(p: Params) {
  const side = p.disk_square_side_in * IN;
  const n = p.disk_teeth_per_side;
  const toothBase = side / n;
  const toothHeight = Math.max(0, (p.disk_overall_h_in - p.disk_square_side_in) / 2) * IN;
  const toothSlant = Math.sqrt((toothBase / 2) ** 2 + toothHeight ** 2);
  const teethTotal = 4 * n;
  const perimeter = teethTotal * 2 * toothSlant;
  const holeD = p.disk_hole_d_in * IN;
  const cutPath = perimeter + Math.PI * holeD;
  const cutTime = cutPath / p.cut_speed_m_per_min;
  const toothArea = 0.5 * toothBase * toothHeight;
  const netArea = side ** 2 + teethTotal * toothArea - Math.PI * (holeD / 2) ** 2;
  const bbox = p.disk_overall_h_in * IN;
  const perRow = Math.floor(p.sheet_w_m / bbox);
  const perCol = Math.floor(p.sheet_h_m / bbox);
  const perSheet = Math.max(1, perRow * perCol);
  return { cutTime, netArea, perSheet };
}

function perSheetEconomics(p: Params, part: ReturnType<typeof oringPart>) {
  const cycleTime = p.load_time_min + part.perSheet * part.cutTime;
  return { cycleTime };
}

function partEconomics(p: Params, part: ReturnType<typeof oringPart>, bendCost: number, sellPrice: number) {
  const sheetArea = p.sheet_w_m * p.sheet_h_m;
  const sheetCost = sheetArea * p.aluminum_cost_per_m2;
  const cycleTime = p.load_time_min + part.perSheet * part.cutTime;
  const scrapArea = Math.max(0, sheetArea - part.perSheet * part.netArea);
  const scrapValue = scrapArea * p.scrap_resale_per_m2;
  const materialCost = (sheetCost - scrapValue) / part.perSheet;
  const laborCost =
    ((cycleTime / 60) * p.wage_per_hr_per_employee * p.employees_running_machine) / part.perSheet;
  const totalCost = materialCost + laborCost + bendCost;
  const profit = sellPrice - totalCost;
  const weekMin = p.hours_per_day * p.days_per_week * 60;
  const sheetsPerWeek = Math.floor(weekMin / cycleTime);
  const partsPerWeek = sheetsPerWeek * part.perSheet;
  const weeklyProfit = partsPerWeek * profit;
  return {
    cutPath: 0,
    cutTime: part.cutTime,
    netArea: part.netArea,
    perSheet: part.perSheet,
    sheetPct: (100 * part.netArea) / sheetArea,
    cycleTime,
    materialCost,
    laborCost,
    totalCost,
    profit,
    marginPct: (100 * profit) / sellPrice,
    sheetsPerWeek,
    partsPerWeek,
    weeklyProfit,
    breakevenWeeks: p.machine_cost / weeklyProfit,
    minPerM2: part.cutTime / part.netArea,
  };
}

export function airplaneCutPaths(params: Partial<Params> = {}) {
  const p = { ...AIRPLANE_PARAMS, ...params };
  const outer = p.oring_outer_d_in * IN;
  const inner = p.oring_inner_d_in * IN;
  const oringPath = Math.PI * (outer + inner);
  const side = p.disk_square_side_in * IN;
  const n = p.disk_teeth_per_side;
  const toothBase = side / n;
  const toothHeight = Math.max(0, (p.disk_overall_h_in - p.disk_square_side_in) / 2) * IN;
  const toothSlant = Math.sqrt((toothBase / 2) ** 2 + toothHeight ** 2);
  const diskPath = 4 * n * 2 * toothSlant + Math.PI * p.disk_hole_d_in * IN;
  return { disk: diskPath, oring: oringPath };
}

export function airplaneWorkbench(params: Partial<Params> = {}) {
  const p = { ...AIRPLANE_PARAMS, ...params };
  const disk = diskPart(p);
  const ring = oringPart(p);
  const paths = airplaneCutPaths(p);
  const diskE = partEconomics(p, disk, 0, p.disk_sell_price);
  const ringE = partEconomics(p, ring, p.oring_bend_cost, p.oring_sell_price);
  return {
    disk: { ...diskE, cutPath: paths.disk },
    oring: { ...ringE, cutPath: paths.oring },
  };
}

export function evaluateAirplane(params: Partial<Params> = {}) {
  const p = { ...AIRPLANE_PARAMS, ...params };
  const disk = diskPart(p);
  const ring = oringPart(p);
  return { A: disk.netArea / disk.cutTime, B: ring.netArea / ring.cutTime };
}

export function evaluateAirplaneTwist(params: Partial<Params> = {}) {
  const p = { ...AIRPLANE_PARAMS, ...params };
  const disk = diskPart(p);
  const ring = oringPart(p);
  const diskEcon = perSheetEconomics(p, disk);
  const ringEcon = perSheetEconomics(p, ring);
  const sprintMin = p.twist_hours_per_day * 60 * p.twist_sprint_days;
  const diskUnits = Math.floor(sprintMin / diskEcon.cycleTime) * disk.perSheet;
  const ringUnits = Math.floor(sprintMin / ringEcon.cycleTime) * ring.perSheet;
  return {
    A: diskUnits,
    B: ringUnits,
    A_meets_bonus: diskUnits > p.twist_target_units,
    B_meets_bonus: ringUnits > p.twist_target_units,
  };
}

export function nearAirplane(guess: number, want: number, tol = 0.01): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}