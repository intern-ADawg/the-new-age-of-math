/** Port of cases/codebreaker/sensitivity_model.py — notebook checks in the student UI. */

export const CODEBREAKER_LETTER_VALUES: Record<string, number> = {
  A: 20,
  B: 17,
  C: 4,
  D: 8,
  E: 10,
  F: 22,
  G: 11,
  H: 16,
  I: 14,
  J: 1,
  K: 9,
  L: 3,
  M: 12,
  N: 23,
  O: 15,
  P: 5,
  Q: 25,
  R: 7,
  S: 13,
  T: 2,
  U: 21,
  V: 18,
  W: 26,
  X: 24,
  Y: 6,
  Z: 19,
};

export const CODEBREAKER_MESSAGES = ["Your brothers are alive", "Your wife is a double agent"] as const;

export const CODEBREAKER_PARAMS = {
  multiplier: 2,
  multiplier_search_max: 9,
  char_error_rate: 0.0015,
} as const;

export const CODEBREAKER_FLEX = ["multiplier", "multiplier_search_max", "char_error_rate"] as const;

function factorial(n: number): number {
  let out = 1;
  for (let k = 2; k <= n; k++) out *= k;
  return out;
}

export function encodeALength(message: string, multiplier: number): number {
  const letters = [...message.toUpperCase()].filter((c) => c !== " ");
  let total = 0;
  letters.forEach((ch, i) => {
    const val = CODEBREAKER_LETTER_VALUES[ch];
    if (val === undefined) return;
    total += String(Math.round(val * multiplier)).length;
    if (i !== letters.length - 1) total += 1;
  });
  return total;
}

export function encodeBLength(message: string): number {
  return message.length;
}

export function keyspaceA(params: typeof CODEBREAKER_PARAMS = CODEBREAKER_PARAMS): number {
  return factorial(26) * params.multiplier_search_max;
}

export function keyspaceB(message: string): number {
  return message.length - 1;
}

export function evaluateCodebreaker(params: Partial<typeof CODEBREAKER_PARAMS> = {}) {
  const p = { ...CODEBREAKER_PARAMS, ...params };
  const totalA = CODEBREAKER_MESSAGES.reduce((s, m) => s + encodeALength(m, p.multiplier), 0);
  const totalB = CODEBREAKER_MESSAGES.reduce((s, m) => s + encodeBLength(m), 0);
  const pOk = 1 - p.char_error_rate;
  return {
    totalCharsA: totalA,
    totalCharsB: totalB,
    probZeroA: pOk ** totalA,
    probZeroB: pOk ** totalB,
    charErrorRate: p.char_error_rate,
  };
}

export function evaluateCodebreakerTwist(params: Partial<typeof CODEBREAKER_PARAMS> = {}) {
  const p = { ...CODEBREAKER_PARAMS, ...params };
  const kA = keyspaceA(p);
  const kB = Math.min(...CODEBREAKER_MESSAGES.map((m) => keyspaceB(m)));
  return {
    securityBitsA: Math.log2(kA),
    securityBitsB: Math.log2(kB),
  };
}

export function transcriptionMarginPctBOverA(base = evaluateCodebreaker()): number {
  return ((base.probZeroB - base.probZeroA) / base.probZeroA) * 100;
}

export function perMessageCharCounts(multiplier = CODEBREAKER_PARAMS.multiplier) {
  return CODEBREAKER_MESSAGES.map((message) => ({
    message,
    charsA: encodeALength(message, multiplier),
    charsB: encodeBLength(message),
  }));
}

function round(value: number, digits: number) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function nearCodebreaker(found: number, expected: number, tolerance: number) {
  return Math.abs(found - expected) <= tolerance;
}

/** D1 — raw keyspace (multiplier search included for A). */
export function expectedD1() {
  const kA = keyspaceA();
  const kB = Math.min(...CODEBREAKER_MESSAGES.map((m) => keyspaceB(m)));
  return { kA, kB };
}

/** D4 — handwritten character totals for both messages combined. */
export function expectedD4(multiplier = CODEBREAKER_PARAMS.multiplier) {
  const rows = perMessageCharCounts(multiplier);
  const totalA = rows.reduce((s, r) => s + r.charsA, 0);
  const totalB = rows.reduce((s, r) => s + r.charsB, 0);
  return { rows, totalA, totalB };
}

/** D7 — zero-error transcription probability (Convention 4). */
export function expectedD7() {
  const ev = evaluateCodebreaker();
  return {
    probZeroA: round(ev.probZeroA, 4),
    probZeroB: round(ev.probZeroB, 4),
    marginPct: round(transcriptionMarginPctBOverA(ev), 1),
  };
}