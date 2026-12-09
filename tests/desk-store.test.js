import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { listDrafts, readDraft, saveDraft } from "../server/deskStore.js";

const draft = {
  id: "draft-store",
  title: "Store",
  readOnly: false,
  libraryWrite: false,
  hook: "A quiet room.",
  protagonist: "Ada",
  optionA: "Stay",
  optionB: "Leave",
  numbers: [],
  check: null,
  checkStamp: null,
  confirmStay: false,
  confirmNoLibraryWrite: false,
};

describe("desk store", () => {
  it("saves under this app and forces libraryWrite false", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "desk-"));
    const stored = saveDraft(root, draft);
    assert.equal(stored.libraryWrite, false);
    assert.equal(readDraft(root, "draft-store").title, "Store");
    assert.equal(fs.existsSync(path.join(root, "desk-drafts", "draft-store.json")), true);
  });
  it("refuses to overwrite Driving Age", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "desk-"));
    assert.throws(() => saveDraft(root, { ...draft, id: "driving-age" }), /read-only/i);
  });
  it("lists saved drafts and skips a bad file", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "desk-"));
    saveDraft(root, draft);
    saveDraft(root, { ...draft, id: "draft-second", title: "Second" });
    fs.writeFileSync(path.join(root, "desk-drafts", "notes.txt"), "no");
    const rows = listDrafts(root);
    assert.deepEqual(rows.map((row) => row.id), ["draft-second", "draft-store"]);
  });
  it("refuses a library write and a path escape", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "desk-"));
    assert.throws(() => saveDraft(root, { ...draft, libraryWrite: true }), /does not write the library/);
    assert.throws(() => saveDraft(root, { ...draft, id: "../cases/driving-age" }), /not allowed/);
  });
});
