/** Written coach rules for Airplane Manufacturer (Wave 0–2 scaffold). */

export const AIRPLANE_MANUFACTURER_CASE_STEPS = {
  overview: {
    title: "Story",
    goal: "Set Airplane Manufacturer stakes from the corpus. No route arithmetic yet.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice skills from the case domain — not appendix totals.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Clarify the primary metric. Do not say which option wins.",
  },
  data: {
    title: "Data",
    goal: "Help them read appendix tables and units. Do not give winning totals.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask what deliverable they are on. Do not reveal the winning option.",
  },
  twist: {
    title: "Twist",
    goal: "After guide discussion — constraint not in the base model.",
  },
  submit: {
    title: "Submit",
    goal: "Check pick readiness. Submit stays off until Wave 5 ship.",
  },
} as const;
