export type CaseStatus = "not-started" | "in-progress" | "submitted";

export type CaseMeta = {
  id: string;
  title: string;
  tag: string;
  week: number;
  field: string;
  role: string;
  career: string;
  ask: string;
  goal: string;
  concepts: string[];
  interactiveHref: string;
  complexity?: number;
};

export const CASES: CaseMeta[] = [
  {
    id: "driving-age",
    title: "Driving Age",
    tag: "Statistics",
    week: 1,
    field: "State Legislature / Public Policy",
    role: "State Legislator",
    career:
      "Legislative analysts and public-policy researchers weigh crash statistics, insurance markets, and family cost — then defend a binary vote.",
    ask: "Congresswoman Edmunds has to vote on raising Arizona's minimum driving age from 15½ to 18. Real crash-rate data can be read two ways depending on which trend line you draw — and the two options cost Arizona families very different amounts of money.",
    goal: "Net two-year dollar cost to an Arizona family with one 16-to-17-year-old — Option A priced as added chauffeuring cost only, Option B priced as added insurance-premium cost only.",
    concepts: ["Scatter plots", "Line of best fit", "Slope & correlation"],
    interactiveHref: "/case/driving-age",
    complexity: 3,
  },
  {
    id: "air-traffic-controller",
    title: "Air Traffic Controller",
    tag: "Algebra / modeling",
    week: 2,
    field: "Aviation / NOAA",
    role: "Air traffic controller",
    career:
      "Controllers and dispatchers model fuel, wind, and time to decide whether a plane returns, diverts, or continues.",
    ask: "A 737 leaves Maui for Seattle when a Pacific storm line and a closed alternate airport shrink your options. The organ threshold and the published wind and distance numbers decide whether return or divert is the defensible call.",
    goal: "Compare return vs. divert using the notebook D1–D5 work and defend one pick with the published facts.",
    concepts: ["Mean", "Rounding", "Units", "Linear modeling"],
    interactiveHref: "/case/air-traffic-controller",
    complexity: 4,
  },
  {
    id: "a-coachs-dilemma",
    title: "A Coach's Dilemma",
    tag: "Percent · Probability",
    week: 3,
    field: "Professional basketball / analytics",
    role: "Analytics coordinator",
    career:
      "Sports analytics staff turn game logs into memos coaches use before tip-off — expected value, foul budgets, and playoff tactics.",
    ask: "Houston faces the Clippers in a playoff game. Priya Shah must advise coach Kevin McHale: hack DeAndre Jordan at the line all night, or play straight defense.",
    goal: "Compare expected points from hack-a-Jordan vs. playing it straight using Appendix B–D and defend one memo.",
    concepts: ["Percent", "Probability", "Expected value"],
    interactiveHref: "/case/a-coachs-dilemma",
    complexity: 4,
  },
  {
    id: "acton-survey",
    title: "Acton Survey",
    tag: "Sampling · Statistics",
    week: 4,
    field: "Education network / survey design",
    role: "Survey designer",
    career:
      "Analysts design samples and estimate call-time so leaders can run real surveys across uneven campuses.",
    ask: "Jeff wants a mascot chosen from real learner data across 50 Acton campuses. Xander must pick simple random vs stratified sampling before Jeff places every call personally.",
    goal: "Compare total call-time for Simple vs Stratified sampling against Jeff's runway and defend one method with D1–D6 work.",
    concepts: ["Population", "Sample", "Stratified sampling", "Proportions"],
    interactiveHref: "/case/acton-survey",
    complexity: 4,
  },
];

export function getCase(id: string): CaseMeta | undefined {
  return CASES.find((c) => c.id === id);
}
