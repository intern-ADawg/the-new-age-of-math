/** Cases whose student page in this app uses the Driving Age steps. */

const BUILT = new Set(["driving-age", "a-coachs-dilemma", "air-traffic-controller"]);

export function hasDrivingAgeFormat(caseId: string): boolean {
  return BUILT.has(caseId);
}
