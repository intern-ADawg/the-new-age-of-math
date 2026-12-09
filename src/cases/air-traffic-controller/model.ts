/**
 * Port of the published Air Traffic Controller notebook model.
 * The student page does not print the remainders.
 */

export const ATC_PARAMS = {
  distOggMi: 1200,
  distSfoMi: 1214,
  tankGal: 6875,
  prefailSpeedMph: 542,
  prefailBurnGalPerHr: 4.88 * 139,
  leakGalPerMi: 3.7,
  takeoffKg: 66500,
  kgPerGal: 3.0391,
  litersPerGal: 3.785,
  kiasAtBracket: 265,
};

export function evaluateAtc(overrides: Partial<typeof ATC_PARAMS> = {}) {
  const p = { ...ATC_PARAMS, ...overrides };
  const prefailBurn = p.prefailBurnGalPerHr * (p.distOggMi / p.prefailSpeedMph);
  const burnA = prefailBurn + p.leakGalPerMi * p.distOggMi;
  const burnB = prefailBurn + p.leakGalPerMi * p.distSfoMi;
  return {
    prefailBurn,
    burnA,
    burnB,
    remA: p.tankGal - burnA,
    remB: p.tankGal - burnB,
    rate: p.leakGalPerMi,
    weight1000Kg: (p.takeoffKg - prefailBurn * p.kgPerGal) / 1000,
    litersA: (p.tankGal - burnA) * p.litersPerGal,
    litersB: (p.tankGal - burnB) * p.litersPerGal,
    kias: p.kiasAtBracket,
  };
}

export function nearAtc(got: number, expected: number, tolerance: number): boolean {
  return Number.isFinite(got) && Math.abs(got - expected) <= tolerance;
}
