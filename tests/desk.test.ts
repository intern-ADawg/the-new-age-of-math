import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { DRIVING_AGE_PROOF } from "../src/desk/drivingAgeProof.ts";
import { chapterChecks } from "../src/desk/chapterChecks.ts";
import { atcChapterChecks } from "../src/desk/atcChapters.ts";
import { COACH_SURFACE, coachChapterChecks } from "../src/desk/coachChapters.ts";
import { atcEngagementGaps, atcFigureGaps, atcFigureText, atcPlaceGaps, atcTwistGaps, atcTwistText } from "../src/components/film/atcFigures.tsx";
import { atcDataText, atcPresentationGaps, missingAtcFigures } from "../src/data/atcCase.ts";
import { coachDataText, missingCoachFigures } from "../src/data/coachCase.ts";
import { hasDrivingAgeFormat } from "../src/desk/builtFormat.ts";
import { intakeChecklist } from "../src/desk/intakeChecklist.ts";
import { COACH_MOTION } from "../src/desk/storyFilm.ts";
import { gradeChapters } from "../src/desk/chapterRubric.ts";
import { drivingAgeEvidence } from "../src/desk/drivingAgeChapterEvidence.ts";
import { DRIVING_AGE_FINDINGS, DRIVING_AGE_RECORDS } from "../src/desk/findings.ts";
import {
  DRIVING_AGE_STEPS,
  chaptersForFormat,
  gradeFormat,
  tabsFromPublishedHtml,
} from "../src/desk/formatCheck.ts";
import { blankReview, reviewReady } from "../src/desk/humanReview.ts";
import { LIBRARY_BATCH } from "../src/desk/libraryBatch.ts";
import { libraryProof } from "../src/desk/libraryProofs.ts";
import { splitDesk } from "../src/desk/deskQueue.ts";
import { ladder, openStep } from "../src/desk/place.ts";
import { grade, tally } from "../src/desk/rubric.ts";
import {
  blankDraft,
  canPublish,
  checkLines,
  checkState,
  contentStamp,
  markKept,
  screenIssues,
  type DeskDraft,
  type NumberRow,
} from "../src/desk/rules.ts";

const figure = (patch: Partial<NumberRow> = {}): NumberRow => ({
  id: "n1",
  claim: "A cited count",
  value: "4",
  disposition: "cited",
  sourceId: "S1",
  sourceUrl: "https://example.com/source",
  ...patch,
});

function readyDraft(): DeskDraft {
  const draft = blankDraft("draft-ready");
  draft.hook = "The room goes quiet as she reaches for the folder.";
  draft.protagonist = "The chair";
  draft.optionA = "Wait";
  draft.optionB = "Call the vote";
  draft.numbers = [figure()];
  draft.check = {
    asOf: "2026-11-26",
    checksRun: 1,
    checksPass: 1,
    gaps: 0,
    blockers: 0,
    verdict: "FIXTURE",
    verified: false,
    marginPct: null,
    publishedOn: null,
  };
  draft.checkStamp = contentStamp(draft);
  draft.confirmStay = true;
  draft.confirmNoLibraryWrite = true;
  return draft;
}

describe("hook", () => {
  it("rejects an empty hook", () => {
    assert.deepEqual(screenIssues("hook", blankDraft("draft-new")), ["The hook is empty."]);
  });
  it("rejects a digit in the hook", () => {
    const draft = blankDraft("draft-new");
    draft.hook = "She has 40 seconds.";
    assert.match(screenIssues("hook", draft)[0], /digit/);
  });
  it("accepts the Driving Age overview", () => {
    assert.deepEqual(screenIssues("hook", DRIVING_AGE_PROOF), []);
  });
});

describe("choice", () => {
  it("rejects a missing side", () => {
    const draft = blankDraft("draft-new");
    draft.protagonist = "Ada";
    draft.optionA = "Stay";
    assert.match(screenIssues("choice", draft).join(" "), /both options/i);
  });
  it("rejects two identical options", () => {
    const draft = blankDraft("draft-new");
    draft.protagonist = "Ada";
    draft.optionA = "Stay";
    draft.optionB = "Stay";
    assert.match(screenIssues("choice", draft).join(" "), /same/);
  });
  it("accepts the Driving Age fork", () => {
    assert.equal(DRIVING_AGE_PROOF.optionA.includes("AYE"), true);
    assert.equal(DRIVING_AGE_PROOF.optionB.includes("NAY"), true);
    assert.deepEqual(screenIssues("choice", DRIVING_AGE_PROOF), []);
  });
});

describe("numbers", () => {
  it("rejects an empty list", () => {
    assert.match(screenIssues("numbers", blankDraft("draft-new"))[0], /no figures/i);
  });
  it("rejects an unmarked figure", () => {
    const draft = blankDraft("draft-new");
    draft.numbers = [figure({ disposition: "" })];
    assert.match(screenIssues("numbers", draft).join(" "), /not cited/i);
  });
  it("rejects a citation with no source", () => {
    const draft = blankDraft("draft-new");
    draft.numbers = [figure({ sourceId: "", sourceUrl: "" })];
    assert.match(screenIssues("numbers", draft).join(" "), /no source/i);
  });
  it("keeps the Driving Age sources and the one assumption", () => {
    const cited = DRIVING_AGE_PROOF.numbers.filter((row) => row.disposition === "cited");
    const assumptions = DRIVING_AGE_PROOF.numbers.filter((row) => row.disposition === "assumption");
    assert.equal(cited.length, 8);
    assert.equal(assumptions.length, 1);
    assert.equal(assumptions[0].value, "6000");
    assert.deepEqual(screenIssues("numbers", DRIVING_AGE_PROOF), []);
  });
});

describe("check", () => {
  it("shows the stored Driving Age result and not a class verification", () => {
    const lines = checkLines(DRIVING_AGE_PROOF).join(" ");
    assert.equal(checkState(DRIVING_AGE_PROOF), "stored");
    assert.match(lines, /33 checks were run, 30 passed, 3 gaps, 0 blockers/);
    assert.match(lines, /TIER1_PASS/);
    assert.match(lines, /Verified with a class: no/);
    assert.match(lines, /1\.7%/);
    assert.deepEqual(screenIssues("check", DRIVING_AGE_PROOF), []);
  });
  it("says a new draft has not been checked", () => {
    assert.equal(checkState(blankDraft("draft-new")), "not-run");
    assert.match(checkLines(blankDraft("draft-new"))[0], /does not invent a pass/);
  });
  it("marks the stored check stale after an edit and does not repair it", () => {
    const edited = { ...DRIVING_AGE_PROOF, readOnly: false, hook: DRIVING_AGE_PROOF.hook + " She waits." };
    assert.equal(checkState(edited), "stale");
    assert.match(checkLines(edited)[0], /will not repair/);
  });
});

describe("publish", () => {
  it("refuses to write the Driving Age proof back", () => {
    const gate = canPublish(DRIVING_AGE_PROOF);
    assert.equal(gate.ok, false);
    assert.match(gate.reason, /will not write it back/);
  });
  it("refuses a draft whose check has not been run", () => {
    const draft = readyDraft();
    draft.check = null;
    draft.checkStamp = null;
    assert.match(canPublish(draft).reason, /does not invent a pass/);
  });
  it("requires both confirms", () => {
    const draft = readyDraft();
    draft.confirmNoLibraryWrite = false;
    assert.match(canPublish(draft).reason, /Both confirms/);
  });
  it("keeps a ready draft in this app without a library write", () => {
    const kept = markKept(readyDraft());
    assert.equal(kept.libraryWrite, false);
    assert.equal(canPublish(kept).ok, true);
  });
});

describe("quality marks", () => {
  function mark(id: string, draft: DeskDraft = DRIVING_AGE_PROOF) {
    const found = grade(draft).find((item) => item.id === id);
    if (!found) throw new Error(`missing mark ${id}`);
    return found;
  }

  it("reads the Driving Age record: 0 blockers, 3 gaps, margin 1.7, seven probes", () => {
    assert.equal(mark("blockers").status, "pass");
    assert.match(mark("blockers").detail, /0 blockers/);
    assert.equal(mark("gaps").status, "gap");
    assert.match(mark("gaps").detail, /3 gaps/);
    assert.equal(mark("balance").status, "pass");
    assert.match(mark("balance").detail, /1\.7%/);
    for (const id of ["P1", "P2", "P3", "P4", "P6", "P7"]) {
      assert.equal(mark(id).status, "pass");
      assert.match(mark(id).detail, /PASS on 2026-09-18/);
    }
    assert.equal(mark("P5").status, "pass");
    assert.match(mark("P5").detail, /PASS_DISCLOSED/);
    const score = tally(grade(DRIVING_AGE_PROOF));
    assert.equal(score.qaRecordPasses, true);
    assert.equal(score.verified, false);
    assert.equal(score.libraryPublish, false);
    assert.equal(score.gap, 1);
  });

  it("does not mark unsplit Tier 1 rows or the library confirms as a pass", () => {
    for (const id of ["structure", "standards", "teaching", "consistency", "safety", "confirms"]) {
      assert.equal(mark(id).status, "not-measured");
    }
    assert.equal(mark("tier3").status, "not-yet");
    assert.match(mark("tier3").detail, /not verified/);
  });

  it("treats a missing probe and a FAIL as not a pass", () => {
    const draft = readyDraft();
    draft.check = { ...draft.check!, marginPct: 1.7 };
    draft.probes = {
      asOf: "2026-11-26",
      P1: "PASS",
      P2: "PASS",
      P3: "FAIL",
      P4: null,
      P5: "PASS_DISCLOSED",
      P6: "PASS",
      P7: "PASS",
      classroomRunFiled: false,
    };
    draft.checkStamp = contentStamp(draft);
    assert.equal(mark("P3", draft).status, "not-yet");
    assert.equal(mark("P4", draft).status, "not-measured");
    assert.equal(tally(grade(draft)).qaRecordPasses, false);
  });

  it("marks a margin over 20% as not yet", () => {
    const draft = readyDraft();
    draft.check = { ...draft.check!, marginPct: 21 };
    draft.checkStamp = contentStamp(draft);
    assert.equal(mark("balance", draft).status, "not-yet");
    assert.equal(tally(grade(draft)).qaRecordPasses, false);
  });

  it("does not grade a stale probe or a stale margin", () => {
    const edited = { ...DRIVING_AGE_PROOF, readOnly: false, hook: DRIVING_AGE_PROOF.hook + " She waits." };
    assert.equal(mark("balance", edited).status, "not-measured");
    assert.equal(mark("P1", edited).status, "not-measured");
    assert.equal(mark("blockers", edited).status, "not-measured");
    assert.equal(tally(grade(edited)).qaRecordPasses, false);
  });

  it("does not let an empty draft pass", () => {
    const score = tally(grade(blankDraft("draft-new")));
    assert.equal(mark("evidence", blankDraft("draft-new")).status, "not-yet");
    assert.equal(mark("P1", blankDraft("draft-new")).status, "not-measured");
    assert.equal(score.qaRecordPasses, false);
    assert.equal(score.verified, false);
  });
});

describe("where the case is", () => {
  it("names the three Driving Age gaps and keeps both check totals", () => {
    assert.deepEqual(
      DRIVING_AGE_FINDINGS.map((finding) => finding.id),
      ["T1-10", "T1-15", "T1-18"],
    );
    assert.equal(
      DRIVING_AGE_FINDINGS.every((finding) => finding.severity === "gap"),
      true,
    );
    assert.match(DRIVING_AGE_FINDINGS[0].fix, /does not ask for a fix/);
    assert.match(DRIVING_AGE_FINDINGS[1].fix, /does not give an edit/);
    assert.match(DRIVING_AGE_FINDINGS[0].plain, /brand-new skills is empty/);
    assert.match(DRIVING_AGE_FINDINGS[0].severityNote, /not a blocker/);
    assert.equal(DRIVING_AGE_RECORDS[0].checksRun, 24);
    assert.equal(DRIVING_AGE_RECORDS[1].checksRun, 33);
    assert.equal(DRIVING_AGE_RECORDS[0].blockers, 0);
    assert.equal(DRIVING_AGE_RECORDS[1].blockers, 0);
  });
  it("does not mark a chapter green when no stored check covers it", () => {
    const rows = chapterChecks();
    assert.deepEqual(
      rows.map((row) => row.label),
      ["Story", "Warm-up", "Dilemma", "Data", "Notebook", "Twist", "Coaching", "Math check"],
    );
    assert.equal(rows.some((row) => row.status === "pass"), false);
    assert.equal(rows.every((row) => row.status === "not-recorded"), true);
    const unknown = chapterChecks("no-such-case");
    assert.equal(unknown.some((row) => row.status === "pass"), false);
    assert.equal(unknown.every((row) => row.status === "not-recorded"), true);
  });

  it("grades Driving Age from the chapter rubric", () => {
    const rows = chapterChecks("driving-age");
    assert.deepEqual(
      rows.map((row) => row.label),
      ["Story", "Warm-up", "Dilemma", "Data", "Notebook", "Twist", "Coaching", "Math check"],
    );
    for (const row of rows) {
      assert.equal(row.status, "pass", `${row.label}: ${row.detail}`);
    }
    assert.match(rows.find((row) => row.id === "coaching")?.detail ?? "", /did not grade a live reply/);
  });

  it("does not pass math or a missing chapter when the evidence fails", () => {
    const wrongTotal = gradeChapters(drivingAgeEvidence({ premiumPerYear: 1 }));
    assert.notEqual(wrongTotal.find((row) => row.id === "math")?.status, "pass");
    const missingStory = gradeChapters(drivingAgeEvidence({ storyParas: [] }));
    assert.equal(missingStory.find((row) => row.id === "story")?.status, "not-recorded");
    const missingProbe = gradeChapters(drivingAgeEvidence({ probeP4: null }));
    assert.notEqual(missingProbe.find((row) => row.id === "twist")?.status, "pass");
  });

  it("leaves the classroom run as the open big item", () => {
    const steps = ladder(DRIVING_AGE_PROOF);
    assert.equal(steps.find((step) => step.id === "blockers")?.state, "done");
    assert.equal(steps.find((step) => step.id === "probes")?.state, "done");
    assert.equal(openStep(steps)?.id, "verified");
  });

  it("lists ten library rows and leaves Driving Age out", () => {
    assert.equal(LIBRARY_BATCH.length, 10);
    assert.equal(LIBRARY_BATCH.some((row) => row.id === "driving-age"), false);
    assert.equal(LIBRARY_BATCH.every((row) => row.verified === false), true);
    assert.equal(LIBRARY_BATCH[0].id, "a-coachs-dilemma");
    assert.equal(LIBRARY_BATCH[0].blockers, 0);
    assert.equal(LIBRARY_BATCH[0].gaps, 5);
  });

  it("keeps the two intake records apart and does not pass a missing probe", () => {
    const coach = libraryProof("a-coachs-dilemma");
    const acton = libraryProof("acton-survey");
    assert.ok(coach && acton);
    assert.deepEqual(
      coach.records.map((record) => record.gaps),
      [5, 3],
    );
    assert.deepEqual(
      acton.records.map((record) => record.gaps),
      [7, 1],
    );
    assert.equal(coach.draft.check?.marginPct, null);
    assert.equal(acton.draft.check?.marginPct, null);
    assert.equal(acton.draft.probes?.P7, null);
    assert.equal(acton.draft.probes?.P1, "PASS");
    assert.equal(openStep(ladder(coach.draft))?.id, "verified");
    assert.equal(hasDrivingAgeFormat("a-coachs-dilemma"), true);
    assert.equal(hasDrivingAgeFormat("acton-survey"), false);
    assert.equal(openStep(ladder(acton.draft))?.id, "format");
    const silent = coachChapterChecks({ clipNames: [], animated: false });
    assert.equal(silent.find((row) => row.id === "story")?.status, "gap");
    assert.match(silent.find((row) => row.id === "story")?.detail ?? "", /Narration is missing/);
    const ready = coachChapterChecks({
      clipNames: ["overview-0.mp3", "overview-1.mp3", "overview-2.mp3", "overview-3.mp3"],
      animated: true,
    });
    assert.equal(ready.find((row) => row.id === "story")?.status, "pass");
    assert.equal(ready.find((row) => row.id === "data")?.status, "pass");
    assert.equal(ready.find((row) => row.id === "dilemma")?.status, "pass");
    assert.equal(ready.find((row) => row.id === "notebook")?.status, "pass");
    assert.equal(ready.find((row) => row.id === "twist")?.status, "gap");
    assert.equal(missingCoachFigures(coachDataText()).length, 0);
    assert.deepEqual(missingCoachFigures(coachDataText().replaceAll("94.7", "")), ["94.7"]);
    const coachPage = readFileSync(new URL("../src/pages/case/CoachWork.tsx", import.meta.url), "utf8");
    const dataPage = readFileSync(new URL("../src/pages/case/CoachData.tsx", import.meta.url), "utf8");
    assert.match(coachPage, /Play the twist/);
    assert.match(dataPage, /BarChart/);
    assert.equal(COACH_SURFACE.dataTable, true);
    const built = coachChapterChecks({
      clipNames: [
        "overview-0.mp3",
        "overview-1.mp3",
        "overview-2.mp3",
        "overview-3.mp3",
        "twist-0.mp3",
        "twist-1.mp3",
        "twist-2.mp3",
      ],
      animated: true,
      surface: {
        dilemmaCards: true,
        dataTable: true,
        dataChart: true,
        notebookSteps: true,
        notebookVisual: true,
        twistFilm: true,
      },
    });
    assert.equal(built.find((row) => row.id === "dilemma")?.status, "pass");
    assert.equal(built.find((row) => row.id === "twist")?.status, "pass");
    const checklist = intakeChecklist({
      caseId: "a-coachs-dilemma",
      formatBuilt: true,
      beats: 4,
      clipNames: [],
      animated: true,
      chapters: silent,
      uat: null,
    });
    assert.equal(checklist.find((row) => row.id === "narration")?.status, "gap");
    assert.equal(checklist.find((row) => row.id === "presentation")?.status, "not-recorded");
    assert.equal(checklist.find((row) => row.id === "film")?.status, "not-recorded");
    assert.equal(checklist.find((row) => row.id === "uat")?.status, "gap");
    const scenes = readFileSync(new URL("../src/components/film/scenes.tsx", import.meta.url), "utf8");
    const css = readFileSync(new URL("../src/components/StoryFilm.module.css", import.meta.url), "utf8");
    for (const name of COACH_MOTION) {
      assert.match(scenes, new RegExp(name));
      assert.match(css, new RegExp(name));
    }
    for (let index = 0; index < 4; index += 1) {
      const file = new URL(`../public/audio/a-coachs-dilemma/overview-${index}.mp3`, import.meta.url);
      const bytes = readFileSync(file);
      assert.ok(bytes.length > 800, `overview-${index}.mp3 is ${bytes.length} bytes`);
    }
    for (let index = 0; index < 3; index += 1) {
      const file = new URL(`../public/audio/a-coachs-dilemma/twist-${index}.mp3`, import.meta.url);
      const bytes = readFileSync(file);
      assert.ok(bytes.length > 800, `twist-${index}.mp3 is ${bytes.length} bytes`);
    }
    const atc = libraryProof("air-traffic-controller");
    assert.ok(atc);
    assert.deepEqual(
      atc.records.map((record) => record.gaps),
      [9, 2],
    );
    assert.equal(atc.draft.check?.marginPct, 5.6);
    assert.equal(atc.draft.check?.marginAsOf, "2026-08-17");
    assert.equal(atc.draft.probes?.P7, null);
    assert.equal(atc.draft.probes?.P5, "PASS_DISCLOSED");
    assert.equal(hasDrivingAgeFormat("air-traffic-controller"), true);
    assert.equal(openStep(ladder(atc.draft))?.id, "probes");
    assert.equal(missingAtcFigures(atcDataText()).length, 0);
    assert.deepEqual(atcPresentationGaps(), []);
    assert.deepEqual(missingAtcFigures(atcDataText().replaceAll("1,214", "")), ["1,214"]);
    const atcReady = atcChapterChecks({
      clipNames: ["overview-0.mp3", "overview-1.mp3", "overview-2.mp3", "overview-3.mp3", "twist-0.mp3", "twist-1.mp3"],
      animated: true,
    });
    for (const id of ["story", "warmup", "dilemma", "data", "notebook", "twist", "coaching", "math"] as const) {
      assert.equal(atcReady.find((row) => row.id === id)?.status, "pass", id);
    }
    const atcIntake = intakeChecklist({
      caseId: "air-traffic-controller",
      formatBuilt: true,
      beats: 4,
      clipNames: ["overview-0.mp3", "overview-1.mp3", "overview-2.mp3", "overview-3.mp3"],
      animated: true,
      chapters: atcReady,
      uat: null,
      presentation: "pass",
      film: "pass",
    });
    assert.equal(atcIntake.find((row) => row.id === "presentation")?.status, "pass");
    assert.equal(atcIntake.find((row) => row.id === "film")?.status, "pass");
    assert.equal(atcTwistGaps(atcTwistText()).length, 0);
    assert.ok(atcTwistGaps(atcTwistText().replace("sfo-airport.jpg", "")).length > 0);
    const atcPage = readFileSync(new URL("../src/pages/case/AtcWork.tsx", import.meta.url), "utf8");
    const atcData = readFileSync(new URL("../src/pages/case/AtcData.tsx", import.meta.url), "utf8");
    assert.match(atcPage, /Play the twist/);
    assert.match(atcData, /styles\.table/);
    assert.match(atcData, /<img /);
    assert.match(atcData, /<Term/);
    const figures = readFileSync(new URL("../src/components/film/atcFigures.tsx", import.meta.url), "utf8");
    assert.equal(atcFigureGaps(atcFigureText()).length, 0);
    assert.equal(atcEngagementGaps(atcFigureText()).length, 0);
    assert.equal(atcPlaceGaps(atcFigureText()).length, 0);
    assert.ok(atcPlaceGaps(atcFigureText().replace("kahului-airport.jpg", "")).length > 0);
    assert.ok((figures.match(/ATC_PLACE_LINES\[/g) || []).length >= 12);
    assert.ok((figures.match(/ATC_TWIST_LINES\[/g) || []).length >= 10);
    assert.ok(atcEngagementGaps(atcFigureText().replace("Desirae", "")).length > 0);
    assert.ok((figures.match(/ATC_FIGURE_LINES\[/g) || []).length >= 8);
    assert.doesNotMatch(atcFigureText(), /933\.2/);
    assert.doesNotMatch(figures.split("function Call")[1] ?? "", /Beat \d|notebook work/);
    for (let index = 0; index < 4; index += 1) {
      const file = new URL(`../public/audio/air-traffic-controller/overview-${index}.mp3`, import.meta.url);
      const bytes = readFileSync(file);
      assert.ok(bytes.length > 800, `atc overview-${index}.mp3 is ${bytes.length} bytes`);
    }
    for (let index = 0; index < 2; index += 1) {
      const file = new URL(`../public/audio/air-traffic-controller/twist-${index}.mp3`, import.meta.url);
      const bytes = readFileSync(file);
      assert.ok(bytes.length > 800, `atc twist-${index}.mp3 is ${bytes.length} bytes`);
    }
    assert.equal(chapterChecks("acton-survey").every((row) => row.status === "not-recorded"), true);
    assert.equal(chapterChecks("a-coachs-dilemma").some((row) => row.status === "pass"), false);
  });

  it("grades format against the Driving Age steps and does not pass a library page", () => {
    const match = gradeFormat([...DRIVING_AGE_STEPS]);
    assert.equal(match.status, "pass");
    const swapped = gradeFormat(["Warm-up", "Story", "Dilemma", "Data", "Notebook", "Twist", "Submit"]);
    assert.equal(swapped.status, "gap");
    const html = readFileSync(
      "/Users/manan/Documents/Claude/Projects/Math Builder/cases/a-coachs-dilemma/published/A Coach's Dilemma - Interactive.html",
      "utf8",
    );
    const found = tabsFromPublishedHtml(html);
    const grade = gradeFormat(found);
    assert.equal(grade.status, "gap");
    assert.deepEqual(grade.missing, ["Story", "Warm-up", "Dilemma", "Data", "Notebook", "Submit"]);
    assert.equal(grade.extra.includes("Overview"), true);
    const chapters = chaptersForFormat(grade);
    assert.equal(chapters.some((row) => row.status === "pass"), false);
    assert.equal(chapters.find((row) => row.id === "story")?.status, "gap");
    assert.equal(chapters.find((row) => row.id === "twist")?.status, "gap");
    assert.match(chapters.find((row) => row.id === "story")?.detail ?? "", /format check has the full list/);
    assert.match(chapters.find((row) => row.id === "twist")?.detail ?? "", /Twist step/);
    const blank = chaptersForFormat(gradeFormat(null));
    assert.equal(blank.every((row) => row.status === "not-recorded"), true);
  });

  it("puts an unsigned case in waiting and a yes in signed off", () => {
    const cases = [
      { id: "driving-age", title: "Driving Age", openLabel: "Verified" },
      { id: "acton-survey", title: "Acton Survey", openLabel: "Tier 2 probes" },
    ];
    const groups = splitDesk(cases, { "driving-age": "yes", "acton-survey": "unset" });
    assert.deepEqual(groups.signed.map((row) => row.id), ["driving-age"]);
    assert.deepEqual(groups.waiting.map((row) => row.id), ["acton-survey"]);
    const notYet = splitDesk(cases, { "driving-age": "not-yet", "acton-survey": "unset" });
    assert.deepEqual(notYet.waiting.map((row) => row.id), ["driving-age", "acton-survey"]);
  });
});

describe("human review", () => {
  it("does not treat an unset sign-off as reviewed", () => {
    const review = blankReview("driving-age");
    review.questions = "What about the warm-up?";
    assert.equal(reviewReady(review), false);
  });
  it("accepts yes with an empty questions box", () => {
    const review = blankReview("driving-age");
    review.answer = "yes";
    assert.equal(reviewReady(review), true);
  });
});

describe("end to end", () => {
  it("walks a new draft across all five screens and stops before a library write", () => {
    const draft = blankDraft("draft-e2e");
    const seen: string[] = [];
    for (const screen of ["hook", "choice", "numbers", "check", "publish"] as const) {
      seen.push(screen);
      assert.ok(screenIssues(screen, draft).length > 0);
    }
    assert.deepEqual(seen, ["hook", "choice", "numbers", "check", "publish"]);
    assert.equal(canPublish(draft).ok, false);
    assert.equal(draft.libraryWrite, false);
  });
  it("walks the Driving Age proof across all five screens without a library write", () => {
    const proof = DRIVING_AGE_PROOF;
    assert.deepEqual(screenIssues("hook", proof), []);
    assert.deepEqual(screenIssues("choice", proof), []);
    assert.deepEqual(screenIssues("numbers", proof), []);
    assert.deepEqual(screenIssues("check", proof), []);
    assert.equal(canPublish(proof).ok, false);
    assert.equal(proof.libraryWrite, false);
    assert.equal(proof.readOnly, true);
  });
});
