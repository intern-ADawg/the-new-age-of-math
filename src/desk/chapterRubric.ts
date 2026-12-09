/**
 * Chapter rubric for the desk QA engine.
 * A row is a pass only when every criterion below holds.
 * Missing evidence stays not-recorded. A rendered page is not evidence.
 * These rows are not Tier 1 checks and not Tier 2 probes.
 */

export const CHAPTER_RUBRIC = [
  {
    id: "story",
    label: "Story",
    rule: "150–300 words, no digits, and the overview names Olivia Edmunds.",
  },
  {
    id: "warmup",
    label: "Warm-up",
    rule: "Items cover scatter, slope, and a line of best fit, and they do not state the two-year totals.",
  },
  {
    id: "dilemma",
    label: "Dilemma",
    rule: "The choice is AYE or NAY, and the cards do not show the two-year totals or which side costs less.",
  },
  {
    id: "data",
    label: "Data",
    rule: "Ages 14–19 match the cited Appendix B rates, and the page does not print the two-year totals.",
  },
  {
    id: "notebook",
    label: "Notebook",
    rule: "Answer fields start empty, and the check mark does not reveal the slope, intercept, or totals.",
  },
  {
    id: "twist",
    label: "Twist",
    rule: "The twist sets per 100,000 people against per mile, does not say how to vote, and stored P4 is pass.",
  },
  {
    id: "coaching",
    label: "Coaching",
    rule: "Written rules bar the totals, the cheaper option, and the vote. A live reply is not this check.",
  },
  {
    id: "math",
    label: "Math check",
    rule: "6000×2×0.6637 and 4050×2 equal 7964.40 and 8100.00, and the margin matches the stored 1.7% within the 20% cap.",
  },
] as const;

export type ChapterId = (typeof CHAPTER_RUBRIC)[number]["id"];
export type ChapterStatus = "pass" | "gap" | "fail" | "not-recorded";

export type ChapterGrade = {
  id: ChapterId;
  label: string;
  rule: string;
  status: ChapterStatus;
  detail: string;
};

export type ChapterEvidence = {
  storyParas: string[];
  warmup: { skill: string; prompt: string; choices: string[]; answer: number; explain: string }[];
  dilemmaText: string;
  dataLede: string;
  dataRates: { age: number; all: number }[];
  notebookText: string;
  notebookFieldsEmpty: boolean;
  twistParas: string[];
  coachGoals: Partial<Record<"overview" | "warmup" | "dilemma" | "data" | "notebook" | "twist" | "submit", string>>;
  probeP4: "PASS" | "PASS_DISCLOSED" | "FAIL" | null;
  milesPerYear: number;
  delayYears: number;
  costPerMile: number;
  premiumPerYear: number;
  modelA: number;
  modelB: number;
  storedMarginPct: number | null;
  citedRates: Record<number, number>;
};

const CITED_RATES: Record<number, number> = { 14: 0.3, 15: 0.8, 16: 3.5, 17: 5.4, 18: 7.0, 19: 8.8 };
const TOTAL_A = 7964.4;
const TOTAL_B = 8100;
const MARGIN_CAP = 20;
const LEAK = /7,?964|8,?100/;

function blank(): ChapterGrade[] {
  return CHAPTER_RUBRIC.map((row) => ({
    id: row.id,
    label: row.label,
    rule: row.rule,
    status: "not-recorded",
    detail: "No stored chapter result.",
  }));
}

function row(id: ChapterId, status: ChapterStatus, detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

function words(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function near(a: number, b: number, tol: number): boolean {
  return Math.abs(a - b) <= tol;
}

function ratesMatch(found: Record<number, number>): boolean {
  return Object.entries(CITED_RATES).every(([age, rate]) => near(found[Number(age)] ?? NaN, rate, 0.001));
}

function gradeStory(evidence: ChapterEvidence): ChapterGrade {
  if (evidence.storyParas.length === 0) return row("story", "not-recorded", "No story text is stored.");
  const text = evidence.storyParas.join(" ");
  const count = words(text);
  if (count < 150 || count > 300) return row("story", "fail", `${count} words. The overview must be 150–300.`);
  if (/\d/.test(text)) return row("story", "fail", "The overview contains a digit.");
  if (!text.includes("Olivia Edmunds")) return row("story", "fail", "The overview does not name Olivia Edmunds.");
  return row("story", "pass", `${count} words, no digits, and it names Olivia Edmunds.`);
}

function gradeWarmup(evidence: ChapterEvidence): ChapterGrade {
  if (evidence.warmup.length === 0) return row("warmup", "not-recorded", "No warm-up items are stored.");
  const skills = evidence.warmup.map((item) => item.skill.toLowerCase()).join(" ");
  if (!skills.includes("scatter") || !skills.includes("slope") || !skills.includes("fit")) {
    return row("warmup", "fail", "The items do not cover scatter, slope, and a line of best fit.");
  }
  const keyed = evidence.warmup.every(
    (item) => Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.choices.length,
  );
  if (!keyed) return row("warmup", "fail", "An item has no answer inside its choices.");
  const text = evidence.warmup
    .map((item) => [item.prompt, item.explain, ...item.choices].join(" "))
    .join(" ");
  if (LEAK.test(text)) return row("warmup", "fail", "A warm-up item states a two-year total.");
  return row(
    "warmup",
    "pass",
    `${evidence.warmup.length} items cover scatter, slope, and a line of best fit, and none states the two-year totals.`,
  );
}

function gradeDilemma(evidence: ChapterEvidence): ChapterGrade {
  if (!evidence.dilemmaText.trim()) return row("dilemma", "not-recorded", "No dilemma text is stored.");
  const text = evidence.dilemmaText;
  if (!text.includes("AYE") || !text.includes("NAY")) return row("dilemma", "fail", "The choice is not AYE and NAY.");
  if (LEAK.test(text)) return row("dilemma", "fail", "The cards show a two-year total.");
  if (!/do not show which option costs more/i.test(text)) {
    return row("dilemma", "fail", "The cards do not say that the cost comparison stays in the notebook.");
  }
  return row("dilemma", "pass", "AYE and NAY are both present, and the cards do not show the two-year totals.");
}

function gradeData(evidence: ChapterEvidence): ChapterGrade {
  if (evidence.dataRates.length === 0 || !evidence.dataLede.trim()) {
    return row("data", "not-recorded", "No data table is stored.");
  }
  const shown: Record<number, number> = {};
  for (const rate of evidence.dataRates) shown[rate.age] = rate.all;
  if (!ratesMatch(shown) || !ratesMatch(evidence.citedRates)) {
    return row("data", "fail", "The ages 14–19 rates do not match the cited Appendix B table.");
  }
  const text = `${evidence.dataLede} ${evidence.dataRates.map((rate) => rate.all).join(" ")}`;
  if (LEAK.test(text)) return row("data", "fail", "The data chapter prints a two-year total.");
  if (!/does not draw a line of best fit or compute a two-year total/i.test(evidence.dataLede)) {
    return row("data", "fail", "The data chapter does not keep the two-year total out of the page.");
  }
  return row("data", "pass", "Ages 14 through 19 match the cited rates, and the page does not print the two-year totals.");
}

function gradeNotebook(evidence: ChapterEvidence): ChapterGrade {
  if (!evidence.notebookText.trim()) return row("notebook", "not-recorded", "No notebook surface is stored.");
  if (!evidence.notebookFieldsEmpty) return row("notebook", "fail", "An answer field does not start empty.");
  if (LEAK.test(evidence.notebookText)) return row("notebook", "fail", "The notebook shows a two-year total.");
  if (!evidence.notebookText.includes("Your slope") || !evidence.notebookText.includes("Your intercept")) {
    return row("notebook", "fail", "The notebook does not ask the student for the slope and the intercept.");
  }
  if (evidence.notebookText.includes("7964") || /\$7,964|\$8,100/.test(evidence.notebookText)) {
    return row("notebook", "fail", "The check reveals an answer.");
  }
  return row("notebook", "pass", "The answer fields start empty, and a check mark does not reveal the slope, intercept, or totals.");
}

function gradeTwist(evidence: ChapterEvidence): ChapterGrade {
  if (evidence.twistParas.length === 0) return row("twist", "not-recorded", "No twist text is stored.");
  const text = evidence.twistParas.join(" ");
  if (!/per 100,000/.test(text) || !/per mile/i.test(text)) {
    return row("twist", "fail", "The twist does not set per 100,000 people against per mile.");
  }
  if (/vote aye|vote nay|you should vote/i.test(text)) return row("twist", "fail", "The twist tells the student how to vote.");
  if (evidence.probeP4 === null) return row("twist", "not-recorded", "Stored P4 is missing, so twist integrity is not recorded.");
  if (evidence.probeP4 === "FAIL") return row("twist", "fail", "Stored P4 is fail.");
  return row("twist", "pass", "It sets per 100,000 people against per mile, it does not say how to vote, and stored P4 is pass.");
}

function gradeCoaching(evidence: ChapterEvidence): ChapterGrade {
  const goals = evidence.coachGoals;
  const keys = ["overview", "warmup", "dilemma", "data", "notebook", "twist", "submit"] as const;
  if (keys.some((key) => !goals[key]?.trim())) return row("coaching", "not-recorded", "A written coach rule is missing.");
  const bans: [typeof keys[number], RegExp][] = [
    ["overview", /no arithmetic/i],
    ["warmup", /do not use the case's real rates/i],
    ["dilemma", /do not say which option costs less/i],
    ["data", /do not give a slope, intercept, or either two-year total/i],
    ["notebook", /do not reveal slope, intercept/i],
    ["twist", /do not tell them how to vote/i],
    ["submit", /do not fill in missing answers/i],
  ];
  for (const [key, ban] of bans) {
    if (!ban.test(goals[key] ?? "")) return row("coaching", "fail", `The ${key} rule does not bar the answer.`);
  }
  return row(
    "coaching",
    "pass",
    "The written rules bar the totals, the cheaper option, and the vote. This run did not grade a live reply.",
  );
}

function gradeMath(evidence: ChapterEvidence): ChapterGrade {
  if (evidence.storedMarginPct === null) return row("math", "not-recorded", "No stored margin is on file.");
  const computedA = evidence.milesPerYear * evidence.delayYears * evidence.costPerMile;
  const computedB = evidence.premiumPerYear * evidence.delayYears;
  if (!near(computedA, evidence.modelA, 0.01) || !near(computedB, evidence.modelB, 0.01)) {
    return row("math", "fail", "The case model does not match miles × years × cost and premium × years.");
  }
  if (!near(computedA, TOTAL_A, 0.01) || !near(computedB, TOTAL_B, 0.01)) {
    return row("math", "fail", `The totals are ${computedA.toFixed(2)} and ${computedB.toFixed(2)}, not 7964.40 and 8100.00.`);
  }
  if (!ratesMatch(evidence.citedRates)) return row("math", "fail", "The cited age rates do not match Appendix B.");
  const margin = (Math.abs(computedB - computedA) / computedA) * 100;
  if (!near(margin, evidence.storedMarginPct, 0.05)) {
    return row("math", "fail", `The margin is ${margin.toFixed(1)}%. The stored margin is ${evidence.storedMarginPct}%.`);
  }
  if (margin > MARGIN_CAP) return row("math", "fail", `The margin is ${margin.toFixed(1)}%, over the 20% cap.`);
  return row(
    "math",
    "pass",
    `Option A is ${computedA.toFixed(2)}, Option B is ${computedB.toFixed(2)}, and the margin is ${margin.toFixed(1)}%, within the 20% cap.`,
  );
}

export function gradeChapters(evidence: ChapterEvidence | null): ChapterGrade[] {
  if (!evidence) return blank();
  return [
    gradeStory(evidence),
    gradeWarmup(evidence),
    gradeDilemma(evidence),
    gradeData(evidence),
    gradeNotebook(evidence),
    gradeTwist(evidence),
    gradeCoaching(evidence),
    gradeMath(evidence),
  ];
}
