export type WarmupItem = {
  id: string;
  skill: string;
  prompt: string;
  choices: string[];
  /** Index of correct choice — graded in code, never by the model (R12). */
  answer: number;
  explain: string;
};

export const WARMUPS: Record<string, WarmupItem[]> = {
  "driving-age": [
    {
      id: "da-1",
      skill: "Scatter plots",
      prompt:
        "On a scatter plot of age (x) vs. crash rate (y), what does each point represent?",
      choices: [
        "A single age group and its crash rate",
        "The average of all crash rates",
        "The slope of the trend line",
        "A prediction for age 18",
      ],
      answer: 0,
      explain: "Each point is one observed pair — an age and that age's crash rate.",
    },
    {
      id: "da-2",
      skill: "Line of best fit",
      prompt: "A line of best fit is drawn through crash-rate points. What is it mainly for?",
      choices: [
        "To force every point onto the line",
        "To summarize the overall trend so you can compare or predict",
        "To prove one option is always cheaper",
        "To replace the raw data table",
      ],
      answer: 1,
      explain: "It summarizes the trend — useful for comparing ages or making a careful prediction.",
    },
    {
      id: "da-3",
      skill: "Slope",
      prompt:
        "If crash rate falls as age rises, the slope of the line of best fit is…",
      choices: [
        "Positive (uphill left → right)",
        "Negative (downhill left → right)",
        "Always zero",
        "Undefined",
      ],
      answer: 1,
      explain: "As x goes up and y goes down, slope is negative.",
    },
    {
      id: "da-4",
      skill: "Correlation vs. causation",
      prompt:
        "A strong downward trend in crash rate with age means…",
      choices: [
        "Raising the driving age must cause fewer crashes",
        "Age and crash rate move together in the data — causation still needs argument",
        "The data is wrong",
        "Insurance prices are irrelevant",
      ],
      answer: 1,
      explain: "Trend is association. A policy argument still has to defend cause and cost.",
    },
    {
      id: "da-5",
      skill: "Reading a prediction",
      prompt:
        "Your line predicts crash rate at age 15.5 and at 18. What should you compare next for the dilemma?",
      choices: [
        "Only the prettier graph",
        "How those rates (and family costs) trade off under Option A vs B",
        "Whether the points are circles or squares",
        "The title font on the chart",
      ],
      answer: 1,
      explain: "The case asks for a defensible choice — predictions feed the cost tradeoff, not aesthetics.",
    },
  ],
  "air-traffic-controller": [
    {
      id: "atc-1",
      skill: "Mean",
      prompt: "A drill records 2, 4, and 6. The mean is…",
      choices: ["4", "6", "12", "2"],
      answer: 0,
      explain: "2 plus 4 plus 6 is 12, and 12 divided by 3 is 4. This drill is not the instrument table.",
    },
    {
      id: "atc-2",
      skill: "Rounding",
      prompt: "Round 1.26 to one decimal place.",
      choices: ["1.3", "1.2", "1.26", "2"],
      answer: 0,
      explain: "The hundredths digit is 6, so the tenths digit rounds up. This is not a fuel reading.",
    },
    {
      id: "atc-3",
      skill: "Units",
      prompt: "One foot is 12 inches. Three feet is…",
      choices: ["36 inches", "15 inches", "9 inches", "12 inches"],
      answer: 0,
      explain: "Three times 12 is 36. A unit change multiplies. This is not the fuel tank.",
    },
  ],
  "acton-survey": [
    {
      id: "as-1",
      skill: "Percent",
      prompt: "10% of 1,420 learners is…",
      choices: ["142", "1420", "14", "280"],
      answer: 0,
      explain: "10 percent of 1,420 is 142. That is the target sample size, not the full roster.",
    },
    {
      id: "as-2",
      skill: "Proportion",
      prompt: "A campus with 60 learners out of 1,420 total is about…",
      choices: ["4.2%", "60%", "0.6%", "42%"],
      answer: 0,
      explain: "60 divided by 1,420 is roughly 0.042, or about 4.2 percent.",
    },
    {
      id: "as-3",
      skill: "Time",
      prompt: "142 interviews at 17.5 minutes each is how many minutes total?",
      choices: ["2,485 min", "1,420 min", "248.5 min", "17.5 min"],
      answer: 0,
      explain: "Multiply count by minutes per call. Coordination calls are separate.",
    },
    {
      id: "as-4",
      skill: "Sampling",
      prompt: "A simple random sample of 142 from 1,420 learners treats…",
      choices: [
        "every possible group of 142 as equally likely",
        "each campus as getting exactly 14 learners",
        "only the largest campuses as in the sample",
        "Jeff as skipping guide calls",
      ],
      answer: 0,
      explain:
        "SRS is about equal chance for each subset of learners — not equal counts per campus. Stratified sampling is what fixes per-campus representation.",
    },
  ],
  codebreaker: [
    {
      id: "cb-1",
      skill: "Factorial",
      prompt: "How many ways can you arrange 4 distinct digits in a row?",
      choices: ["24", "4", "16", "12"],
      answer: 0,
      explain: "4 factorial is 4×3×2×1 = 24. This drill is not the Alphanumeric keyspace.",
    },
    {
      id: "cb-2",
      skill: "Scientific notation",
      prompt: "Write 4,000,000 in scientific notation.",
      choices: ["4 × 10⁶", "4 × 10⁵", "40 × 10⁵", "4 × 10⁻⁶"],
      answer: 0,
      explain: "Move the decimal six places: 4 × 10⁶. Not a D3 blind-guess probability.",
    },
    {
      id: "cb-3",
      skill: "Permutation",
      prompt: "A cipher key is a permutation of 5 symbols. How many keys?",
      choices: ["120", "5", "25", "15"],
      answer: 0,
      explain: "5! = 120 orderings. Appendix A uses 26 letters — this drill stays smaller on purpose.",
    },
    {
      id: "cb-4",
      skill: "Probability",
      prompt: "If each character has a 0.15% error rate, the chance one character is correct is…",
      choices: ["99.85%", "0.15%", "15%", "85%"],
      answer: 0,
      explain: "Correct is 1 minus 0.15% — about 99.85% per character. D7 raises this to a whole message.",
    },
  ],
  "cold-chain": [
    {
      id: "cc-1",
      skill: "Surface area",
      prompt: "A rectangular prism has faces 10 cm by 4 cm and 10 cm by 3 cm. Which pair is one lateral face?",
      choices: ["10 cm × 4 cm", "4 cm × 3 cm only", "10 + 4 + 3", "The volume"],
      answer: 0,
      explain: "A lateral face uses the length and width of one side — not the case's box totals.",
    },
    {
      id: "cc-2",
      skill: "Volume",
      prompt: "A 6-litre box is how many cubic centimetres?",
      choices: ["6,000 cm³", "600 cm³", "6 cm³", "60,000 cm³"],
      answer: 0,
      explain: "1 litre = 1,000 cm³. This drill is not a WHO arrival hour.",
    },
    {
      id: "cc-3",
      skill: "Percent",
      prompt: "What is 10% of 420?",
      choices: ["42", "4.2", "420", "84"],
      answer: 0,
      explain: "Percent of a budget — not the case's spoiled-dose margin.",
    },
  ],
  navigation: [
    {
      id: "nav-1",
      skill: "Unit conversion",
      prompt: "45 miles per hour is how many miles per minute?",
      choices: ["0.75 mi/min", "45 mi/min", "2,700 mi/min", "7.5 mi/min"],
      answer: 0,
      explain: "Divide by 60 minutes — not Filberto's segment total.",
    },
    {
      id: "nav-2",
      skill: "Elapsed time",
      prompt: "A 4-second stop, a 2-second left turn, and a 1-second right turn add to…",
      choices: ["7 seconds", "4 seconds", "2 seconds", "1 second"],
      answer: 0,
      explain: "Sum stop delays — appendix timing rules, not the hospital ETA.",
    },
    {
      id: "nav-3",
      skill: "Addition",
      prompt: "2.1 miles plus 0.7 miles is…",
      choices: ["2.8 miles", "2.1 miles", "0.7 miles", "21 miles"],
      answer: 0,
      explain: "Segment distances add — not the published drive-time total.",
    },
  ],
  "a-coachs-dilemma": [
    {
      id: "cd-1",
      skill: "Percent",
      prompt: "A player makes 2 of 5 free throws in a practice drill. What percent is that?",
      choices: ["40%", "4%", "2.5%", "20%"],
      answer: 0,
      explain: "2 divided by 5 is 0.4, which is 40 percent. This drill is not the case table.",
    },
    {
      id: "cd-2",
      skill: "Probability",
      prompt: "A shot goes in 1 time out of 2. The chance it misses is…",
      choices: ["1 out of 2", "2 out of 2", "1 out of 4", "0"],
      answer: 0,
      explain: "The miss is what is left after the make. One out of two remains one out of two.",
    },
    {
      id: "cd-3",
      skill: "Expected value",
      prompt:
        "A play is worth 1 point half the time and 3 points half the time. The expected points are…",
      choices: ["2", "4", "1", "3"],
      answer: 0,
      explain: "Half of 1 plus half of 3 is 2. Expected value is the weighted average, not the bigger outcome.",
    },
  ],
};

export type SkillLevel = "Not Yet" | "Practiced" | "Proficient";

export function scoreWarmup(
  items: WarmupItem[],
  answers: Record<string, number>,
): { skill: string; level: SkillLevel; correct: boolean }[] {
  const bySkill = new Map<string, { ok: number; n: number }>();
  for (const item of items) {
    const cur = bySkill.get(item.skill) || { ok: 0, n: 0 };
    cur.n += 1;
    if (answers[item.id] === item.answer) cur.ok += 1;
    bySkill.set(item.skill, cur);
  }
  return [...bySkill.entries()].map(([skill, { ok, n }]) => {
    const ratio = ok / n;
    const level: SkillLevel =
      ratio === 1 ? "Proficient" : ratio >= 0.5 ? "Practiced" : "Not Yet";
    return { skill, level, correct: ratio === 1 };
  });
}
