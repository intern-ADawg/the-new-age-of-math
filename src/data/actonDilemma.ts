/**
 * What Jeff is deciding and what Xander is designing — shown on the Dilemma tab.
 * Nickname ≠ mascot in the published case (see library Background).
 */

/** Today each campus already has its own learner nickname (Eagles, Heroes, Explorers, …). */
export const ACTON_NICKNAME_CONTEXT =
  "Those nicknames are local — Boise says Heroes, Austin says Eagles, and so on. Jeff is not asking you to rename a campus.";

/** The network-level question Jeff wants data for before he and Laura step back. */
export const ACTON_MASCOT_CONTEXT =
  "A common mascot would be one shared symbol or identity for the whole Acton network (merch, ceremonies, ‘who we are’ together) — on top of whatever each campus already calls its learners. It has been argued informally for years; Jeff refuses to decide from a hunch.";

/** What the survey actually asks each reached learner (Jeff’s words, not Xander’s method). */
export const ACTON_SURVEY_QUESTIONS =
  "(1) Should the network adopt one common mascot? (2) If yes, which mascot? You are not picking the winner in this case — you are designing how 142 learners get chosen so Jeff can defend whatever the network concludes.";

/** Why the case still feels ‘big’ even though the vote sounds small (facilitator note). */
export const ACTON_STAKES_MATH =
  "Emotionally it is a mascot vote. Statistically it is a representation problem: Jeff says every age of learner should have a voice, but he will only call 142 people. If whole campuses never appear in the sample, the network-wide answer is hard to defend — especially for twelve-learner sites. Xander’s job is that defensibility plus Jeff’s solo call-time budget.";

export const ACTON_DECISION_QUESTION =
  "Should every Acton campus share one common learner mascot — and if yes, which mascot wins? Jeff will not call all 1,420 learners; he needs a sample of 142 phone interviews that can defend that network-wide answer.";

export const ACTON_DESIGN_QUESTION =
  "You are Xander. Jeff already fixed the sample size (10%) and how calls work. Your job is the sampling method: how those 142 learners get chosen from the roster.";

export const ACTON_WHY_METHOD_MATTERS = [
  "If the insight Jeff needs is “what does the whole network think, treating every learner as equally likely to be picked,” a simple random sample matches that story — but small campuses can be shut out by chance.",
  "If the insight is “every campus size band should be heard in proportion to its share of learners,” stratified sampling matches that story — but Jeff pays for guide coordination on every campus you guarantee.",
  "Either way you must show the method fits Jeff’s solo call-time budget (Appendix D) before he dials.",
] as const;

export const ACTON_OPTION_A_INSIGHT =
  "Best when the priority is a clean, easy-to-run draw and you accept shutout risk for tiny campuses.";

export const ACTON_OPTION_B_INSIGHT =
  "Best when the priority is proportional representation across campus sizes so no site is invisible in the data.";