import test from "node:test";
import assert from "node:assert/strict";

test("buildHeuristicProvisional has K1–K6 and validates", async () => {
  const {
    buildHeuristicProvisional,
    validateProvisionalFeedback,
    outcomeFromProvisional,
  } = await import("../server/grader.js");

  const prov = buildHeuristicProvisional({
    submissionId: 9,
    caseId: "driving-age",
    pick: "option-a",
    work: { notebook: { d1: "1" } },
    note: "We compared insurance cost against delay risk using the appendix tables and miles driven. The decision metric is total expected cost over two years including premium, chauffeuring, and risk delay.",
    model: "test",
  });
  assert.equal(prov.version, 1);
  assert.equal(prov.guide_only, true);
  assert.equal(validateProvisionalFeedback(prov), null);
  assert.equal(prov.criteria.K2.level, "proficient");

  const outcome = outcomeFromProvisional(prov, { submissionId: 9, pick: "option-a" });
  assert.equal(outcome.version, 1);
  assert.equal(outcome.criteria.K6.level, prov.criteria.K6.level);
});

test("validateProvisionalFeedback rejects bad level", async () => {
  const { validateProvisionalFeedback, buildHeuristicProvisional } = await import("../server/grader.js");
  const prov = buildHeuristicProvisional({
    submissionId: 1,
    caseId: "x",
    pick: null,
    work: null,
    note: "",
  });
  prov.criteria.K2.level = "invalid";
  assert.ok(validateProvisionalFeedback(prov));
});