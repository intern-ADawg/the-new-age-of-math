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
  "robotics-engineer": [
    {
      id: "re-1",
      skill: "Distance",
      prompt: "The distance formula √(Δx² + Δy²) gives…",
      choices: ["Straight-line distance between two points", "Travel time in minutes", "Slope of a line", "Area of a triangle"],
      answer: 0,
      explain: "It measures length between coordinates — not Ultron's route winner.",
    },
    {
      id: "re-2",
      skill: "Unit conversion",
      prompt: "0.06 miles per hour converts to miles per minute by…",
      choices: ["Dividing by 60", "Multiplying by 60", "Adding 60", "Squaring 60"],
      answer: 0,
      explain: "Hours to minutes divides by 60 — not the case's total minutes.",
    },
    {
      id: "re-3",
      skill: "Triangle inequality",
      prompt: "Three side lengths that could form a triangle must satisfy…",
      choices: ["Each side is less than the sum of the other two", "All sides are equal", "One side is zero", "Angles sum to 360°"],
      answer: 0,
      explain: "Triangle inequality — not Site A versus Site B timing.",
    },
  ],
  "airplane-manufacturer": [
    {
      id: "am-1",
      skill: "Area",
      prompt: "A square with side 28 inches has area (in square inches)…",
      choices: ["784", "28", "112", "56"],
      answer: 0,
      explain: "Side squared — not laser minutes per sheet.",
    },
    {
      id: "am-2",
      skill: "Perimeter",
      prompt: "Cutting along the outer edge of a shape adds to…",
      choices: ["Laser path length", "Sheet aluminum cost only", "Scrap resale", "Employee wages"],
      answer: 0,
      explain: "Path length drives cut time — not weekly profit winner.",
    },
    {
      id: "am-3",
      skill: "Efficiency",
      prompt: "Minutes of cutting per square meter finished measures…",
      choices: ["How long the laser works per unit area", "Sale price per part", "Bonus threshold", "Bend labor"],
      answer: 0,
      explain: "D8 efficiency metric — lower minutes per m² is better in the corpus.",
    },
  ],
  "electoral-college": [
    {
      id: "ec-1",
      skill: "Percent points",
      prompt: "If undecided voters split 2 points per half-day visit, three visits move the poll…",
      choices: ["6 percentage points", "2 points total ever", "60 points", "0 points"],
      answer: 0,
      explain: "Multiply swing rate by visits — not EV totals.",
    },
    {
      id: "ec-2",
      skill: "Budget",
      prompt: "A $500,000 flat fee plus two $200,000 half-days costs…",
      choices: ["$900,000", "$500,000", "$400,000", "$1,100,000"],
      answer: 0,
      explain: "Add flat fee and visit costs — not which strategy wins.",
    },
    {
      id: "ec-3",
      skill: "Electoral votes",
      prompt: "Reaching 270 electoral votes means…",
      choices: ["At least a majority of the 538 total", "Winning every state", "Tying the opponent", "Popular vote plurality"],
      answer: 0,
      explain: "Electoral majority — not campaign flight order.",
    },
  ],
  gerrymandering: [
    {
      id: "ger-1",
      skill: "Population deviation",
      prompt: "A district 1% above the ideal population has deviation…",
      choices: ["+1%", "−1%", "0%", "100%"],
      answer: 0,
      explain: "Percent above ideal — not efficiency gap winner.",
    },
    {
      id: "ger-2",
      skill: "Efficiency gap",
      prompt: "Wasted votes in a lopsided district contribute to…",
      choices: ["Statewide efficiency gap calculations", "County area in acres", "Compactness only", "Hotel costs"],
      answer: 0,
      explain: "EG uses wasted votes — not which plan you pick on the tab.",
    },
    {
      id: "ger-3",
      skill: "Average",
      prompt: "The ideal district population is total population divided by…",
      choices: ["Number of districts", "Number of counties", "Turnout rate", "Twist delta"],
      answer: 0,
      explain: "Equal-population ideal — not D3 tie mechanism.",
    },
  ],
  "family-trip": [
    {
      id: "ft-1",
      skill: "Mileage rate",
      prompt: "1,888 miles at $0.76 per mile costs (before hotel)…",
      choices: ["$1,434.88", "$76", "$1,888", "$0.76"],
      answer: 0,
      explain: "Miles times rate — not Allegiant fare total.",
    },
    {
      id: "ft-2",
      skill: "Percent",
      prompt: "10.6% margin on cost means the cheaper option is about…",
      choices: ["10% less expensive than the other", "Exactly equal", "Twice as expensive", "Unpriced"],
      answer: 0,
      explain: "Margin compares totals — not which option you pick.",
    },
    {
      id: "ft-3",
      skill: "Round trip",
      prompt: "Boise to Gilbert and back counts as…",
      choices: ["One round-trip mileage total", "One-way miles only", "Per passenger legs", "Hotel nights"],
      answer: 0,
      explain: "Round-trip miles — not TSA fee math.",
    },
  ],
  "payroll-2-0": [
    {
      id: "pay-1",
      skill: "Percent",
      prompt: "What is 10% of 420?",
      choices: ["42", "4.2", "420", "84"],
      answer: 0,
      explain: "Percent of a total — not Grampoline's remaining-pay cut.",
    },
    {
      id: "pay-2",
      skill: "Difference",
      prompt: "A remaining-pay figure of 18,500 against a 25,000 target differs by…",
      choices: ["6,500", "18,500", "25,000", "43,500"],
      answer: 0,
      explain: "Subtract the smaller from the larger — not which employee to cut.",
    },
    {
      id: "pay-3",
      skill: "Slope",
      prompt: "A line that falls 1,950 dollars per year has slope…",
      choices: ["−1,950 per year", "+1,950 per year", "0", "Undefined"],
      answer: 0,
      explain: "Downward change over time is a negative slope — not the 2020 projection.",
    },
  ],
  "nuclear-waste": [
    {
      id: "nw-1",
      skill: "Cylinder volume",
      prompt: "The volume of a cylinder is…",
      choices: ["πr²h", "2πr", "πr²", "length × width × height"],
      answer: 0,
      explain: "Cylinder volume — not rods per barrel.",
    },
    {
      id: "nw-2",
      skill: "Surface area",
      prompt: "A sealed cylinder's surface area includes…",
      choices: ["Both circular ends plus the curved side wall", "Only the curved side", "Only one end", "The volume"],
      answer: 0,
      explain: "Fully sealed means top, bottom, and side — not the lining dollar total.",
    },
    {
      id: "nw-3",
      skill: "Percent difference",
      prompt: "A rating of 4.8 versus 4.0 is what percent above 4.0?",
      choices: ["20%", "0.8%", "4.8%", "8%"],
      answer: 0,
      explain: "Difference over the base — not Isolation versus NuStorage.",
    },
  ],
  "house-plans": [
    {
      id: "hp-1",
      skill: "Find the whole",
      prompt: "If 90% of a total is 450, the whole total is…",
      choices: ["500", "450", "405", "90"],
      answer: 0,
      explain: "Divide the part by 0.90 — not the Davidsons' loan.",
    },
    {
      id: "hp-2",
      skill: "Area",
      prompt: "A rectangle 40 ft by 20 ft has area…",
      choices: ["800 sq ft", "120 sq ft", "60 sq ft", "800 ft"],
      answer: 0,
      explain: "Length times width — not heated square footage.",
    },
    {
      id: "hp-3",
      skill: "Percent increase",
      prompt: "A 6% increase on a $100 cost adds…",
      choices: ["$6", "$106", "$0.06", "$60"],
      answer: 0,
      explain: "Percent of the base — not the lumber twist total.",
    },
  ],
  "travel-planner": [
    {
      id: "tp-1",
      skill: "Percent off",
      prompt: "A $100 ticket after 2% off costs…",
      choices: ["$98", "$2", "$102", "$80"],
      answer: 0,
      explain: "Subtract the percent — not Gina's trip total.",
    },
    {
      id: "tp-2",
      skill: "Multiply decimals",
      prompt: "4% of 250 is…",
      choices: ["10", "4", "25", "100"],
      answer: 0,
      explain: "Percent of a combined total — not the agency fee on this trip.",
    },
    {
      id: "tp-3",
      skill: "Compare values",
      prompt: "A total of 2,600 against a 3,950 cap leaves…",
      choices: ["1,350 unused", "2,600 unused", "3,950 unused", "0 unused"],
      answer: 0,
      explain: "Cap minus total — not which itinerary to seal.",
    },
  ],
  cinema: [
    {
      id: "cin-1",
      skill: "Percent of capacity",
      prompt: "70% of 100 seats is…",
      choices: ["70", "30", "7", "170"],
      answer: 0,
      explain: "Percent of capacity — not a weekend profit.",
    },
    {
      id: "cin-2",
      skill: "Mean",
      prompt: "The midpoint of 12 and 30 is…",
      choices: ["21", "18", "42", "12"],
      answer: 0,
      explain: "Average of the range ends — not concession revenue.",
    },
    {
      id: "cin-3",
      skill: "Elapsed time",
      prompt: "Cleaning at 5 seconds per seat for 85 seats takes…",
      choices: ["425 seconds", "85 seconds", "5 seconds", "90 seconds"],
      answer: 0,
      explain: "Seconds per seat times seats — not the showtime grid.",
    },
  ],
  wildfire: [
    {
      id: "wf-1",
      skill: "Rate",
      prompt: "Chains per hour on a flank measures…",
      choices: ["How fast the fire line spreads", "Highway speed limit", "Helicopter fuel", "Town population"],
      answer: 0,
      explain: "ROS in chains — not deployment winner.",
    },
    {
      id: "wf-2",
      skill: "Lead time",
      prompt: "Miles to town divided by spread rate in miles per hour gives…",
      choices: ["Hours until the fire could reach town at that rate", "Acres burned", "Wind factor", "Bonus pay"],
      answer: 0,
      explain: "D3 hours — not San Fernando vs Santa Clarita pick.",
    },
    {
      id: "wf-3",
      skill: "Sector",
      prompt: "A 45° sector is what fraction of a full circle?",
      choices: ["45/360", "45/180", "360/45", "1/45"],
      answer: 0,
      explain: "Sector angle over 360° — D1 geometry, not tonight cutoff.",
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
