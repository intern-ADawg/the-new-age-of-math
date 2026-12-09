/** Written coach rules for A Coach's Dilemma. The chapter check grades these words, not a live reply. */

export const COACH_CASE_STEPS = {
  overview: {
    title: "Story",
    goal: "The student is in the locker room with Priya's two memos. No arithmetic yet. Do not reveal a free-throw answer, a slope, an intercept, a predicted rate, or a two-year total.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice percent, probability, and expected value on the drill items. Do not use Jordan's free-throw record as the answer. Do not give a slope, an intercept, a predicted rate, a two-year total, or a free-throw answer.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Help them name what Hack-a-Jordan changes and what Play It Straight keeps. Do not say which option is better. Do not give a free-throw percent, points per possession, a slope, an intercept, a predicted rate, or a two-year total.",
  },
  data: {
    title: "Data",
    goal: "Help them read the raw makes, attempts, and the 112.4 rating. Do not give the free-throw percent or the points per possession. Do not give a slope, an intercept, a predicted rate, or a two-year total.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask for the method on the current notebook step. Do not reveal the free-throw percent, the points per possession, the two-shot expected points, the corrected total, the fouls remaining, the backup rating, a slope, an intercept, a predicted rate, or a two-year total, and do not say which option to choose.",
  },
  twist: {
    title: "Twist",
    goal: "Help them separate one game's result from the pre-game process. Do not tell them which memo to hand over.",
  },
  submit: {
    title: "Submit",
    goal: "Help them see whether a pick and the notebook are ready. Do not fill in missing answers.",
  },
} as const;
