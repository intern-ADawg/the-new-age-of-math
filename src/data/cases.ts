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
  {
    id: "codebreaker",
    title: "Codebreaker",
    tag: "Number theory · Probability",
    week: 5,
    field: "Intelligence / espionage",
    role: "Field agent",
    career:
      "Cryptographers and analysts compare real keyspaces, transcription error, and operational risk — not movie cipher theater.",
    ask: "Klaus must encrypt Berlin dead-drop traffic by hand. Charmichael compares two ciphers; London's standard is zero-error transcription under field conditions, not keyspace alone.",
    goal: "Complete D1–D8 and defend which single metric answers London's written standard in D8.",
    concepts: ["Factorials", "Scientific notation", "Independent probability"],
    interactiveHref: "/case/codebreaker",
    complexity: 4,
  },
  {
    id: "cold-chain",
    title: "Cold Chain",
    tag: "Measurement · Surface area",
    week: 6,
    field: "Global health / vaccination",
    role: "District immunization officer",
    career:
      "Cold-chain planners balance container physics, equity across sites, and spoilage when generators and roads fail.",
    ask: "Adaeze has twenty-two minutes and a fixed budget to reach six measles facilities through rain — motorcycle routes included or not.",
    goal: "Compare Order A vs Order B on dose capacity, schedules, and spoiled doses under WHO cold-life rules.",
    concepts: ["Surface area to volume", "Unit conversion", "Schedule modeling"],
    interactiveHref: "/case/cold-chain",
    complexity: 4,
  },
  {
    id: "navigation",
    title: "Navigation",
    tag: "Rates · Measurement",
    week: 7,
    field: "Urban transport / healthcare access",
    role: "Taxi driver",
    career:
      "Drivers model segment times and enforced speed rules when minutes matter and one camera strike ends a license.",
    ask: "Rachel is in labor; Filberto must choose a camera-proof clean run or a faster hot run through Modus City.",
    goal: "Build segment tables for both runs and defend whether seconds saved justify proportional license risk.",
    concepts: ["mph and seconds", "Segment totals", "Risk per minute saved"],
    interactiveHref: "/case/navigation",
    complexity: 4,
  },
  {
    id: "robotics-engineer",
    title: "Robotics Engineer",
    tag: "Pre-Calculus · Trigonometry",
    week: 8,
    field: "Robotics / disaster recovery",
    role: "Robotics engineer",
    career:
      "Field engineers model travel time and fuel when autonomous recovery paths change mid-mission on hazardous sites.",
    ask: "Ultron 2.0 must reach two recovery sites on Mars. The studio must choose visit order before fuel and path models are finalized — and a debris field can block the direct leg.",
    goal: "Compare recovery orders A→B vs B→A on total travel minutes and defend one pick with notebook sensitivity work.",
    concepts: ["Travel time", "Trigonometry", "Sensitivity modeling"],
    interactiveHref: "/case/robotics-engineer",
    complexity: 4,
  },
  {
    id: "airplane-manufacturer",
    title: "Airplane Manufacturer",
    tag: "Geometry · Unit rates",
    week: 9,
    field: "Manufacturing / aerospace",
    role: "Contract shop lead",
    career:
      "Shop leads quote laser cutting minutes per finished square meter when pitching part families to aircraft OEMs.",
    ask: "A contract shop must pitch one part family to an airplane manufacturer. Laser cutting minutes per square meter of finished part is the efficiency metric.",
    goal: "Compare disk vs O-ring pitches on cutting efficiency per finished square meter and defend one lead pitch.",
    concepts: ["Area", "Cutting rates", "Manufacturing efficiency"],
    interactiveHref: "/case/airplane-manufacturer",
    complexity: 4,
  },
  {
    id: "electoral-college",
    title: "Electoral College",
    tag: "Proportions · Optimization",
    week: 10,
    field: "Electoral politics / campaigns",
    role: "Campaign strategist",
    career:
      "Strategists allocate scarce travel budget across swing states to maximize projected electoral votes before Election Day.",
    ask: "A campaign has a fixed remaining travel budget before Election Day. Advisors must recommend how to allocate stops across swing states.",
    goal: "Compare big-prize vs narrow-margin strategies on projected electoral votes within budget and defend one plan.",
    concepts: ["Electoral votes", "Budget constraints", "Projections"],
    interactiveHref: "/case/electoral-college",
    complexity: 4,
  },
  {
    id: "gerrymandering",
    title: "Gerrymandering",
    tag: "Proportions · Fairness metrics",
    week: 11,
    field: "Redistricting / civic analytics",
    role: "Redistricting analyst",
    career:
      "Analysts compare district maps using wasted-vote efficiency gaps when legislatures redraw growing states.",
    ask: "Analysts must recommend one of two three-district maps for a growing state. Fairness is judged by wasted-votes efficiency gap on 2020 congressional results.",
    goal: "Compare Whole Valley vs Balanced Split maps on absolute efficiency gap and defend one recommendation.",
    concepts: ["Efficiency gap", "Wasted votes", "District population"],
    interactiveHref: "/case/gerrymandering",
    complexity: 4,
  },
  {
    id: "family-trip",
    title: "Family Trip",
    tag: "Unit rates · Cost comparison",
    week: 12,
    field: "Household finance / travel",
    role: "Trip planner",
    career:
      "Families weigh advertised airfares against IRS mileage when holiday travel crosses state lines on a fixed budget.",
    ask: "A family compares flying Allegiant from Boise to Phoenix-Mesa Gateway versus driving the Odyssey to Gilbert for Thanksgiving.",
    goal: "Compare fly vs drive on fully-loaded transportation cost and defend one Thanksgiving plan.",
    concepts: ["Mileage rate", "Fare + fees", "Fully-loaded cost"],
    interactiveHref: "/case/family-trip",
    complexity: 3,
  },
  {
    id: "wildfire",
    title: "Wildfire",
    tag: "Rates · Distance-time",
    week: 13,
    field: "Wildfire response / incident command",
    role: "Incident commander",
    career:
      "Commanders model flank spread rates and distances when deploying rapid response forces ahead of advancing fires.",
    ask: "Incident command must recommend where to deploy a National Guard rapid response force as the Soledad Canyon Fire spreads toward towns.",
    goal: "Compare San Fernando vs Santa Clarita deployment on hours of lead time before flames reach town outskirts.",
    concepts: ["Spread rate", "Lead time", "Distance-rate modeling"],
    interactiveHref: "/case/wildfire",
    complexity: 4,
  },
];

export function getCase(id: string): CaseMeta | undefined {
  return CASES.find((c) => c.id === id);
}
