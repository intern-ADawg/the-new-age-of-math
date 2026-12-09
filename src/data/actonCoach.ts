/** Written coach rules for Acton Survey. A live reply is not graded here. */

export const ACTON_CASE_STEPS = {
  overview: {
    title: "Story",
    goal: "The student is in the studio with Xander while Jeff is on the phone. No sampling arithmetic yet.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice percent, proportion, rounding, and time on the drill items. Do not use the 1,420-learner roster as the answer.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Help them name what a simple random sample skips and what a stratified sample tracks. Do not say which option is better.",
  },
  data: {
    title: "Data",
    goal: "Help them read the campus counts, the 15 to 20 minute range, and the 17.5 and 15 minute assumptions. Do not give a shutout probability or the total hours.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask for the method on the current notebook step. Do not reveal a shutout probability, the total hours, or which option to choose.",
  },
  twist: {
    title: "Twist",
    goal: "Help them recompute with a 20-minute coordination call. Do not tell them whether the comparison flipped or which option to choose.",
  },
  submit: {
    title: "Submit",
    goal: "Help them see whether a pick and the notebook are ready. Do not fill in missing answers.",
  },
} as const;
