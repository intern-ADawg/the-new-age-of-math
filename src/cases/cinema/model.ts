/** Port of cases/cinema/sensitivity_model.py — notebook checks in the student UI. */

export const CINEMA_PARAMS = {
  matinee_price: 7.75,
  standard_price: 11.5,
  large_seats: 150,
  small_seats: 85,
  revengers_cost_per_showing: 220.0,
  revengers_min_daily_showings: 5,
  lizzie_cost_per_showing: 325.0,
  lizzie_min_daily_showings: 4,
  concession_high_band_midpoint: 37.5,
  concession_mid_band_midpoint: 21.0,
  concession_low_band_midpoint: 8.0,
  concession_top_band_share: 0.02,
  concession_high_band_share: 0.05,
  concession_mid_band_share: 0.51,
  concession_low_band_share: 0.27,
  concession_zero_band_share: 0.15,
  concession_top_band_estimate: 50.0,
} as const;

const SLOTS_BY_DAY: Record<string, number[]> = {
  Thu: [15, 35, 45, 70, 55],
  Fri: [20, 55, 80, 95, 75],
  Sat: [45, 65, 90, 97, 85],
  Sun: [45, 65, 90, 97, 85],
};

const PRICE_BY_WINDOW = ["matinee", "matinee", "standard", "standard", "standard"] as const;

type Params = typeof CINEMA_PARAMS;

export function expectedConcessionPerTicket(p: Params = CINEMA_PARAMS): number {
  return (
    p.concession_top_band_share * p.concession_top_band_estimate +
    p.concession_high_band_share * p.concession_high_band_midpoint +
    p.concession_mid_band_share * p.concession_mid_band_midpoint +
    p.concession_low_band_share * p.concession_low_band_midpoint +
    p.concession_zero_band_share * 0
  );
}

function slotRevenue(seats: number, capPct: number, windowIdx: number, p: Params, econ: number) {
  const price = PRICE_BY_WINDOW[windowIdx] === "matinee" ? p.matinee_price : p.standard_price;
  const tickets = seats * (capPct / 100);
  return tickets * (price + econ);
}

function movieWeekendNetProfit(
  seats: number,
  costPerShowing: number,
  minDaily: number,
  p: Params,
  econ: number,
) {
  let total = 0;
  for (const caps of Object.values(SLOTS_BY_DAY)) {
    const revs = caps.map((cap, i) => slotRevenue(seats, cap, i, p, econ));
    let chosen: number[];
    if (minDaily >= 5) {
      chosen = revs;
    } else {
      const dropN = 5 - minDaily;
      const ranked = revs.map((value, i) => ({ value, i })).sort((a, b) => a.value - b.value);
      const dropIdx = new Set(ranked.slice(0, dropN).map((row) => row.i));
      chosen = revs.filter((_, i) => !dropIdx.has(i));
    }
    total += chosen.reduce((sum, n) => sum + n, 0) - costPerShowing * chosen.length;
  }
  return total;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

function movieWeekendBreakdown(
  seats: number,
  costPerShowing: number,
  minDaily: number,
  p: Params,
  econ: number,
) {
  let ticket = 0;
  let concession = 0;
  let shows = 0;
  let net = 0;
  for (const caps of Object.values(SLOTS_BY_DAY)) {
    const revs = caps.map((cap, i) => {
      const price = PRICE_BY_WINDOW[i] === "matinee" ? p.matinee_price : p.standard_price;
      const tickets = seats * (cap / 100);
      return { total: tickets * (price + econ), ticket: tickets * price, concession: tickets * econ };
    });
    let chosen: typeof revs;
    if (minDaily >= 5) {
      chosen = revs;
    } else {
      const dropN = 5 - minDaily;
      const ranked = revs.map((value, i) => ({ value: value.total, i })).sort((a, b) => a.value - b.value);
      const dropIdx = new Set(ranked.slice(0, dropN).map((row) => row.i));
      chosen = revs.filter((_, i) => !dropIdx.has(i));
    }
    ticket += chosen.reduce((sum, n) => sum + n.ticket, 0);
    concession += chosen.reduce((sum, n) => sum + n.concession, 0);
    shows += chosen.length;
    net += chosen.reduce((sum, n) => sum + n.total, 0) - costPerShowing * chosen.length;
  }
  return { ticket, concession, shows, net };
}

export function cinemaWeekendParts(params: Partial<Params> = {}) {
  const p = { ...CINEMA_PARAMS, ...params };
  const econ = expectedConcessionPerTicket(p);
  const revengersLarge = movieWeekendBreakdown(p.large_seats, p.revengers_cost_per_showing, p.revengers_min_daily_showings, p, econ);
  const revengersSmall = movieWeekendBreakdown(p.small_seats, p.revengers_cost_per_showing, p.revengers_min_daily_showings, p, econ);
  const lizzieLarge = movieWeekendBreakdown(p.large_seats, p.lizzie_cost_per_showing, p.lizzie_min_daily_showings, p, econ);
  const lizzieSmall = movieWeekendBreakdown(p.small_seats, p.lizzie_cost_per_showing, p.lizzie_min_daily_showings, p, econ);
  return {
    concessionPerTicket: econ,
    cleanLargeMin: (p.large_seats * 5) / 60,
    cleanSmallMin: (p.small_seats * 5) / 60,
    turnaroundLargeMin: (p.large_seats * 5) / 60 + 15,
    turnaroundSmallMin: (p.small_seats * 5) / 60 + 15,
    revengersWeekendShows: p.revengers_min_daily_showings * 4,
    lizzieWeekendShows: p.lizzie_min_daily_showings * 4,
    ticketsA: lizzieLarge.ticket + revengersSmall.ticket,
    ticketsB: revengersLarge.ticket + lizzieSmall.ticket,
    concessionA: lizzieLarge.concession + revengersSmall.concession,
    concessionB: revengersLarge.concession + lizzieSmall.concession,
  };
}

export function evaluateCinema(params: Partial<Params> = {}) {
  const p = { ...CINEMA_PARAMS, ...params };
  const econ = expectedConcessionPerTicket(p);
  const revengersLarge = movieWeekendNetProfit(
    p.large_seats,
    p.revengers_cost_per_showing,
    p.revengers_min_daily_showings,
    p,
    econ,
  );
  const revengersSmall = movieWeekendNetProfit(
    p.small_seats,
    p.revengers_cost_per_showing,
    p.revengers_min_daily_showings,
    p,
    econ,
  );
  const lizzieLarge = movieWeekendNetProfit(
    p.large_seats,
    p.lizzie_cost_per_showing,
    p.lizzie_min_daily_showings,
    p,
    econ,
  );
  const lizzieSmall = movieWeekendNetProfit(
    p.small_seats,
    p.lizzie_cost_per_showing,
    p.lizzie_min_daily_showings,
    p,
    econ,
  );
  return { A: round2(lizzieLarge + revengersSmall), B: round2(revengersLarge + lizzieSmall) };
}

export function evaluateCinemaTwist(params: Partial<Params> = {}) {
  const p = { ...CINEMA_PARAMS, ...params };
  const base = evaluateCinema(p);
  const fee = 50;
  return {
    A: round2(base.A - fee * p.revengers_min_daily_showings * 4),
    B: round2(base.B - fee * p.lizzie_min_daily_showings * 4),
  };
}

export function nearCinema(guess: number, want: number, tol = 0.05): boolean {
  return Number.isFinite(guess) && Math.abs(guess - want) <= tol;
}
