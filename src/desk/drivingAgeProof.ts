import { contentStamp, type DeskDraft } from "./rules";

/**
 * Read-only proof deck. Copied from the Math Builder library on 26 Nov 2026.
 * Source: cases/driving-age/case.md, case.json (qa.tier2 as of 2026-09-18), and pipeline_status.json.
 * This object is not saved back.
 */
const proof: DeskDraft = {
  id: "driving-age",
  title: "Driving Age",
  readOnly: true,
  libraryWrite: false,
  hook: [
    "The chamber smells like floor wax and burnt coffee. Congresswoman Olivia Edmunds stands at her desk on the House floor, one hand flat on a folder of poll numbers, the other holding a phone that will not stop buzzing. Her seatmate from Sandpoint is mid-argument two rows over. Somewhere behind her, a clerk is stacking amendment copies loud enough to hear over the gavel.",
    "Her phone lights up again: a text from her own kitchen table, four hundred miles south. mom did u vote yet. It's from her fourteen-year-old, who has been counting down the months to a learner's permit since she turned thirteen.",
    "Edmunds grew up on a dairy farm outside Coolidge, on roads with no bus service and no sidewalks, where a fifteen-year-old who couldn't drive was a fifteen-year-old who couldn't get to work. She now spends her weeknights on a different kind of road — the ER at Banner Hospital, stitching up whatever the highway sends in, some of it worse than others.",
    '"The House recognizes the gentlewoman from Queen Creek," the Speaker says.',
    "The tally board behind him is still blank. Every member on the floor is watching to see which way she stands.",
    "She has the folder. She has the numbers. She has about forty seconds before the clerk calls her name.",
    "She opens the folder.",
  ].join("\n\n"),
  protagonist: "Congresswoman Olivia Edmunds (R-Queen Creek)",
  optionA: "Vote AYE on HB 3320, raising the minimum driving age to 18",
  optionB: "Vote NAY on HB 3320, keeping Arizona's current minimum driving age of 15½",
  numbers: [
    row("S1", "Arizona graduated driver license minimum ages: instruction permit, Class G license, restrictions lifted", "15 years 6 months / 16 years / 18 years", "cited", "S1", "https://azdot.gov/mvd/services/driver-services/teen-drivers/permit-and-license-requirements"),
    row("S2", "Deaths in passenger vehicles per 100,000 people, by driver age and sex", "see Appendix B (age 14: 0.3 total; age 19: 8.8 total; age 20-24: 8.1 total)", "cited", "S2", "https://www.iihs.org/research-areas/fatality-statistics/detail/teenagers"),
    row("S3", "Average annual car-insurance premium increase from adding a 16-year-old driver", "4050", "cited", "S3", "https://www.carinsurance.com/Articles/adding-teen-driver-cost.aspx"),
    row("S4", "Full per-mile cost of owning and operating a new medium sedan", "66.37", "cited", "S4", "https://newsroom.aaa.com/wp-content/uploads/2025/09/UPDATE-AAA-Fact-Sheet-Your-Driving-Cost-9.2025-1.pdf"),
    row("S5", "U.S. average annual vehicle-miles-traveled, per car", "11026", "cited", "S5", "https://afdc.energy.gov/data/10309"),
    row("S6", "New Jersey minimum age for a Student Learner's Permit", "16", "cited", "S6", "https://www.dmv.org/nj-new-jersey/teen-drivers.php"),
    row("S7", "Germany minimum driving age: accompanied from 17, unsupervised from 18", "17 / 18", "cited", "S7", "https://verwaltung.bund.de/leistungsverzeichnis/en/leistung/99108047001002"),
    row("S8", "Crash rate per mile driven, ages 16-17 vs. ages 18-19", "16-17 nearly double the rate of 18-19", "cited", "S8", "https://aaafoundation.org/research/rates-motor-vehicle-crashes-injuries-deaths-relation-driver-age-united-states-2014-2015/"),
    row("MA1", "Extra annual miles a parent drives chauffeuring a non-driving 16-to-17-year-old. No public dataset isolates that mileage, so it is a disclosed assumption.", "6000", "assumption", "MA1", ""),
  ],
  check: {
    asOf: "2026-11-24",
    checksRun: 33,
    checksPass: 30,
    gaps: 3,
    blockers: 0,
    verdict: "TIER1_PASS",
    verified: false,
    marginPct: 1.7,
    publishedOn: "2026-08-20",
  },
  checkStamp: "",
  probes: {
    asOf: "2026-09-18",
    P1: "PASS",
    P2: "PASS",
    P3: "PASS",
    P4: "PASS",
    P5: "PASS_DISCLOSED",
    P6: "PASS",
    P7: "PASS",
    classroomRunFiled: false,
  },
  confirmStay: false,
  confirmNoLibraryWrite: false,
};

function row(
  id: string,
  claim: string,
  value: string,
  disposition: "cited" | "assumption",
  sourceId: string,
  sourceUrl: string,
) {
  return { id, claim, value, disposition, sourceId, sourceUrl };
}

proof.checkStamp = contentStamp(proof);

export const DRIVING_AGE_PROOF: DeskDraft = proof;
