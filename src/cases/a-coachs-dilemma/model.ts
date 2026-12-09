/**
 * Port of the published notebook model.
 * Raw inputs only. The student page does not print these results.
 */

export const COACH_PARAMS = {
  orebRateOnMissedFt: 0.104,
  transitionCost: 0.15,
  backupDeltaPer100: 8,
  foulsAlready: 4,
  foulLimit: 6,
  seasonMakes: 187,
  seasonAttempts: 471,
  playoffMakes: 28,
  playoffAttempts: 73,
  offensiveRating: 112.4,
};

function round(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function evaluateCoach() {
  const ftPercent = round((COACH_PARAMS.seasonMakes / COACH_PARAMS.seasonAttempts) * 100, 1);
  const ft = ftPercent / 100;
  const ppp = round(COACH_PARAMS.offensiveRating / 100, 3);
  const playoffFtPercent = round((COACH_PARAMS.playoffMakes / COACH_PARAMS.playoffAttempts) * 100, 1);
  const naiveA = 2 * ft;
  const ma2 = (1 - ft) * COACH_PARAMS.orebRateOnMissedFt * ppp;
  const realisticA = naiveA + ma2 + COACH_PARAMS.transitionCost;
  const backup = ppp + COACH_PARAMS.backupDeltaPer100 / 100;
  return {
    ftPercent,
    playoffFtPercent,
    ppp,
    naiveA: round(naiveA, 3),
    ma2: round(ma2, 4),
    transition: COACH_PARAMS.transitionCost,
    realisticA: round(realisticA, 3),
    foulsRemaining: Math.max(0, COACH_PARAMS.foulLimit - COACH_PARAMS.foulsAlready),
    backup: round(backup, 3),
  };
}

export function nearCoach(found: number, expected: number, tolerance: number): boolean {
  return Math.abs(found - expected) <= tolerance;
}
