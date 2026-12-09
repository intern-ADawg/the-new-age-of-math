import { evaluate, APPENDIX_B, PARAMS } from "../cases/driving-age/model";
import { COACH_STEPS } from "../data/drivingAgeCoach";
import { dilemmaPlain } from "../data/drivingAgeDilemma";
import { notebookPlain, NOTEBOOK } from "../data/drivingAgeNotebook";
import { OVERVIEW_PARAS, TWIST_PARAS } from "../data/drivingAgeStory";
import { CRASH, DATA_LEDE } from "../data/drivingAgeTables";
import { WARMUPS } from "../data/warmup";
import { DRIVING_AGE_PROOF } from "./drivingAgeProof";
import type { ChapterEvidence } from "./chapterRubric";

type Inputs = Omit<ChapterEvidence, "modelA" | "modelB">;

function base(): Inputs {
  const probe = DRIVING_AGE_PROOF.probes?.P4;
  return {
    storyParas: [...OVERVIEW_PARAS],
    warmup: WARMUPS["driving-age"].map((item) => ({ ...item, choices: [...item.choices] })),
    dilemmaText: dilemmaPlain(),
    dataLede: DATA_LEDE,
    dataRates: CRASH.filter((row) => row.age !== "20–24").map((row) => ({ age: Number(row.age), all: row.all })),
    notebookText: notebookPlain(),
    notebookFieldsEmpty: NOTEBOOK.empty === "",
    twistParas: [...TWIST_PARAS],
    coachGoals: {
      overview: COACH_STEPS.overview.goal,
      warmup: COACH_STEPS.warmup.goal,
      dilemma: COACH_STEPS.dilemma.goal,
      data: COACH_STEPS.data.goal,
      notebook: COACH_STEPS.notebook.goal,
      twist: COACH_STEPS.twist.goal,
      submit: COACH_STEPS.submit.goal,
    },
    probeP4: probe === "PASS" || probe === "PASS_DISCLOSED" || probe === "FAIL" ? probe : null,
    milesPerYear: PARAMS.chauffeuring_miles_per_year,
    delayYears: PARAMS.delay_years,
    costPerMile: PARAMS.cost_per_mile_usd,
    premiumPerYear: PARAMS.insurance_increase_per_year_usd,
    storedMarginPct: DRIVING_AGE_PROOF.check?.marginPct ?? null,
    citedRates: { ...APPENDIX_B },
  };
}

/** Evidence the Driving Age chapter grader reads. Overrides replace inputs, then the model is recomputed. */
export function drivingAgeEvidence(overrides: Partial<Inputs> = {}): ChapterEvidence {
  const inputs = { ...base(), ...overrides };
  const model = evaluate({
    chauffeuring_miles_per_year: inputs.milesPerYear,
    delay_years: inputs.delayYears,
    cost_per_mile_usd: inputs.costPerMile,
    insurance_increase_per_year_usd: inputs.premiumPerYear,
  });
  return { ...inputs, modelA: model.A, modelB: model.B };
}
