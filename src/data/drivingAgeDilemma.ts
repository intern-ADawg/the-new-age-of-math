/** Student-visible dilemma copy. The chapter rubric reads this text. */

export const DILEMMA = {
  gdl: "graduated license",
  aye: "AYE",
  nay: "NAY",
  promptLead: "You are Congresswoman Olivia Edmunds. HB 3320 would replace Arizona’s",
  promptMid: "with a single minimum age of 18. Do you vote",
  promptEnd: "or",
  ayeTitle: "A — Vote AYE on HB 3320",
  ayeBody:
    "Raise Arizona’s minimum driving age to 18. No one under 18 could hold any Class D permit or license, supervised or not.",
  ayePremiumBefore: "Families avoid adding a teen driver to the",
  ayePremiumPolicy: "family auto policy",
  ayePremiumMid: "for two years — the added",
  ayePremiumWord: "premium",
  ayePremiumAfter: "does not start.",
  ayeMiles:
    "Parents take on the extra chauffeuring miles instead. That cost is built from miles times the per-mile figure, which you still have to compute.",
  ayeRuralBefore:
    "Rural teens on roads with no bus and no sidewalk wait until 18 for any driving, including a supervised",
  ayeRuralPermit: "instruction permit",
  ayeRuralAfter: ".",
  nayTitle: "B — Vote NAY on HB 3320",
  nayBody:
    "Keep Arizona’s current graduated license, with a minimum permit age of 15½. Unsupervised driving still begins at 16.",
  nayPremiumBefore: "A 16-year-old can still be added to the policy, so the family pays the added annual",
  nayPremiumWord: "premium",
  nayPremiumAfter: "for each of those two years.",
  nayMiles:
    "This bill creates no new chauffeuring miles. The parent is not required to drive the trips the teen can make alone.",
  nayTable:
    "Both sides still cite the same crash table and read it differently — per 100,000 people is not per mile.",
  note: "Picking a side does not grade anything. The cards name what each vote changes. They do not show which option costs more — that total is yours in the notebook.",
} as const;

export function dilemmaPlain(): string {
  return dilemmaLines().join(" ");
}

function dilemmaLines(): string[] {
  return [
    DILEMMA.promptLead,
    DILEMMA.gdl,
    DILEMMA.promptMid,
    DILEMMA.aye,
    DILEMMA.promptEnd,
    DILEMMA.nay,
    DILEMMA.ayeTitle,
    DILEMMA.ayeBody,
    DILEMMA.ayePremiumBefore,
    DILEMMA.ayePremiumPolicy,
    DILEMMA.ayePremiumMid,
    DILEMMA.ayePremiumWord,
    DILEMMA.ayePremiumAfter,
    DILEMMA.ayeMiles,
    DILEMMA.ayeRuralBefore,
    DILEMMA.ayeRuralPermit,
    DILEMMA.ayeRuralAfter,
    DILEMMA.nayTitle,
    DILEMMA.nayBody,
    DILEMMA.nayPremiumBefore,
    DILEMMA.nayPremiumWord,
    DILEMMA.nayPremiumAfter,
    DILEMMA.nayMiles,
    DILEMMA.nayTable,
    DILEMMA.note,
  ];
}
