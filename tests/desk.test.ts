import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { DRIVING_AGE_PROOF } from "../src/desk/drivingAgeProof.ts";
import { chapterChecks } from "../src/desk/chapterChecks.ts";
import { atcChapterChecks } from "../src/desk/atcChapters.ts";
import { COACH_SURFACE, coachChapterChecks } from "../src/desk/coachChapters.ts";
import { atcEngagementGaps, atcFigureGaps, atcFigureText, atcPlaceGaps, atcTwistGaps, atcTwistText } from "../src/components/film/atcFigures.tsx";
import { atcDataText, atcPresentationGaps, missingAtcFigures } from "../src/data/atcCase.ts";
import { actonPhotoFilmGaps } from "../src/data/actonFilm.ts";
import {
  codebreakerFilmText,
  codebreakerOverviewFilmGaps,
  codebreakerPhotoFilmGaps,
  codebreakerTwistFilmGaps,
} from "../src/data/codebreakerFilm.ts";
import { codebreakerPresentationGaps } from "../src/data/codebreakerCase.ts";
import { coachDataText, missingCoachFigures } from "../src/data/coachCase.ts";
import { hasDrivingAgeFormat } from "../src/desk/builtFormat.ts";
import { actonChapterChecks } from "../src/desk/actonChapters.ts";
import { CODEBREAKER_SURFACE, codebreakerChapterChecks } from "../src/desk/codebreakerChapters.ts";
import { COLD_CHAIN_SURFACE, coldChainChapterChecks } from "../src/desk/coldChainChapters.ts";
import { NAVIGATION_SURFACE, navigationChapterChecks } from "../src/desk/navigationChapters.ts";
import { COLD_CHAIN_STORY, COLD_CHAIN_TWIST } from "../src/data/coldChainStory.ts";
import { NAVIGATION_STORY, NAVIGATION_TWIST } from "../src/data/navigationStory.ts";
import {
  coldChainFilmText,
  coldChainOverviewFilmGaps,
  coldChainPhotoFilmGaps,
  coldChainTwistFilmGaps,
} from "../src/data/coldChainFilm.ts";
import {
  navigationFilmText,
  navigationOverviewFilmGaps,
  navigationPhotoFilmGaps,
  navigationTwistFilmGaps,
} from "../src/data/navigationFilm.ts";
import { coldChainPresentationGaps } from "../src/data/coldChainCase.ts";
import { navigationPresentationGaps } from "../src/data/navigationCase.ts";
import { CODEBREAKER_STORY, CODEBREAKER_TWIST } from "../src/data/codebreakerStory.ts";
import { dilemmaContextMetric } from "../src/desk/caseMetrics.ts";
import { gradeDilemmaContext } from "../src/desk/dilemmaContext.ts";
import { dilemmaContextBundle } from "../src/desk/dilemmaContextBundles.ts";
import {
  PORT_BACKLOG_NEXT_QUEUE_IDS,
  PORT_BACKLOG_SHIPPED_IDS,
  PORT_QUEUE_META,
  portBacklogHref,
  portBacklogRows,
  portBacklogStatus,
} from "../src/desk/portBacklog.ts";
import { portDeskProof } from "../src/desk/portDeskProofs.ts";
import { isPortInProgressCaseId, isShippedCaseId, PORT_IN_PROGRESS, SHIPPED_CASES } from "../server/shippedCases.js";
import { CASES } from "../src/data/cases.ts";
import { evaluateCodebreaker, expectedD4, expectedD7 } from "../src/cases/codebreaker/model.ts";
import { intakeChecklist, intakeGapCount } from "../src/desk/intakeChecklist.ts";
import { uatWalk } from "../src/desk/uatWalk.ts";
import { opsGateRows } from "../src/desk/opsGate.ts";
import { COACH_MOTION } from "../src/desk/storyFilm.ts";
import {
  coachFilmText,
  coachOverviewFilmGaps,
  coachPhotoFilmGaps,
  coachTwistFilmGaps,
} from "../src/data/coachFilm.ts";
import {
  caseUsesPhotoFilmBar,
  photoFilmIntakeStatus,
  photoFilmGaps,
  UAT_STORY_FILM_WALK_BAR,
} from "../src/desk/caseStoryFilm.ts";
import { gradeChapters } from "../src/desk/chapterRubric.ts";
import { drivingAgeEvidence } from "../src/desk/drivingAgeChapterEvidence.ts";
import { DRIVING_AGE_FINDINGS, DRIVING_AGE_RECORDS } from "../src/desk/findings.ts";
import {
  DRIVING_AGE_STEPS,
  chaptersForFormat,
  gradeFormat,
  tabsFromPublishedHtml,
} from "../src/desk/formatCheck.ts";
import { blankReview, principalSignOffAllowed, reviewReady } from "../src/desk/humanReview.ts";
import { machineIntakeGapCount, storyBeatsForCase } from "../src/desk/machineIntake.ts";
import { listStoryAudio } from "../server/storyAudio.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LIBRARY_BATCH } from "../src/desk/libraryBatch.ts";
import { libraryProof } from "../src/desk/libraryProofs.ts";
import { splitDesk } from "../src/desk/deskQueue.ts";
import { mechanicalAtcP7 } from "../src/desk/atcP7.ts";
import { ATC_DESK_P7, deskP7Run } from "../src/desk/atcP7Record.ts";
import { ladder, openStep } from "../src/desk/place.ts";
import { probeTally } from "../src/desk/probeOverlay.ts";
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
import {
  SEVEN_CASE_DESK_IT_COUNTS,
  SEVEN_CASE_QA_IDS,
  sevenCaseTestTitle,
} from "../src/desk/sevenCaseQa.ts";
import { HERO_CASE_IDS, caseTermsFor, findCaseTerm } from "../src/data/caseTerms.ts";
import {
  REQUIRED_CASE_TERMS,
  allHeroTermHoverGaps,
  caseTermHoverGaps,
  caseTermHoverStatus,
} from "../src/desk/caseTermHovers.ts";
import { splitTermText } from "../src/components/termSplit.ts";
import { machineIntakeRows, presentationStatus } from "../src/desk/machineIntake.ts";

const DESK_TEST_FILES = ["tests/desk.test.ts"];

function countTaggedCaseTests(source: string, caseId: string): number {
  const re = new RegExp(`sevenCaseTestTitle\\(\"${caseId.replace(/-/g, "\\-")}\"`, "g");
  return (source.match(re) || []).length;
}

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
  it(sevenCaseTestTitle("driving-age", "accepts the Driving Age overview"), () => {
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
  it(sevenCaseTestTitle("driving-age", "accepts the Driving Age fork"), () => {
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
  it(sevenCaseTestTitle("driving-age", "keeps the Driving Age sources and the one assumption"), () => {
    const cited = DRIVING_AGE_PROOF.numbers.filter((row) => row.disposition === "cited");
    const assumptions = DRIVING_AGE_PROOF.numbers.filter((row) => row.disposition === "assumption");
    assert.equal(cited.length, 8);
    assert.equal(assumptions.length, 1);
    assert.equal(assumptions[0].value, "6000");
    assert.deepEqual(screenIssues("numbers", DRIVING_AGE_PROOF), []);
  });
});

describe("check", () => {
  it(sevenCaseTestTitle("driving-age", "shows the stored Driving Age result and not a class verification"), () => {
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
  it(sevenCaseTestTitle("driving-age", "marks the stored check stale after an edit and does not repair it"), () => {
    const edited = { ...DRIVING_AGE_PROOF, readOnly: false, hook: DRIVING_AGE_PROOF.hook + " She waits." };
    assert.equal(checkState(edited), "stale");
    assert.match(checkLines(edited)[0], /will not repair/);
  });
});

describe("publish", () => {
  it(sevenCaseTestTitle("driving-age", "refuses to write the Driving Age proof back"), () => {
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

  it(sevenCaseTestTitle("driving-age", "reads the Driving Age record: 0 blockers, 3 gaps, margin 1.7, seven probes"), () => {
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

  it(sevenCaseTestTitle("driving-age", "does not mark unsplit Tier 1 rows or the library confirms as a pass"), () => {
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

  it(sevenCaseTestTitle("driving-age", "does not grade a stale probe or a stale margin"), () => {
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
  it(sevenCaseTestTitle("driving-age", "names the three Driving Age gaps and keeps both check totals"), () => {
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

  it(sevenCaseTestTitle("driving-age", "grades Driving Age from the chapter rubric"), () => {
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

  it(sevenCaseTestTitle("driving-age", "does not pass math or a missing chapter when the evidence fails"), () => {
    const wrongTotal = gradeChapters(drivingAgeEvidence({ premiumPerYear: 1 }));
    assert.notEqual(wrongTotal.find((row) => row.id === "math")?.status, "pass");
    const missingStory = gradeChapters(drivingAgeEvidence({ storyParas: [] }));
    assert.equal(missingStory.find((row) => row.id === "story")?.status, "not-recorded");
    const missingProbe = gradeChapters(drivingAgeEvidence({ probeP4: null }));
    assert.notEqual(missingProbe.find((row) => row.id === "twist")?.status, "pass");
  });

  it(sevenCaseTestTitle("driving-age", "leaves the classroom run as the open big item"), () => {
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

  it("keeps separate library proof gap totals per case id", () => {
    const coach = libraryProof("a-coachs-dilemma");
    const acton = libraryProof("acton-survey");
    const codebreaker = libraryProof("codebreaker");
    assert.ok(coach && acton && codebreaker);
    assert.deepEqual(
      coach.records.map((record) => record.gaps),
      [5, 3],
    );
    assert.deepEqual(
      acton.records.map((record) => record.gaps),
      [7, 1],
    );
    assert.deepEqual(
      codebreaker.records.map((record) => record.gaps),
      [3, 1],
    );
    assert.equal(coach.draft.check?.marginPct, null);
    assert.equal(acton.draft.check?.marginPct, null);
    assert.equal(codebreaker.draft.check?.marginPct, 11.1);
  });

  it(sevenCaseTestTitle("a-coachs-dilemma", "library proof, chapters, film, and assets when built"), () => {
    const coach = libraryProof("a-coachs-dilemma");
    assert.ok(coach);
    assert.equal(openStep(ladder(coach.draft))?.id, "verified");
    assert.equal(hasDrivingAgeFormat("a-coachs-dilemma"), true);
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
    assert.match(coachPage, /CaseSubmitPanel/);
    assert.match(coachPage, /NotebookWorkflowBar/);
    assert.match(coachPage, /useNotebookDraft/);
    assert.match(coachPage, /\/api\/submit/);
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
    assert.equal(photoFilmIntakeStatus("a-coachs-dilemma").status, "pass");
    assert.deepEqual(photoFilmGaps("a-coachs-dilemma"), []);
    assert.equal(checklist.find((row) => row.id === "film")?.status, "pass");
    assert.equal(checklist.find((row) => row.id === "uat")?.status, "gap");
    const coachFigures = readFileSync(new URL("../src/components/film/coachFigures.tsx", import.meta.url), "utf8");
    const css = readFileSync(new URL("../src/components/StoryFilm.module.css", import.meta.url), "utf8");
    for (const name of COACH_MOTION) {
      assert.match(coachFigures, new RegExp(name));
      assert.match(css, new RegExp(name));
    }
    assert.deepEqual(coachPhotoFilmGaps(), []);
    assert.deepEqual(coachOverviewFilmGaps(coachFilmText()), []);
    assert.deepEqual(coachTwistFilmGaps(coachFilmText()), []);
    assert.match(
      readFileSync(new URL("../src/pages/case/CoachWork.tsx", import.meta.url), "utf8"),
      /film="coach-twist"/,
    );
    assert.ok(UAT_STORY_FILM_WALK_BAR.includes("coach-twist"));
    for (const file of ["film-locker-room.jpg", "film-arena-door.jpg", "kevin-mchale-2012.jpg", "staples-2015-playoffs.jpg"]) {
      const img = new URL(`../public/images/a-coachs-dilemma/${file}`, import.meta.url);
      assert.ok(readFileSync(img).length > 800, file);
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
    assert.equal(chapterChecks("a-coachs-dilemma").some((row) => row.status === "pass"), false);
  });

  it(sevenCaseTestTitle("air-traffic-controller", "library proof, chapters, presentation, and assets when built"), () => {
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
    assert.equal(deskP7Run("air-traffic-controller")?.verdict, "PASS");
    assert.equal(ATC_DESK_P7.asOf, "2026-12-18");
    assert.equal(ATC_DESK_P7.namedConcepts.length, 0);
    assert.equal(mechanicalAtcP7().status, "PASS");
    assert.deepEqual(probeTally(atc.draft), { recorded: 7, failed: 0, fails: 0 });
    assert.equal(openStep(ladder(atc.draft))?.id, "verified");
    assert.match(ladder(atc.draft).find((step) => step.id === "probes")?.detail ?? "", /7 of 7 recorded, 0 FAIL/);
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
    const atcOps = opsGateRows({
      caseId: "air-traffic-controller",
      studentRoute: true,
      inCatalog: true,
      studentSubmit: true,
    });
    assert.equal(atcOps.find((row) => row.id === "ops-shipped")?.status, "pass");
    const atcPage = readFileSync(new URL("../src/pages/case/AtcWork.tsx", import.meta.url), "utf8");
    const atcData = readFileSync(new URL("../src/pages/case/AtcData.tsx", import.meta.url), "utf8");
    assert.match(atcPage, /Play the twist/);
    assert.match(atcPage, /CaseSubmitPanel/);
    assert.match(atcPage, /NotebookWorkflowBar/);
    assert.match(atcPage, /useNotebookDraft/);
    assert.match(atcPage, /\/api\/submit/);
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
  });

  it(sevenCaseTestTitle("acton-survey", "library proof, photo film, narration assets, and desk P7"), () => {
    const acton = libraryProof("acton-survey");
    assert.ok(acton);
    assert.equal(acton.draft.probes?.P7, null);
    assert.equal(acton.draft.probes?.P1, "PASS");
    assert.equal(openStep(ladder(acton.draft))?.id, "verified");
    assert.equal(hasDrivingAgeFormat("acton-survey"), true);
    assert.equal(deskP7Run("acton-survey")?.verdict, "PASS");
    assert.equal(actonPhotoFilmGaps().length, 0);
    for (let index = 0; index < 8; index += 1) {
      const file = new URL(`../public/audio/acton-survey/overview-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `acton overview-${index}.mp3`);
    }
    for (let index = 0; index < 2; index += 1) {
      const file = new URL(`../public/audio/acton-survey/twist-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `acton twist-${index}.mp3`);
    }
  });

  it(sevenCaseTestTitle("driving-age", "grades format against the Driving Age steps and does not pass a library page"), () => {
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

  it(sevenCaseTestTitle("acton-survey", "dilemma context grades pass (MB2-11)"), () => {
    const acton = gradeDilemmaContext(dilemmaContextBundle("acton-survey"));
    assert.equal(acton.status, "pass");
    assert.equal(acton.gaps.length, 0);
    assert.equal(dilemmaContextMetric("acton-survey").value, "Pass");
    const actonDilemma = actonChapterChecks({
      clipNames: [],
      animated: false,
      surface: { dilemmaCards: true },
    }).find((row) => row.id === "dilemma");
    assert.equal(actonDilemma?.status, "pass");
    const broken = actonChapterChecks({
      clipNames: [],
      animated: false,
      surface: { dilemmaCards: false },
    }).find((row) => row.id === "dilemma");
    assert.equal(broken?.status, "gap");
    const intake = intakeChecklist({
      caseId: "acton-survey",
      formatBuilt: true,
      beats: 8,
      clipNames: [],
      animated: true,
      chapters: [],
      uat: null,
    });
    assert.equal(intake.find((row) => row.id === "dilemmaContext")?.status, "pass");
  });

  it(sevenCaseTestTitle("a-coachs-dilemma", "dilemma context grades pass (MB2-11)"), () => {
    const coach = gradeDilemmaContext(dilemmaContextBundle("a-coachs-dilemma"));
    assert.equal(coach.status, "pass");
    assert.equal(coach.gaps.length, 0);
    assert.equal(dilemmaContextMetric("a-coachs-dilemma").value, "Pass");
    const coachDilemma = coachChapterChecks({
      clipNames: [],
      animated: false,
      surface: { dilemmaCards: true },
    }).find((row) => row.id === "dilemma");
    assert.equal(coachDilemma?.status, "pass");
    const coachDilemmaThin = coachChapterChecks({
      clipNames: [],
      animated: false,
      surface: { dilemmaCards: false },
    }).find((row) => row.id === "dilemma");
    assert.equal(coachDilemmaThin?.status, "gap");
    const coachIntake = intakeChecklist({
      caseId: "a-coachs-dilemma",
      formatBuilt: true,
      beats: 4,
      clipNames: [],
      animated: true,
      chapters: [],
      uat: null,
    });
    assert.equal(coachIntake.find((row) => row.id === "dilemmaContext")?.status, "pass");
    assert.equal(coachIntake.find((row) => row.id === "presentation")?.status, "not-recorded");
  });

  it(sevenCaseTestTitle("air-traffic-controller", "dilemma context stays not-recorded until filed (MB2-11)"), () => {
    assert.equal(dilemmaContextMetric("air-traffic-controller").status, "not-recorded");
    const atcIntake = intakeChecklist({
      caseId: "air-traffic-controller",
      formatBuilt: true,
      beats: 4,
      clipNames: [],
      animated: true,
      chapters: [],
      uat: null,
    });
    assert.equal(atcIntake.find((row) => row.id === "dilemmaContext")?.status, "not-recorded");
  });

  it(sevenCaseTestTitle("codebreaker", "machine intake checklist when built (MB2-11)"), () => {
    const codebreakerCtx = gradeDilemmaContext(dilemmaContextBundle("codebreaker"));
    assert.equal(codebreakerCtx.status, "pass");
    assert.equal(codebreakerCtx.gaps.length, 0);
    assert.equal(dilemmaContextMetric("codebreaker").value, "Pass");
    assert.equal(isShippedCaseId("codebreaker"), true);
    assert.equal(CODEBREAKER_STORY.length, 6);
    assert.equal(CODEBREAKER_TWIST.length, 2);
    const codebreakerClips = [
      ...CODEBREAKER_STORY.map((_, index) => `overview-${index}.mp3`),
      ...CODEBREAKER_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
    const codebreakerChapters = codebreakerChapterChecks({ clipNames: [], animated: false });
    assert.equal(codebreakerChapters.find((row) => row.id === "dilemma")?.status, "pass");
    assert.equal(codebreakerChapters.find((row) => row.id === "coaching")?.status, "pass");
    assert.equal(codebreakerChapters.find((row) => row.id === "math")?.status, "pass");
    assert.equal(codebreakerChapters.find((row) => row.id === "data")?.status, "pass");
    assert.equal(codebreakerChapters.find((row) => row.id === "notebook")?.status, "pass");
    assert.equal(codebreakerChapters.find((row) => row.id === "warmup")?.status, "pass");
    assert.equal(codebreakerChapters.find((row) => row.id === "story")?.status, "gap");
    assert.match(codebreakerChapters.find((row) => row.id === "story")?.detail ?? "", /Narration is missing/);
    assert.equal(CODEBREAKER_SURFACE.dataTables, true);
    assert.deepEqual(codebreakerPhotoFilmGaps(), []);
    const codebreakerReady = codebreakerChapterChecks({ clipNames: codebreakerClips, animated: true });
    for (const id of ["story", "warmup", "dilemma", "data", "notebook", "twist", "coaching", "math"] as const) {
      assert.equal(codebreakerReady.find((row) => row.id === id)?.status, "pass", id);
    }
    assert.deepEqual(codebreakerPresentationGaps(), []);
    assert.deepEqual(codebreakerOverviewFilmGaps(codebreakerFilmText()), []);
    assert.deepEqual(codebreakerTwistFilmGaps(codebreakerFilmText()), []);
    assert.equal(photoFilmIntakeStatus("codebreaker").status, "pass");
    const codebreakerIntake = intakeChecklist({
      caseId: "codebreaker",
      formatBuilt: true,
      beats: CODEBREAKER_STORY.length,
      clipNames: codebreakerClips,
      animated: true,
      chapters: codebreakerReady,
      uat: uatWalk("codebreaker"),
      presentation: "pass",
    });
    assert.equal(codebreakerIntake.find((row) => row.id === "dilemmaContext")?.status, "pass");
    assert.equal(codebreakerIntake.find((row) => row.id === "format")?.status, "pass");
    assert.equal(codebreakerIntake.find((row) => row.id === "narration")?.status, "pass");
    assert.match(codebreakerIntake.find((row) => row.id === "narration")?.detail ?? "", /6 story beats have an mp3/);
    assert.equal(codebreakerIntake.find((row) => row.id === "animation")?.status, "pass");
    assert.equal(codebreakerIntake.find((row) => row.id === "presentation")?.status, "pass");
    assert.equal(codebreakerIntake.find((row) => row.id === "film")?.status, "pass");
    assert.equal(codebreakerIntake.find((row) => row.id === "chapters")?.status, "pass");
    assert.equal(codebreakerIntake.find((row) => row.id === "uat")?.status, "pass");
    const codebreakerPage = readFileSync(new URL("../src/pages/case/CodebreakerWork.tsx", import.meta.url), "utf8");
    assert.match(codebreakerPage, /film="codebreaker"/);
    assert.match(codebreakerPage, /film="codebreaker-twist"/);
    assert.match(codebreakerPage, /\/api\/submit/);
    assert.match(codebreakerPage, /CaseSubmitPanel/);
    assert.match(codebreakerPage, /NotebookWorkflowBar/);
    const cbFigures = readFileSync(new URL("../src/components/film/codebreakerFigures.tsx", import.meta.url), "utf8");
    for (const name of COACH_MOTION) {
      assert.match(cbFigures, new RegExp(name));
    }
    for (const file of ["park-bench.jpg", "zurich-lake-night.jpg", "berlin-brandenburg-gate.jpg", "enigma-wikimedia.jpg"]) {
      const img = new URL(`../public/images/codebreaker/${file}`, import.meta.url);
      assert.ok(readFileSync(img).length > 800, file);
    }
    for (let index = 0; index < CODEBREAKER_STORY.length; index += 1) {
      const file = new URL(`../public/audio/codebreaker/overview-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `codebreaker overview-${index}.mp3`);
    }
    for (let index = 0; index < CODEBREAKER_TWIST.length; index += 1) {
      const file = new URL(`../public/audio/codebreaker/twist-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `codebreaker twist-${index}.mp3`);
    }
  });

  it(sevenCaseTestTitle("cold-chain", "machine intake checklist when built (MB2-11)"), () => {
    const coldCtx = gradeDilemmaContext(dilemmaContextBundle("cold-chain"));
    assert.equal(coldCtx.status, "pass");
    assert.equal(isShippedCaseId("cold-chain"), true);
    const coldProof = libraryProof("cold-chain");
    assert.ok(coldProof);
    assert.equal(coldProof.draft.check?.marginPct, 17.1);
    assert.equal(coldProof.draft.probes?.P7, null);
    assert.equal(deskP7Run("cold-chain")?.verdict, "PASS");
    assert.deepEqual(probeTally(coldProof.draft), { recorded: 7, failed: 0, fails: 0 });
    assert.equal(openStep(ladder(coldProof.draft))?.id, "verified");
    assert.equal(openStep(ladder(coldProof.draft))?.label, "Verified");
    assert.deepEqual(coldChainPhotoFilmGaps(), []);
    assert.equal(COLD_CHAIN_SURFACE.dataTables, true);

    const coldClips = [
      ...COLD_CHAIN_STORY.map((_, index) => `overview-${index}.mp3`),
      ...COLD_CHAIN_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
    const coldChapters = coldChainChapterChecks({ clipNames: [], animated: false });
    assert.equal(coldChapters.find((row) => row.id === "story")?.status, "gap");
    const coldReady = coldChainChapterChecks({ clipNames: coldClips, animated: true });
    for (const id of ["story", "warmup", "dilemma", "data", "notebook", "twist", "coaching", "math"] as const) {
      assert.equal(coldReady.find((row) => row.id === id)?.status, "pass", `cold-chain ${id}`);
    }
    assert.deepEqual(coldChainPresentationGaps(), []);
    assert.deepEqual(coldChainOverviewFilmGaps(coldChainFilmText()), []);
    assert.deepEqual(coldChainTwistFilmGaps(coldChainFilmText()), []);
    assert.equal(photoFilmIntakeStatus("cold-chain").status, "pass");
    const coldIntakeBefore = intakeChecklist({
      caseId: "cold-chain",
      formatBuilt: true,
      beats: 1,
      clipNames: [],
      animated: false,
      chapters: coldChapters,
      uat: null,
      presentation: "gap",
    });
    assert.equal(intakeGapCount(coldIntakeBefore), 5);
    const coldIntake = intakeChecklist({
      caseId: "cold-chain",
      formatBuilt: true,
      beats: COLD_CHAIN_STORY.length,
      clipNames: coldClips,
      animated: true,
      chapters: coldReady,
      uat: uatWalk("cold-chain"),
      presentation: "pass",
    });
    assert.equal(intakeGapCount(coldIntake), 0);
    assert.equal(coldIntake.find((row) => row.id === "narration")?.status, "pass");
    assert.equal(coldIntake.find((row) => row.id === "chapters")?.status, "pass");
    const coldPage = readFileSync(new URL("../src/pages/case/ColdChainWork.tsx", import.meta.url), "utf8");
    assert.match(coldPage, /film="cold-chain"/);
    assert.match(coldPage, /clip="overview"/);
    assert.match(coldPage, /film="cold-chain-twist"/);
    assert.match(coldPage, /clip="twist"/);
    assert.match(coldPage, /\/api\/submit/);
    assert.match(coldPage, /CaseSubmitPanel/);
    assert.match(coldPage, /NotebookWorkflowBar/);
    const ccFigures = readFileSync(new URL("../src/components/film/coldChainFigures.tsx", import.meta.url), "utf8");
    for (const name of COACH_MOTION) {
      assert.match(ccFigures, new RegExp(name));
    }
    for (const file of [
      "generator-diesel.jpg",
      "vaccine-fridge.jpg",
      "rainy-mud-road.jpg",
      "cold-box-carriers.jpg",
      "truck-dirt-road.jpg",
      "truck-yard-lorries.jpg",
      "flooded-bridge.jpg",
      "measles-ethiopia.jpg",
      "temperature-logger.jpg",
      "boda-boda-move.jpg",
    ]) {
      const img = new URL(`../public/images/cold-chain/${file}`, import.meta.url);
      assert.ok(readFileSync(img).length > 800, file);
    }
    const ccFilmTs = readFileSync(new URL("../src/data/coldChainFilm.ts", import.meta.url), "utf8");
    assert.match(ccFilmTs, /COLD_CHAIN_BEAT_PHOTO_SRCS/);
    assert.match(ccFilmTs, /beatPhotoFilmReuseGaps/);
    for (let index = 0; index < COLD_CHAIN_STORY.length; index += 1) {
      const file = new URL(`../public/audio/cold-chain/overview-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `cold-chain overview-${index}.mp3`);
    }
    for (let index = 0; index < COLD_CHAIN_TWIST.length; index += 1) {
      const file = new URL(`../public/audio/cold-chain/twist-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `cold-chain twist-${index}.mp3`);
    }
  });

  it(sevenCaseTestTitle("navigation", "machine intake checklist when built (MB2-11)"), () => {
    const navCtx = gradeDilemmaContext(dilemmaContextBundle("navigation"));
    assert.equal(navCtx.status, "pass");
    assert.equal(isShippedCaseId("navigation"), true);
    const navProof = libraryProof("navigation");
    assert.ok(navProof);
    assert.equal(navProof.draft.check?.marginPct, 18.15);
    assert.equal(navProof.draft.probes?.P7, null);
    assert.equal(deskP7Run("navigation")?.verdict, "PASS");
    assert.deepEqual(probeTally(navProof.draft), { recorded: 7, failed: 0, fails: 0 });
    assert.equal(openStep(ladder(navProof.draft))?.id, "verified");
    assert.deepEqual(navigationPhotoFilmGaps(), []);
    assert.equal(NAVIGATION_SURFACE.dataTables, true);

    const navClips = [
      ...NAVIGATION_STORY.map((_, index) => `overview-${index}.mp3`),
      ...NAVIGATION_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
    const navChapters = navigationChapterChecks({ clipNames: [], animated: false });
    assert.equal(navChapters.find((row) => row.id === "story")?.status, "gap");
    const navReady = navigationChapterChecks({ clipNames: navClips, animated: true });
    for (const id of ["story", "warmup", "dilemma", "data", "notebook", "twist", "coaching", "math"] as const) {
      assert.equal(navReady.find((row) => row.id === id)?.status, "pass", `navigation ${id}`);
    }
    assert.deepEqual(navigationPresentationGaps(), []);
    assert.deepEqual(navigationOverviewFilmGaps(navigationFilmText()), []);
    assert.deepEqual(navigationTwistFilmGaps(navigationFilmText()), []);
    assert.equal(photoFilmIntakeStatus("navigation").status, "pass");
    assert.equal(caseUsesPhotoFilmBar("navigation"), true);
    const navIntakeBefore = intakeChecklist({
      caseId: "navigation",
      formatBuilt: true,
      beats: 1,
      clipNames: [],
      animated: false,
      chapters: navChapters,
      uat: null,
      presentation: "gap",
    });
    assert.equal(intakeGapCount(navIntakeBefore), 5);
    const navIntake = intakeChecklist({
      caseId: "navigation",
      formatBuilt: true,
      beats: NAVIGATION_STORY.length,
      clipNames: navClips,
      animated: true,
      chapters: navReady,
      uat: uatWalk("navigation"),
      presentation: "pass",
    });
    assert.equal(intakeGapCount(navIntake), 0);
    assert.equal(navIntake.find((row) => row.id === "narration")?.status, "pass");
    const navPage = readFileSync(new URL("../src/pages/case/NavigationWork.tsx", import.meta.url), "utf8");
    assert.match(navPage, /film="navigation"/);
    assert.match(navPage, /film="navigation-twist"/);
    assert.match(navPage, /\/api\/submit/);
    assert.match(navPage, /CaseSubmitPanel/);
    assert.match(navPage, /NotebookWorkflowBar/);
    for (const file of [
      "taxi-curb-hail.jpg",
      "hospital-labor.jpg",
      "taxi-veteran-driver.jpg",
      "taxi-back-seat.jpg",
      "sunday-empty-street.jpg",
      "speed-limit-road.jpg",
      "route-nine-closed.jpg",
      "twist-detour-clock.jpg",
      "modus-route-map.jpg",
    ]) {
      const img = new URL(`../public/images/navigation/${file}`, import.meta.url);
      assert.ok(readFileSync(img).length > 800, file);
    }
    const navFilmTs = readFileSync(new URL("../src/data/navigationFilm.ts", import.meta.url), "utf8");
    assert.match(navFilmTs, /NAVIGATION_BEAT_PHOTO_SRCS/);
    assert.match(navFilmTs, /beatPhotoFilmReuseGaps/);
    for (let index = 0; index < NAVIGATION_STORY.length; index += 1) {
      const file = new URL(`../public/audio/navigation/overview-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `navigation overview-${index}.mp3`);
    }
    for (let index = 0; index < NAVIGATION_TWIST.length; index += 1) {
      const file = new URL(`../public/audio/navigation/twist-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `navigation twist-${index}.mp3`);
    }
  });

  it(sevenCaseTestTitle("driving-age", "desk queue moves yes sign-off to signed off"), () => {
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

  it(sevenCaseTestTitle("acton-survey", "desk queue keeps unset sign-off in waiting"), () => {
    const cases = [{ id: "acton-survey", title: "Acton Survey", openLabel: "Tier 2 probes" }];
    const groups = splitDesk(cases, { "acton-survey": "unset" });
    assert.deepEqual(groups.waiting.map((row) => row.id), ["acton-survey"]);
    assert.deepEqual(groups.signed.map((row) => row.id), []);
  });
});

describe("port backlog manifest", () => {
  it("lists eighteen registry ids and empty Phase 4 next queue", () => {
    assert.equal(PORT_BACKLOG_SHIPPED_IDS.length, 18);
    assert.deepEqual(PORT_BACKLOG_SHIPPED_IDS, [
      "driving-age",
      "air-traffic-controller",
      "a-coachs-dilemma",
      "acton-survey",
      "codebreaker",
      "cold-chain",
      "navigation",
      "robotics-engineer",
      "airplane-manufacturer",
      "electoral-college",
      "gerrymandering",
      "family-trip",
      "wildfire",
      "payroll-2-0",
      "nuclear-waste",
      "house-plans",
      "travel-planner",
      "cinema",
    ]);
    assert.equal(SHIPPED_CASES.length, 18);
    for (const row of SHIPPED_CASES) {
      assert.ok(CASES.some((c) => c.id === row.id), `Hero catalog meta missing for ${row.id}`);
    }
    assert.deepEqual(PORT_BACKLOG_NEXT_QUEUE_IDS, []);
    assert.equal(portBacklogStatus("robotics-engineer"), "in_registry");
    assert.equal(portBacklogStatus("robotics-engineer", 0), "awaiting_signoff");
    assert.equal(portBacklogStatus("robotics-engineer", 0, "unset"), "awaiting_signoff");
    assert.equal(portBacklogStatus("robotics-engineer", 0, "not-yet"), "awaiting_signoff");
    assert.equal(portBacklogStatus("robotics-engineer", 0, "yes"), "shipped");
    assert.equal(portBacklogStatus("robotics-engineer", 2, "yes"), "in_registry");
    assert.equal(PORT_IN_PROGRESS.length, 0);
    assert.equal(isPortInProgressCaseId("robotics-engineer"), false);
    assert.equal(isPortInProgressCaseId("payroll-2-0"), false);
    assert.equal(isShippedCaseId("payroll-2-0"), true);
    assert.equal(isShippedCaseId("cinema"), true);
    assert.equal(isShippedCaseId("robotics-engineer"), true);
  });

  it("port backlog rows reflect live machine QA when gap map provided", () => {
    const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    const gapMap: Record<string, number> = {};
    for (const id of PORT_BACKLOG_SHIPPED_IDS) {
      gapMap[id] = machineIntakeGapCount(id, listStoryAudio(repoRoot, id));
    }
    const unsignedRows = portBacklogRows(gapMap);
    for (const row of unsignedRows) {
      if (!SHIPPED_CASES.some((c) => c.id === row.id)) continue;
      if (gapMap[row.id] === 0) {
        assert.equal(
          row.status,
          "awaiting_signoff",
          `${row.id} should be Awaiting sign-off when intake is green and sign-off is not yes`,
        );
        assert.equal(row.machineQa, "Green", row.id);
      } else {
        assert.equal(row.status, "in_registry", `${row.id} should be In registry when intake has gaps`);
      }
    }
    const signed: Record<string, string> = {};
    for (const id of PORT_BACKLOG_SHIPPED_IDS) signed[id] = "yes";
    const signedRows = portBacklogRows(gapMap, signed);
    for (const row of signedRows) {
      if (!SHIPPED_CASES.some((c) => c.id === row.id)) continue;
      if (gapMap[row.id] === 0) {
        assert.equal(row.status, "shipped", `${row.id} should be Shipped when intake green and sign-off yes`);
      } else {
        assert.equal(row.status, "in_registry", `${row.id} should stay In registry when intake has gaps`);
      }
    }
  });

  it("PORT_QUEUE_META covers every backlog row with wave and nextAction", () => {
    const rows = portBacklogRows();
    assert.equal(rows.length, 18);
    for (const row of rows) {
      assert.ok(PORT_QUEUE_META[row.id], `missing PORT_QUEUE_META for ${row.id}`);
      assert.notEqual(row.wave, "", row.id);
      assert.notEqual(row.nextAction, "", row.id);
      assert.equal(row.wave, PORT_QUEUE_META[row.id].wave);
      assert.equal(row.nextAction, PORT_QUEUE_META[row.id].nextAction);
    }
    assert.equal(PORT_QUEUE_META["robotics-engineer"].wave, "5");
    assert.equal(PORT_QUEUE_META["airplane-manufacturer"].wave, "5");
    assert.equal(portBacklogStatus("airplane-manufacturer", 0), "awaiting_signoff");
    assert.equal(portBacklogStatus("airplane-manufacturer", 0, "yes"), "shipped");
    assert.match(PORT_QUEUE_META["robotics-engineer"].nextAction, /Pilot assign/i);
    assert.equal(portBacklogStatus("payroll-2-0"), "in_registry");
    assert.equal(portBacklogStatus("payroll-2-0", 0), "awaiting_signoff");
    assert.equal(portBacklogStatus("cinema", 0, "yes"), "shipped");
    assert.equal(portBacklogHref("payroll-2-0", "awaiting_signoff"), "/desk/library/payroll-2-0");
    assert.equal(portBacklogHref("robotics-engineer", "awaiting_signoff"), "/desk/library/robotics-engineer");
  });
});

describe("seven-case desk test manifest", () => {
  it("matches [case-id] it() title counts in sevenCaseQa.ts", () => {
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    const src = DESK_TEST_FILES.map((rel) => readFileSync(path.join(root, rel), "utf8")).join("\n");
    for (const id of SEVEN_CASE_QA_IDS) {
      const count = countTaggedCaseTests(src, id);
      assert.equal(count, SEVEN_CASE_DESK_IT_COUNTS[id], `${id}: manifest ${SEVEN_CASE_DESK_IT_COUNTS[id]}, found ${count}`);
    }
  });
});

const PORT_BUILT_CASES = [
  { id: "robotics-engineer", page: "RoboticsEngineerWork.tsx", film: "robotics-engineer" },
  { id: "airplane-manufacturer", page: "AirplaneManufacturerWork.tsx", film: "airplane-manufacturer" },
  { id: "electoral-college", page: "ElectoralCollegeWork.tsx", film: "electoral-college" },
  { id: "gerrymandering", page: "GerrymanderingWork.tsx", film: "gerrymandering" },
  { id: "family-trip", page: "FamilyTripWork.tsx", film: "family-trip" },
  { id: "wildfire", page: "WildfireWork.tsx", film: "wildfire" },
] as const;

function assertPortWorkBuilt(caseId: string, pageFile: string, film: string) {
  const page = readFileSync(new URL(`../src/pages/case/${pageFile}`, import.meta.url), "utf8");
  assert.match(page, /StoryVideo/);
  assert.match(page, new RegExp(`film="${film}"`));
  assert.match(page, new RegExp(`film="${film}-twist"`));
  assert.match(page, /\/api\/submit/);
  assert.match(page, /CaseSubmitPanel/);
  assert.match(page, /NotebookWorkflowBar/);
  assert.match(page, /useNotebookDraft/);
  assert.doesNotMatch(page, /Port in progress \(MB2-12\)/);
  assert.equal(hasDrivingAgeFormat(caseId), true);
  assert.equal(isShippedCaseId(caseId), true);
  assert.equal(isPortInProgressCaseId(caseId), false);
  assert.deepEqual(photoFilmGaps(caseId), []);
  assert.equal(photoFilmIntakeStatus(caseId).status, "pass");
  assert.equal(caseUsesPhotoFilmBar(caseId), true);
}

describe("robotics-engineer port build", () => {
  it(sevenCaseTestTitle("robotics-engineer", "dilemma context bundle passes MB2-11"), () => {
    const ctx = gradeDilemmaContext(dilemmaContextBundle("robotics-engineer"));
    assert.equal(ctx.status, "pass", ctx.detail);
    assert.ok(libraryProof("robotics-engineer"));
  });

  it(sevenCaseTestTitle("robotics-engineer", "machine intake checklist when built (MB2-11)"), () => {
    assertPortWorkBuilt("robotics-engineer", "RoboticsEngineerWork.tsx", "robotics-engineer");
    const fig = readFileSync(new URL("../src/components/film/portPhotoBeat.tsx", import.meta.url), "utf8");
    for (const name of COACH_MOTION) {
      assert.match(fig, new RegExp(name));
    }
  });
});

describe("Phase 3 port builds", () => {
  it(sevenCaseTestTitle("airplane-manufacturer", "machine intake checklist when built (MB2-11)"), () => {
    assertPortWorkBuilt("airplane-manufacturer", "AirplaneManufacturerWork.tsx", "airplane-manufacturer");
  });
  it(sevenCaseTestTitle("electoral-college", "machine intake checklist when built (MB2-11)"), () => {
    assertPortWorkBuilt("electoral-college", "ElectoralCollegeWork.tsx", "electoral-college");
  });
  it(sevenCaseTestTitle("gerrymandering", "machine intake checklist when built (MB2-11)"), () => {
    assertPortWorkBuilt("gerrymandering", "GerrymanderingWork.tsx", "gerrymandering");
  });
  it(sevenCaseTestTitle("family-trip", "machine intake checklist when built (MB2-11)"), () => {
    assertPortWorkBuilt("family-trip", "FamilyTripWork.tsx", "family-trip");
  });
  it(sevenCaseTestTitle("wildfire", "machine intake checklist when built (MB2-11)"), () => {
    assertPortWorkBuilt("wildfire", "WildfireWork.tsx", "wildfire");
  });
});

function assertBalanceBuilt(caseId: string, pageFile: string, film: string) {
  const page = readFileSync(new URL(`../src/pages/case/${pageFile}`, import.meta.url), "utf8");
  assert.match(page, /StoryVideo/);
  assert.match(page, new RegExp(`film="${film}"`));
  assert.match(page, new RegExp(`film="${film}-twist"`));
  assert.match(page, /\/api\/submit/);
  assert.match(page, /CaseSubmitPanel/);
  assert.match(page, /NotebookWorkflowBar/);
  assert.match(page, /useNotebookDraft/);
  assert.doesNotMatch(page, /Port in progress \(MB2-12\)/);
  assert.doesNotMatch(page, /not wired yet/);
  assert.doesNotMatch(page, /Wave 3\+/);
  assert.equal(isShippedCaseId(caseId), true);
  assert.equal(isPortInProgressCaseId(caseId), false);
  assert.equal(hasDrivingAgeFormat(caseId), true);
  assert.ok(libraryProof(caseId));
  const portProof = portDeskProof(caseId);
  assert.ok(portProof);
  assert.equal(portProof?.draft.probes, null);
  assert.deepEqual(probeTally(portProof!.draft), { recorded: 7, failed: 0, fails: 0 });
  assert.equal(checkState(portProof!.draft), "stored");
  const ctx = gradeDilemmaContext(dilemmaContextBundle(caseId));
  assert.equal(ctx.status, "pass", ctx.detail);
  assert.equal(portBacklogStatus(caseId), "in_registry");
  assert.equal(portBacklogStatus(caseId, 0, "yes"), "shipped");
  assert.deepEqual(photoFilmGaps(caseId), []);
  assert.equal(photoFilmIntakeStatus(caseId).status, "pass");
  assert.equal(caseUsesPhotoFilmBar(caseId), true);
  assert.ok(storyBeatsForCase(caseId) > 0);
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const clips = listStoryAudio(repoRoot, caseId);
  assert.equal(machineIntakeGapCount(caseId, clips), 0, `${caseId} machine intake should be green`);
  assert.equal(portBacklogStatus(caseId, 0), "awaiting_signoff");
}

describe("Phase 4 balance builds", () => {
  it(sevenCaseTestTitle("payroll-2-0", "Wave 5 shipped after principal sign-off"), () => {
    assertBalanceBuilt("payroll-2-0", "Payroll20Work.tsx", "payroll-2-0");
  });
  it(sevenCaseTestTitle("nuclear-waste", "Wave 5 shipped after principal sign-off"), () => {
    assertBalanceBuilt("nuclear-waste", "NuclearWasteWork.tsx", "nuclear-waste");
  });
  it(sevenCaseTestTitle("house-plans", "Wave 5 shipped after principal sign-off"), () => {
    assertBalanceBuilt("house-plans", "HousePlansWork.tsx", "house-plans");
  });
  it(sevenCaseTestTitle("travel-planner", "Wave 5 shipped after principal sign-off"), () => {
    assertBalanceBuilt("travel-planner", "TravelPlannerWork.tsx", "travel-planner");
  });
  it(sevenCaseTestTitle("cinema", "Wave 5 shipped after principal sign-off"), () => {
    assertBalanceBuilt("cinema", "CinemaWork.tsx", "cinema");
  });
});

describe("codebreaker model", () => {
  it(sevenCaseTestTitle("codebreaker", "matches corpus derived totals"), () => {
    const ev = evaluateCodebreaker();
    assert.equal(expectedD4().totalA, 120);
    assert.equal(expectedD4().totalB, 50);
    assert.equal(expectedD7().marginPct, 11.1);
    assert.ok(ev.probZeroB > ev.probZeroA);
  });
});

describe("desk intake UI path (D-072)", () => {
  it("counts port-case story beats via machineIntake (not scaffold zero)", () => {
    assert.equal(storyBeatsForCase("robotics-engineer"), 5);
    assert.ok(storyBeatsForCase("wildfire") > 0);
  });
});

describe("machine intake gate (MB2-14, D-056)", () => {
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

  function assertMachineIntakeGreen(caseId: (typeof SEVEN_CASE_QA_IDS)[number]) {
    const clips = listStoryAudio(repoRoot, caseId);
    const gaps = machineIntakeGapCount(caseId, clips);
    assert.equal(gaps, 0, `${caseId} should have machine intake green before principal sign-off`);
    assert.equal(principalSignOffAllowed(gaps), true, caseId);
  }

  it(sevenCaseTestTitle("driving-age", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("driving-age");
  });
  it(sevenCaseTestTitle("air-traffic-controller", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("air-traffic-controller");
  });
  it(sevenCaseTestTitle("a-coachs-dilemma", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("a-coachs-dilemma");
  });
  it(sevenCaseTestTitle("acton-survey", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("acton-survey");
  });
  it(sevenCaseTestTitle("codebreaker", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("codebreaker");
  });
  it(sevenCaseTestTitle("cold-chain", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("cold-chain");
  });
  it(sevenCaseTestTitle("navigation", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("navigation");
  });
  it(sevenCaseTestTitle("robotics-engineer", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("robotics-engineer");
  });
  it(sevenCaseTestTitle("airplane-manufacturer", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("airplane-manufacturer");
  });
  it(sevenCaseTestTitle("electoral-college", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("electoral-college");
  });
  it(sevenCaseTestTitle("gerrymandering", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("gerrymandering");
  });
  it(sevenCaseTestTitle("family-trip", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("family-trip");
  });
  it(sevenCaseTestTitle("wildfire", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("wildfire");
  });
  it(sevenCaseTestTitle("payroll-2-0", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("payroll-2-0");
  });
  it(sevenCaseTestTitle("nuclear-waste", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("nuclear-waste");
  });
  it(sevenCaseTestTitle("house-plans", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("house-plans");
  });
  it(sevenCaseTestTitle("travel-planner", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("travel-planner");
  });
  it(sevenCaseTestTitle("cinema", "machine intake is green when story audio is on disk"), () => {
    assertMachineIntakeGreen("cinema");
  });
});

describe("human review", () => {
  it("blocks principal sign-off when machine intake has gaps", () => {
    assert.equal(principalSignOffAllowed(null), false);
    assert.equal(principalSignOffAllowed(3), false);
    assert.equal(principalSignOffAllowed(0), true);
  });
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

describe("case term hovers and hyperlinks", () => {
  const DATA_PAGES: Record<string, string> = {
    "driving-age": "src/pages/case/DataChapter.tsx",
    "air-traffic-controller": "src/pages/case/AtcData.tsx",
    "a-coachs-dilemma": "src/pages/case/CoachData.tsx",
    "acton-survey": "src/pages/case/ActonData.tsx",
    codebreaker: "src/pages/case/CodebreakerData.tsx",
    "cold-chain": "src/pages/case/ColdChainData.tsx",
    navigation: "src/pages/case/NavigationData.tsx",
    "robotics-engineer": "src/pages/case/RoboticsEngineerData.tsx",
    "airplane-manufacturer": "src/pages/case/AirplaneManufacturerData.tsx",
    "electoral-college": "src/pages/case/ElectoralCollegeData.tsx",
    gerrymandering: "src/pages/case/GerrymanderingData.tsx",
    "family-trip": "src/pages/case/FamilyTripData.tsx",
    wildfire: "src/pages/case/WildfireData.tsx",
    "payroll-2-0": "src/pages/case/Payroll20Data.tsx",
    "nuclear-waste": "src/pages/case/NuclearWasteData.tsx",
    "house-plans": "src/pages/case/HousePlansData.tsx",
    "travel-planner": "src/pages/case/TravelPlannerData.tsx",
    cinema: "src/pages/case/CinemaData.tsx",
  };

  it("fails when a required technical term lacks a hover definition or hyperlink", () => {
    assert.deepEqual(allHeroTermHoverGaps(), []);
    for (const caseId of HERO_CASE_IDS) {
      assert.equal(caseTermHoverStatus(caseId), "pass", caseId);
      assert.deepEqual(caseTermHoverGaps(caseId), [], caseId);
      for (const label of REQUIRED_CASE_TERMS[caseId] ?? []) {
        const term = findCaseTerm(caseId, label);
        assert.ok(term, `${caseId} missing ${label}`);
        assert.ok(term?.def?.trim(), `${caseId} ${label} has no hover definition`);
        assert.ok(term?.href?.startsWith("https://"), `${caseId} ${label} has no hyperlink`);
      }
      for (const term of caseTermsFor(caseId)) {
        assert.ok(term.def.trim(), `${caseId} ${term.label} has no hover definition`);
        assert.ok(term.href.startsWith("https://"), `${caseId} ${term.label} has no hyperlink`);
        if (term.named) assert.ok(term.href.startsWith("https://"), `${caseId} ${term.label} named term needs a hyperlink`);
      }
    }
  });

  it("requires Polsby-Popper hover and hyperlink on gerrymandering", () => {
    const polsby = findCaseTerm("gerrymandering", "Polsby-Popper");
    assert.ok(polsby?.def?.includes("compactness") || polsby?.def?.includes("4π"));
    assert.ok(polsby?.href?.startsWith("https://"));
    assert.equal(findCaseTerm("gerrymandering", "Polsby-Popper scores")?.label, "Polsby-Popper");
    const hits = splitTermText(
      "D2 — Measured perimeters (miles) and Polsby-Popper scores",
      caseTermsFor("gerrymandering"),
    );
    assert.ok(hits.some((part) => part.term?.label === "Polsby-Popper"));
    for (const label of ["Efficiency gap", "Packing", "Cracking", "Compactness"]) {
      const term = findCaseTerm("gerrymandering", label);
      assert.ok(term?.def?.trim(), label);
      assert.ok(term?.href?.startsWith("https://"), label);
    }
    const notebook = readFileSync(new URL("../src/pages/case/GerrymanderingNotebook.tsx", import.meta.url), "utf8");
    assert.match(notebook, /Polsby-Popper scores/);
    assert.match(notebook, /CaseTerms caseId="gerrymandering"/);
    assert.match(notebook, /CaseTermGlossary caseId="gerrymandering"/);
    const data = readFileSync(new URL("../src/pages/case/GerrymanderingData.tsx", import.meta.url), "utf8");
    assert.match(data, /CaseTermGlossary caseId="gerrymandering"/);
    assert.match(data, /packing and cracking/);
  });

  it("wires hover glossaries onto every Hero case data tab and records the intake row", () => {
    for (const caseId of HERO_CASE_IDS) {
      const page = readFileSync(new URL(`../${DATA_PAGES[caseId]}`, import.meta.url), "utf8");
      assert.match(page, new RegExp(`CaseTermGlossary caseId="${caseId}"`), caseId);
      const rows = machineIntakeRows(caseId, []);
      const hoverRow = rows.find((row) => row.id === "termHovers");
      assert.equal(hoverRow?.status, "pass", caseId);
      assert.equal(hoverRow?.label, "Hover and link technical terms");
    }
    assert.equal(presentationStatus("driving-age"), "not-recorded");
    assert.equal(presentationStatus("a-coachs-dilemma"), "not-recorded");
    const checklist = intakeChecklist({
      caseId: "gerrymandering",
      formatBuilt: true,
      beats: 1,
      clipNames: [],
      animated: true,
      chapters: [],
      uat: null,
    });
    assert.equal(checklist.find((row) => row.id === "termHovers")?.status, "pass");
  });

  it("keeps the Electoral College notebook method check on a three-state sample", () => {
    const notebook = readFileSync(new URL("../src/pages/case/ElectoralCollegeNotebook.tsx", import.meta.url), "utf8");
    assert.match(notebook, /Method check — break the problem down and solve it/);
    assert.match(notebook, /ELECTORAL_QA_SAMPLE_STATES/);
    assert.match(notebook, /Check named pieces/);
    assert.match(notebook, /Check sample half-days/);
    assert.match(notebook, /Check sample visit cost/);
    assert.match(notebook, /Check sample electoral votes gained/);
    assert.match(notebook, /Check sample running budget/);
    assert.doesNotMatch(notebook, /Check all 37 states/);
    assert.doesNotMatch(notebook, /all_hd_/);
    const data = readFileSync(new URL("../src/pages/case/ElectoralCollegeData.tsx", import.meta.url), "utf8");
    assert.match(data, /Optional reference — published D4 cost-efficiency table for all 37 contested states/);
  });

  it("does not hover ordinary English labels", () => {
    const ordinary = new Set(["table", "plan", "map", "cost", "time", "house", "family"]);
    for (const caseId of HERO_CASE_IDS) {
      for (const term of caseTermsFor(caseId)) {
        assert.equal(ordinary.has(term.label.toLowerCase()), false, `${caseId} ${term.label}`);
      }
    }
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
  it(sevenCaseTestTitle("driving-age", "walks the proof across all five screens without a library write"), () => {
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
