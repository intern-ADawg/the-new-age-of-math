import test from "node:test";
import assert from "node:assert/strict";
import {
  summarizeNotebookMarks,
  summarizeOkBadChecks,
  workflowNudge,
} from "../src/lib/notebookWorkflow.ts";

test("summarize notebook marks", () => {
  assert.deepEqual(summarizeNotebookMarks({ a: "✓", b: "try again", c: "" }), {
    attempted: 2,
    passed: 1,
    failed: 1,
  });
});

test("workflow nudge when pick missing", () => {
  assert.match(workflowNudge({ attempted: 0, passed: 0, failed: 0 }, null) || "", /Choose your dilemma/);
});

test("ok/bad checks summary", () => {
  assert.deepEqual(summarizeOkBadChecks({ d1: "ok", d2: "bad", d3: null }), {
    attempted: 2,
    passed: 1,
    failed: 1,
  });
});