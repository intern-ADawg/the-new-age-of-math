import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { readReview, saveReview } from "../server/reviewStore.js";

const review = {
  id: "driving-age",
  answer: "yes",
  questions: "Does the warm-up sit too close to the case?",
};

describe("review store", () => {
  it("saves a sign-off and the questions, and drops anything else", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "review-"));
    const stored = saveReview(root, { ...review, story: "pass", libraryView: "yes" });
    assert.equal(stored.story, undefined);
    assert.equal(stored.libraryView, undefined);
    assert.equal(readReview(root, "driving-age").questions, review.questions);
    assert.equal(fs.existsSync(path.join(root, "desk-reviews", "driving-age.json")), true);
  });
  it("refuses an old pass mark, an unset sign-off, a library write, and a path escape", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "review-"));
    assert.throws(() => saveReview(root, { ...review, answer: "pass" }), /yes or not yet/);
    assert.throws(() => saveReview(root, { ...review, answer: "unset" }), /yes or not yet/);
    assert.throws(() => saveReview(root, { ...review, libraryWrite: true }), /does not write the library/);
    assert.throws(() => saveReview(root, { ...review, id: "../cases/driving-age" }), /not allowed/);
  });
});
