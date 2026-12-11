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
    note: "Browser 11 Dec 2026 /case/navigation: Story beat 0 curb hail (Wikimedia), beat 1 hospital awning, beats 2–5 driver/Sunday/25 mph; generated rear seat beat 3. Twist navigation-twist: Stavanger detour signs + stopwatch sixty-second band. Credits on frames; Previous/Next/1.25×. No Hot/Clean winner on frames. Wave 5 (cycle 27): Submit tab → /api/submit + syncProgress (dev UAT); P7 + shippedCases still open.",
  },
];

export function uatWalk(caseId: string): UatWalk | null {
  return UAT_WALKS.find((walk) => walk.caseId === caseId) ?? null;
}
