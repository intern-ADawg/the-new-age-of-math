import test from "node:test";
import assert from "node:assert/strict";
import { shapeLearnerPathway, workSummary } from "../server/learnerPathway.js";

const learner = {
  clerk_user_id: "user_child",
  display_name: "Ada",
  email: "ada@example.com",
  weekly_goal: "Finish one case",
};

test("work summary keeps readable fields from saved work", () => {
  const text = workSummary({ pick_reason: "The bridge is shorter.", notebook: "D1 done" });
  assert.match(text, /pick_reason: The bridge is shorter/);
  assert.match(text, /notebook: D1 done/);
});

test("hero pathway keeps each submit and hides the draft rubric", () => {
  const record = shapeLearnerPathway({
    learner,
    assignments: [
      {
        case_id: "cold-chain",
        case_title: "Cold Chain",
        status: "revise",
        story: true,
        notebook: true,
        submitted: true,
        guide_note: "Show the sixty-second check again.",
        outcome: { version: 1, criteria: { K1: { level: "developing", evidence: "named the dose" } } },
        provisional_feedback: { version: 1, summary: "draft only" },
      },
    ],
    submissions: [
      {
        id: 1,
        case_id: "cold-chain",
        created_at: "2026-12-01T12:00:00.000Z",
        pick: "A",
        note: "First try",
        work: { notebook: "incomplete" },
        guide_note: "Add the time check.",
        outcome: { version: 1, criteria: { K1: { level: "not_yet", evidence: "missing" } } },
        review_status: "revise",
      },
      {
        id: 2,
        case_id: "cold-chain",
        created_at: "2026-12-10T12:00:00.000Z",
        pick: "B",
        note: "Second try",
        work: { notebook: "time check included" },
        guide_note: null,
        outcome: null,
        review_status: null,
      },
    ],
    audience: "hero",
  });

  assert.equal(record.learner.display_name, "Ada");
  assert.equal(record.cases.length, 1);
  assert.equal(record.cases[0].provisional_feedback, null);
  assert.equal(record.cases[0].guide_note, "Show the sixty-second check again.");
  assert.equal(record.cases[0].rounds.length, 2);
  assert.equal(record.cases[0].rounds[0].round, 1);
  assert.equal(record.cases[0].rounds[0].review_status, "revise");
  assert.equal(record.cases[0].rounds[1].round, 2);
  assert.match(record.cases[0].rounds[1].work_summary, /time check included/);
  assert.equal(record.cases[0].outcome.criteria.K1.level, "developing");
});

test("guide pathway keeps the draft rubric", () => {
  const record = shapeLearnerPathway({
    learner,
    assignments: [
      {
        case_id: "navigation",
        case_title: "Navigation",
        status: "submitted",
        provisional_feedback: { version: 1, summary: "draft" },
      },
    ],
    submissions: [],
    audience: "guide",
  });
  assert.equal(record.cases[0].provisional_feedback.summary, "draft");
  assert.deepEqual(record.cases[0].rounds, []);
});
