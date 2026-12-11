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
import { CODEBREAKER_STORY } from "../src/data/codebreakerStory.ts";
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
import { isShippedCaseId } from "../server/shippedCases.js";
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
import { machineIntakeGapCount } from "../src/desk/machineIntake.ts";
import { SHIPPED_CASES, PORT_IN_PROGRESS } from "../src/lib/shippedCases.ts";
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
    assert.equal(hasDrivingAgeFormat("acton-survey"), true);
    assert.equal(hasDrivingAgeFormat("codebreaker"), true);
    const codebreaker = libraryProof("codebreaker");
    assert.ok(codebreaker);
    assert.deepEqual(
      codebreaker.records.map((record) => record.gaps),
      [3, 1],
    );
    assert.equal(codebreaker.draft.check?.marginPct, 11.1);
    assert.equal(codebreaker.draft.probes?.P7, "PASS");
    assert.equal(openStep(ladder(acton.draft))?.id, "verified");
    assert.equal(deskP7Run("acton-survey")?.verdict, "PASS");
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
    assert.match(coachPage, /Submit this case/);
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
    assert.equal(deskP7Run("air-traffic-controller")?.verdict, "FAIL");
    assert.equal(ATC_DESK_P7.namedConcepts.length, 6);
    assert.equal(mechanicalAtcP7().status, "PASS");
    assert.deepEqual(probeTally(atc.draft), { recorded: 7, failed: 1, fails: 1 });
    assert.equal(openStep(ladder(atc.draft))?.id, "probes");
    assert.match(ladder(atc.draft).find((step) => step.id === "probes")?.detail ?? "", /7 of 7 recorded, 1 FAIL/);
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
    const coachOps = opsGateRows({
      caseId: "a-coachs-dilemma",
      studentRoute: true,
      inCatalog: true,
      studentSubmit: true,
    });
    assert.equal(coachOps.find((row) => row.id === "ops-shipped")?.status, "pass");
    const atcPage = readFileSync(new URL("../src/pages/case/AtcWork.tsx", import.meta.url), "utf8");
    const atcData = readFileSync(new URL("../src/pages/case/AtcData.tsx", import.meta.url), "utf8");
    assert.match(atcPage, /Play the twist/);
    assert.match(atcPage, /Submit this case/);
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
    assert.equal(actonPhotoFilmGaps().length, 0);
    for (let index = 0; index < 8; index += 1) {
      const file = new URL(`../public/audio/acton-survey/overview-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `acton overview-${index}.mp3`);
    }
    for (let index = 0; index < 2; index += 1) {
      const file = new URL(`../public/audio/acton-survey/twist-${index}.mp3`, import.meta.url);
      assert.ok(readFileSync(file).length > 800, `acton twist-${index}.mp3`);
    }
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

  it("grades dilemma context for future intake (MB2-11)", () => {
    const acton = gradeDilemmaContext(dilemmaContextBundle("acton-survey"));
    assert.equal(acton.status, "pass");
    assert.equal(acton.gaps.length, 0);
    const coach = gradeDilemmaContext(dilemmaContextBundle("a-coachs-dilemma"));
    assert.equal(coach.status, "pass");
    assert.equal(coach.gaps.length, 0);
    const codebreakerCtx = gradeDilemmaContext(dilemmaContextBundle("codebreaker"));
    assert.equal(codebreakerCtx.status, "pass");
    assert.equal(codebreakerCtx.gaps.length, 0);
    assert.equal(dilemmaContextMetric("codebreaker").value, "Pass");
    assert.equal(dilemmaContextMetric("acton-survey").value, "Pass");
    assert.equal(dilemmaContextMetric("a-coachs-dilemma").value, "Pass");
    assert.equal(dilemmaContextMetric("air-traffic-controller").status, "not-recorded");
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
    assert.match(codebreakerPage, /Submit to guide/);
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
    const coldCtx = gradeDilemmaContext(dilemmaContextBundle("cold-chain"));
    assert.equal(coldCtx.status, "pass");
    const navCtx = gradeDilemmaContext(dilemmaContextBundle("navigation"));
    assert.equal(navCtx.status, "pass");
    assert.equal(isShippedCaseId("cold-chain"), false);
    assert.equal(isShippedCaseId("navigation"), false);
    const coldProof = libraryProof("cold-chain");
    const navProof = libraryProof("navigation");
    assert.ok(coldProof && navProof);
    assert.equal(coldProof.draft.check?.marginPct, 17.1);
    assert.equal(navProof.draft.check?.marginPct, 18.15);
    assert.equal(coldProof.draft.probes?.P7, null);
    assert.equal(navProof.draft.probes?.P7, null);
    assert.deepEqual(probeTally(coldProof.draft), { recorded: 6, failed: 0, fails: 0 });
    assert.equal(openStep(ladder(coldProof.draft))?.id, "probes");
    assert.equal(openStep(ladder(coldProof.draft))?.label, "Tier 2 probes");
    assert.equal(openStep(ladder(navProof.draft))?.id, "probes");
    assert.deepEqual(coldChainPhotoFilmGaps(), []);
    assert.deepEqual(navigationPhotoFilmGaps(), []);
    assert.equal(COLD_CHAIN_SURFACE.dataTables, true);
    assert.equal(NAVIGATION_SURFACE.dataTables, true);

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
    assert.match(coldPage, /Submit to guide/);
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
    assert.equal(caseUsesPhotoFilmBar("cold-chain"), true);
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
    assert.match(navPage, /Submit to guide/);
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

describe("codebreaker model", () => {
  it("matches corpus derived totals", () => {
    const ev = evaluateCodebreaker();
    assert.equal(expectedD4().totalA, 120);
    assert.equal(expectedD4().totalB, 50);
    assert.equal(expectedD7().marginPct, 11.1);
    assert.ok(ev.probZeroB > ev.probZeroA);
  });
});

describe("machine intake gate (MB2-14, D-056)", () => {
  it("is green for shipped cases and ports in progress when audio on disk", () => {
    const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    for (const row of [...SHIPPED_CASES, ...PORT_IN_PROGRESS]) {
      const clips = listStoryAudio(repoRoot, row.id);
      const gaps = machineIntakeGapCount(row.id, clips);
      assert.equal(gaps, 0, `${row.id} should have machine intake green before principal sign-off`);
      assert.equal(principalSignOffAllowed(gaps), true, row.id);
    }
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
