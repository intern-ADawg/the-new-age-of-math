import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { readCasePage } from "../server/casePage.js";

test("reads the published interactive page and refuses a path escape", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "case-page-"));
  const dir = path.join(root, "sample-case", "published");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "Sample - Interactive.html"), "<h1>Sample case</h1>");
  const html = readCasePage(root, "sample-case");
  assert.match(html, /Sample case/);
  assert.equal(readCasePage(root, "missing-case"), null);
  assert.throws(() => readCasePage(root, "../sample-case"), /not allowed/);
  fs.rmSync(root, { recursive: true, force: true });
});
