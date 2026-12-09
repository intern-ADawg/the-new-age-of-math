/** Written coach rules for Driving Age. The chapter rubric grades these words, not a live reply. */

export const COACH_STEPS = {
  overview: {
    title: "Story",
    goal: "The student is watching Congresswoman Edmunds on the House floor. No arithmetic yet.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice scatter, slope, and fit on the warm-up items. Do not use the case's real rates as the answer.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Help them name what AYE changes and what NAY keeps. Do not say which option costs less.",
  },
  data: {
    title: "Data",
    goal: "Help them read units in Appendix B and Appendix C. Do not give a slope, intercept, or either two-year total.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask for the method on the current notebook step. Do not reveal slope, intercept, predictions, or Option A/B totals.",
  },
  twist: {
    title: "Twist",
    goal: "Help them notice per 100,000 people versus per mile. Do not tell them how to vote.",
  },
  submit: {
    title: "Submit",
    goal: "Help them see whether a vote and notebook work are ready. Do not fill in missing answers.",
  },
} as const;
