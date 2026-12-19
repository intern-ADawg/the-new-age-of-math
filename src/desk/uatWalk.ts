import type { UatWalk } from "./intakeChecklist";

/** Filled only after a browser walk. An empty list means the walk is not done. */
export const UAT_WALKS: UatWalk[] = [
  {
    caseId: "driving-age",
    played: true,
    note: "Proof deck returned before the shared UAT log existed. Re-walk on /desk/driving-age anytime; intake treats this filed note as the walk for sign-off gate only.",
  },
  {
    caseId: "a-coachs-dilemma",
    played: true,
    note: "Browser 9 Dec 2026: Story beat 0 played (locker-room photo, drift motion, voice at ~1.3s). Previous, Next, and 1.25× exercised. Twist opened on coach-twist frames (playoffs photo, Game 4 lines). No notebook answer on frames.",
  },
  {
    caseId: "air-traffic-controller",
    played: true,
    note: "Browser 27 Nov 2026: Story beat 0 played (airport photos on frame, pulse motion, voice ~1.37s). Twist on atc-twist. Photo-film UAT bar per case-story-film skill.",
  },
  {
    caseId: "acton-survey",
    played: true,
    note: "Browser 9 Dec 2026: Story film bar PASS (8 overview + 2 twist mp3s, drift motion, 1.25×). Dilemma: stake 142/1420, hero = sampling method, not picking mascot winner; 2 cards. Warm-up 4 drills. Data: 50-campus roster, 5-bar chart. Notebook 3 check steps. No totals on story frames.",
  },
  {
    caseId: "codebreaker",
    played: true,
    note: "Browser 10 Dec 2026 on /desk/library/codebreaker: Story beat 0 played (park-bench photo, drift motion, voice running). Next and 1.25× exercised on overview. Twist revealed; codebreaker-twist frames (frequency bars + Berlin still) with Play the twist. No D7/cipher winner on frames. Wave 5 (cycle 27): Submit tab on /case/codebreaker posts dilemma pick + notebook work to /api/submit with syncProgress (dev Neon UAT; assign still blocked until shippedCases).",
  },
  {
    caseId: "cold-chain",
    played: true,
    note: "Browser 10 Dec 2026 desk preview /case/cold-chain: Story beat 0 played (cold-store photo, drift, voice). Next/1.25× on overview. Twist opened on cold-chain-twist (bridge detour + sixty-second frame). No in-spec dose winner on frames. Wave 5 (cycle 27): Submit tab wired like shipped cases; ops-shipped row still gap until principal + shippedCases.",
  },
  {
    caseId: "navigation",
    played: true,
    note: "Browser 11 Dec 2026 /case/navigation: Story beat 0 played (taxi-curb-hail photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist navigation-twist: route-nine-closed then stopwatch (twist-0/twist-1). Data map reference is the stop-sign still, not an Enigma frame. Warm-up and empty notebook present. No Hot/Clean winner on frames.",
  },
  {
    caseId: "robotics-engineer",
    played: true,
    note: "Browser 11 Dec 2026 /case/robotics-engineer: Story beat 0 played (alarm-clock photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Later beats: CHIMP, train derailment, Momaro as Ultron stand-in, containers. Twist robotics-engineer-twist debris-field (twist-0). Warm-up and empty notebook present. No route winner on frames.",
  },
  {
    caseId: "airplane-manufacturer",
    played: true,
    note: "Browser 11 Dec 2026 /case/airplane-manufacturer: Story beat 0 played (laser-cutter photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist airplane-manufacturer-twist: factory-fire then CNC mill (twist-0/twist-1). Warm-up and empty notebook present. No D8 winner on frames.",
  },
  {
    caseId: "electoral-college",
    played: true,
    note: "Browser 11 Dec 2026 /case/electoral-college: Story beat 0 played (conference-room photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Beat 1 is the 2021 electoral-count map, captioned as not this case's totals. Twist electoral-college-twist: Indiana capitol then analog stopwatch (twist-0/twist-1). Warm-up and empty notebook present. No EV strategy winner on frames.",
  },
  {
    caseId: "gerrymandering",
    played: true,
    note: "Browser 11 Dec 2026 /case/gerrymandering: Story beat 0 played (Idaho House photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist gerrymandering-twist: district-lines schematic, packing diagram, Idaho locator (twist-0/1/2). Warm-up and empty notebook present. No plan pick on frames.",
  },
  {
    caseId: "family-trip",
    played: true,
    note: "Browser 11 Dec 2026 /case/family-trip: Story beat 0 played (Boise photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Beat 1 is a kitchen laptop. Twist family-trip-twist: gas pump then IRS building (twist-0/twist-1). Warm-up and empty notebook present. No fly/drive winner on frames.",
  },
  {
    caseId: "wildfire",
    played: true,
    note: "Browser 11 Dec 2026 /case/wildfire: Story beat 0 played (NIFC briefing photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Beat 1 is a Guard helicopter. Twist wildfire-twist: San Fernando vista then smoke column (twist-0/twist-1). Warm-up and empty notebook present. No deployment winner on frames. Cycle B (19 Dec 2026): Notebook workflow bar + autosave; dilemma pick A; Submit CaseSubmitPanel with T2 copy; receipt #1 and 'With your guide' waiting (no T1 leak).",
  },
  {
    caseId: "payroll-2-0",
    played: true,
    note: "Browser 17 Dec 2026 /desk/library/payroll-2-0 and /case/payroll-2-0: Story beat 0 played (Nashville skyline, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist payroll-2-0-twist: exhibition booth (twist-0). Warm-up, data tables with term hover and sources, notebook intermediate steps with no winner. Intake 10/10 Pass; Yes / Not yet / Sign off enabled (principal did not save yes). Cycle B (19 Dec 2026): Notebook workflow bar on balance scaffold; shared Submit panel (submit not re-walked).",
  },
  {
    caseId: "nuclear-waste",
    played: true,
    note: "Browser 17 Dec 2026 /desk/library/nuclear-waste and /case/nuclear-waste: Story beat 0 played (senate hearing photo, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist nuclear-waste-twist: freight rail (twist-0). Warm-up, data tables, notebook intermediate steps. No bid winner on frames. Intake 10/10 Pass; sign-off controls enabled.",
  },
  {
    caseId: "house-plans",
    played: true,
    note: "Browser 17 Dec 2026 /desk/library/house-plans and /case/house-plans: Story beat 0 played (campsite caravans, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist house-plans-twist: lumber stack (twist-0). Warm-up, data tables, notebook intermediate steps. Spending ceiling is not printed. Intake 10/10 Pass; sign-off controls enabled.",
  },
  {
    caseId: "travel-planner",
    played: true,
    note: "Browser 17 Dec 2026 /desk/library/travel-planner and /case/travel-planner: Story beat 0 played (home kitchen, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist travel-planner-twist: birthday cake (twist-0). Warm-up, data tables with term hover, notebook intermediate steps. No itinerary winner on frames. Intake 10/10 Pass; sign-off controls enabled.",
  },
  {
    caseId: "cinema",
    played: true,
    note: "Browser 17 Dec 2026 /desk/library/cinema and /case/cinema: Story beat 0 played (popcorn buckets, drift, overview-0 voice). Previous, Next, and 1.25× exercised. Twist cinema-twist: Thunderbird inbox (twist-0). Warm-up, data tables, notebook intermediate steps, Submit to guide. No house winner on frames. Intake 10/10 Pass; sign-off controls enabled.",
  },
];

export function uatWalk(caseId: string): UatWalk | null {
  return UAT_WALKS.find((walk) => walk.caseId === caseId) ?? null;
}
