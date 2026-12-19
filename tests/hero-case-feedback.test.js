import test from "node:test";
import assert from "node:assert/strict";
import { publicOutcome } from "../server/learnerPathway.js";

test("publicOutcome strips non-hero fields from outcome", () => {
  const out = publicOutcome({
    version: 1,
    criteria: { K1: { level: "proficient", evidence: "named the tradeoff", descriptor: "hidden" } },
    source: { guide_edited: true },
  });
  assert.equal(out.version, 1);
  assert.deepEqual(out.criteria.K1, { level: "proficient", evidence: "named the tradeoff" });
  assert.equal(out.criteria.K1.descriptor, undefined);
});

test("payload merge keeps prior notebook keys", async () => {
  const { patchProgress, ensureSchema, getSql, ensureLearner } = await import("../server/db.js");
  if (!process.env.DATABASE_URL) {
    console.log("skip payload merge — no DATABASE_URL");
    return;
  }
  await ensureSchema();
  const uid = `test_feedback_${Date.now()}`;
  await ensureLearner(uid, { displayName: "Test", email: null });
  await patchProgress(uid, "wildfire", { payload: { notebook_draft: { fields: { a: "1" } } } });
  await patchProgress(uid, "wildfire", { payload: { workflow_hint: "checks" } });
  const db = getSql();
  const [row] = await db`
    SELECT payload FROM case_progress WHERE clerk_user_id = ${uid} AND case_id = 'wildfire'
  `;
  assert.equal(row.payload.workflow_hint, "checks");
  assert.deepEqual(row.payload.notebook_draft, { fields: { a: "1" } });
  await db`DELETE FROM case_progress WHERE clerk_user_id = ${uid}`;
  await db`DELETE FROM learners WHERE clerk_user_id = ${uid}`;
});