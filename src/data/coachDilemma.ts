/**
 * What McHale is deciding and what Priya is designing — shown on the Dilemma tab.
 * Grounded in CoachWork.tsx cards and the published locker-room story.
 */

/** McHale chooses the memo; Priya supplies the math that must survive the room. */
export const COACH_ROLE_CONTEXT =
  "Coach Kevin McHale will ask which folder to hand the assistants. Priya Shah already wrote both memos on the flight. McHale's decision is the strategy; Priya's job is the expected-value proof inside each folder.";

/** The planning scene is pre–Game 4; the twist is historical outcome, not a hint for tonight's pick. */
export const COACH_TIMELINE_CONTEXT =
  "The story is two hours before tip-off, with both strategies still on the table. Game 4 history arrives later on the Twist tab — it tests process versus outcome, not which card to click now.";

/** What the appendix tables supply versus what notebook work derives. */
export const COACH_APPENDIX_BOUNDARY =
  "Appendices B–D list makes, attempts, ratings, foul rules, and stated costs. They do not print the free-throw percent, points per possession, corrected foul totals, or backup rating — those are notebook work.";

export const COACH_DECISION_QUESTION =
  "Should Houston run Hack-a-Jordan — foul DeAndre Jordan away from the ball all game and send him to the line for two free throws — or play every Clippers possession straight up? McHale needs a defensible memo before tip-off with the series at 2–1.";

export const COACH_DESIGN_QUESTION =
  "You are Priya Shah. McHale already framed the fork. Your job is to complete the arithmetic so either memo can survive skeptical questions: splits, gut check, Appendix D adjustments, and the foul-out budget.";

export const COACH_NOT_DECIDING =
  "You are not deciding whether hack-a-Jordan is fair, what Jordan will shoot tonight, or which memo is objectively better. The two cards name what each strategy changes; neither card says which folder wins. Your submit pick records your position — the case does not grade it.";

export const COACH_STAKES_MATH =
  "Emotionally it is a playoff chess move. Statistically it is expected value under constraint: two free throws versus a full possession, plus rebound risk, transition points, and how many fouls remain before the primary center must leave. A memo McHale can defend must show that trade — not only which side feels bolder before the knock on the door.";

export const COACH_OPTION_A_INSIGHT =
  "Best when you deliberately trade clean defense for two-shot expected value at Jordan's published rate, then add Appendix D's rebound and transition costs and accept the foul-out budget risk.";

export const COACH_OPTION_B_INSIGHT =
  "Best when you defend every possession without intentional fouls and compare the Clippers' published offensive rating to two free throws — keeping Houston's rim protection on ordinary assignments.";

export const COACH_WHY_MATH_MATTERS = [
  "If the insight McHale needs is “are two free throws cheaper than letting this offense run a possession,” the gut check and corrected comparison belong in the notebook before anyone hands a folder.",
  "If the insight is “can we keep hacking without losing our starting center in the fourth quarter,” the foul budget and backup rating must be explicit — the twist shows that constraint biting fast in real minutes.",
  "Either way the memo must separate published facts in the appendices from the student's arithmetic; neither option card prints which side wins.",
] as const;