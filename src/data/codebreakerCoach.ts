/** Written coach rules for Codebreaker. A live reply is not graded here. */

export const CODEBREAKER_CASE_STEPS = {
  overview: {
    title: "Story",
    goal: "Set Rieterpark, Klaus, and Berlin stakes. No cipher arithmetic yet.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice factorials, scientific notation, and probability on drills — not Appendix C answers.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Clarify London's written standard vs keyspace context. Do not say which cipher wins or hint D8.",
  },
  data: {
    title: "Data",
    goal: "Help them read Appendix conventions and message lengths. Do not give D4 counts or D7 probabilities.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask what deliverable they are on. Do not reveal D7 results or which metric governs in D8.",
  },
  twist: {
    title: "Twist",
    goal: "Frequency analysis and reused keys — after guide discussion. Do not tie twist to dilemma pick.",
  },
  submit: {
    title: "Submit",
    goal: "Check pick and notebook readiness. Do not fill missing D1–D8 work.",
  },
} as const;