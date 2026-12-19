/** Cases whose student page in this app uses the Driving Age steps. */

const BUILT = new Set([
  "driving-age",
  "a-coachs-dilemma",
  "air-traffic-controller",
  "acton-survey",
  "codebreaker",
  "cold-chain",
  "navigation",
  "robotics-engineer",
  "airplane-manufacturer",
  "electoral-college",
  "gerrymandering",
  "family-trip",
  "wildfire",
  "payroll-2-0",
  "nuclear-waste",
  "house-plans",
  "travel-planner",
  "cinema",
]);

export function hasDrivingAgeFormat(caseId: string): boolean {
  return BUILT.has(caseId);
}
