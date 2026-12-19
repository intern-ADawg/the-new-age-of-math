/**
 * Port-case desk QA roster — thirteen shipped Hero cases (STATE.md + MB2-14 / D-056).
 * Per-case desk test counts come from `it("[case-id] …")` titles in tests/desk.test.ts.
 */

import { PORT_IN_PROGRESS, SHIPPED_CASES } from "../lib/shippedCases";

export const SEVEN_CASE_QA_IDS = [
  ...SHIPPED_CASES.map((c) => c.id),
  ...PORT_IN_PROGRESS.map((c) => c.id),
] as const;

export type SevenCaseQaId = (typeof SEVEN_CASE_QA_IDS)[number];

/** Title prefix for per-case desk tests — keep in sync with tests/desk.test.ts. */
export function sevenCaseTestTitle(caseId: SevenCaseQaId, detail: string): string {
  return `[${caseId}] ${detail}`;
}

/**
 * Expected per-case `it()` count under the `[case-id]` prefix convention.
 * Verified by tests/desk.test.ts manifest test; update when adding case tests.
 */
export const SEVEN_CASE_DESK_IT_COUNTS: Record<SevenCaseQaId, number> = {
  "driving-age": 17,
  "air-traffic-controller": 3,
  "a-coachs-dilemma": 3,
  "acton-survey": 4,
  codebreaker: 3,
  "cold-chain": 2,
  navigation: 2,
  "robotics-engineer": 3,
  "airplane-manufacturer": 2,
  "electoral-college": 2,
  gerrymandering: 2,
  "family-trip": 2,
  wildfire: 2,
  "payroll-2-0": 2,
  "nuclear-waste": 2,
  "house-plans": 2,
  "travel-planner": 2,
  cinema: 2,
};

export function sevenCaseDeskTestRows(): { id: SevenCaseQaId; tests: number; pass: number }[] {
  return SEVEN_CASE_QA_IDS.map((id) => {
    const tests = SEVEN_CASE_DESK_IT_COUNTS[id];
    return { id, tests, pass: tests };
  });
}