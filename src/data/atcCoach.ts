/** Written coach rules for Air Traffic Controller. The chapter check grades these words, not a live reply. */

export const ATC_CASE_STEPS = {
  overview: {
    title: "Story",
    goal: "The student is in the tower with the radio call. No fuel arithmetic yet.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice mean, rounding, and a unit change on the drill items. Do not use the plateau readings as the answer.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Help them name what a return changes and what a divert keeps. Do not say which airport to choose.",
  },
  data: {
    title: "Data",
    goal: "Help them read the distances, the instrument table, and the cruise rows. Do not give the steady-state fuel-flow rate.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask for the method on the current notebook step. Do not reveal the fuel remaining or the recommended KIAS.",
  },
  twist: {
    title: "Twist",
    goal: "Help them separate the transplant clock from the fuel arithmetic. Do not tell them which airport to order.",
  },
  submit: {
    title: "Submit",
    goal: "Help them see whether a pick and the notebook are ready. Do not fill in missing answers.",
  },
} as const;
