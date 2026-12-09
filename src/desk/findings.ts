/**
 * Named Tier 1 gaps for Driving Age, copied from the 18 Sep 2026 QA report.
 * A gap is recorded. It does not fail the script. This file does not fix them.
 */

export type Finding = {
  id: string;
  name: string;
  severity: "gap";
  what: string;
  fix: string;
  plain: string;
  severityNote: string;
};

export const DRIVING_AGE_FINDINGS: Finding[] = [
  {
    id: "T1-10",
    name: "Standards",
    severity: "gap",
    what: "new_coverage is empty. All 28 claimed skills were already covered, so this legacy conversion was downgraded from a blocker to a gap.",
    fix: "The 18 Sep 2026 report does not ask for a fix. It says nothing needed fixing at Tier 1, and an empty list is the expected carve-out.",
    plain:
      "This case lists 28 skills. Every one was already taught by another case, so the list of brand-new skills is empty. An empty list was first treated as a stopper, then lowered to a gap because this is an older case that was converted in.",
    severityNote:
      "Gap, not a blocker. It does not stop the case, and it is not a pass. The 18 Sep 2026 report says nothing needed changing. The list lives in the library, and this desk will not edit it.",
  },
  {
    id: "T1-15",
    name: "Consistency",
    severity: "gap",
    what: "One orphan number, 60.0, in the published facilitator guide. It is the twist line “You have 60 seconds.”",
    fix: "The report does not give an edit. It calls the number pre-existing noise, not a drift in the case data.",
    plain:
      "The teacher guide says “You have 60 seconds.” The check saw the number 60 and did not find that 60 in the case’s data tables. It is the twist timer, not a crash rate or a cost.",
    severityNote:
      "Gap, not a blocker. It does not stop the case, and it is not a pass. The report calls it leftover wording, not a change in the case numbers, and it gives no edit. The guide is in the library, and this desk will not edit it.",
  },
  {
    id: "T1-18",
    name: "Student page",
    severity: "gap",
    what: "Three orphan numbers in the page markup outside the script: 60.0, 1000.0, and 12000.0. They are the twist timing line and the D4 slider bounds.",
    fix: "The report does not give an edit. The same three numbers were already there on 20 Aug 2026.",
    plain:
      "The published web page shows three numbers that are not in the case data tables: 60, from the twist timer, and 1,000 and 12,000, the lowest and highest settings on the miles slider.",
    severityNote:
      "Gap, not a blocker. It does not stop the case, and it is not a pass. The same three numbers were already there on 20 Aug 2026, and the report gives no edit. That page is in the library, and this desk will not edit it.",
  },
];

/** Two stored totals. This desk does not choose one official count. */
export const DRIVING_AGE_RECORDS = [
  { source: "QA report", asOf: "2026-09-18", checksRun: 24, checksPass: 21, gaps: 3, blockers: 0 },
  { source: "Pipeline file", asOf: "2026-11-24", checksRun: 33, checksPass: 30, gaps: 3, blockers: 0 },
];
