import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";

const fixtureRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures/curriculum-readmodel");
const bundledRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "content", "readmodel");

test("readmodelRoot prefers env over bundled", async () => {
  const prev = process.env.MATH_BUILDER_READMODEL;
  process.env.MATH_BUILDER_READMODEL = fixtureRoot;
  const { readmodelRoot, readmodelSourceKind, corpusAvailable } = await import("../server/corpus.js");
  assert.equal(readmodelRoot(), path.resolve(fixtureRoot));
  assert.equal(readmodelSourceKind(), "env");
  assert.equal(corpusAvailable(), true);
  if (prev === undefined) delete process.env.MATH_BUILDER_READMODEL;
  else process.env.MATH_BUILDER_READMODEL = prev;
});

test("readmodelSourceKind is bundled when content/readmodel trio exists", async () => {
  const prevEnv = process.env.MATH_BUILDER_READMODEL;
  const prevVer = process.env.VERCEL;
  delete process.env.MATH_BUILDER_READMODEL;
  delete process.env.VERCEL;
  const { readmodelSourceKind, corpusAvailable } = await import("../server/corpus.js");
  const hasBundle =
    (await import("node:fs")).existsSync(path.join(bundledRoot, "cases_index.json")) &&
    (await import("node:fs")).existsSync(path.join(bundledRoot, "domains.json"));
  if (hasBundle) {
    assert.equal(readmodelSourceKind(), "bundled");
    assert.equal(corpusAvailable(), true);
  } else {
    assert.ok(["legacy", "missing"].includes(readmodelSourceKind()));
  }
  if (prevEnv === undefined) delete process.env.MATH_BUILDER_READMODEL;
  else process.env.MATH_BUILDER_READMODEL = prevEnv;
  if (prevVer === undefined) delete process.env.VERCEL;
  else process.env.VERCEL = prevVer;
});

test("caseLibraryRoot is null on VERCEL without env", async () => {
  const prevCases = process.env.MATH_BUILDER_CASES;
  const prevVer = process.env.VERCEL;
  process.env.VERCEL = "1";
  delete process.env.MATH_BUILDER_CASES;
  const { caseLibraryRoot, readCasePage } = await import("../server/casePage.js");
  assert.equal(caseLibraryRoot(), null);
  assert.equal(readCasePage(null, "driving-age"), null);
  if (prevCases === undefined) delete process.env.MATH_BUILDER_CASES;
  else process.env.MATH_BUILDER_CASES = prevCases;
  if (prevVer === undefined) delete process.env.VERCEL;
  else process.env.VERCEL = prevVer;
});