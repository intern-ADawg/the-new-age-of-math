import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import {
  buildApprovedCaseLibrary,
  getApprovedCase,
  isApprovedCaseStatus,
  listApprovedCases,
} from "../server/approvedCaseLibrary.js";
import { buildCurriculumMap } from "../server/curriculumMap.js";

const fixtureRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures/curriculum-readmodel");
const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("approved case library", () => {
  it("treats published and legacy as approved", () => {
    assert.equal(isApprovedCaseStatus("published"), true);
    assert.equal(isApprovedCaseStatus("legacy"), true);
    assert.equal(isApprovedCaseStatus("draft"), false);
    assert.equal(isApprovedCaseStatus("concept"), false);
    assert.equal(isApprovedCaseStatus("retired"), false);
  });

  it("lists every approved fixture case and drops unapproved rows", () => {
    const rows = listApprovedCases({
      cases: [
        { id: "draft-one", title: "Draft One", status: "draft" },
        { id: "legacy-one", title: "Legacy One", status: "legacy", band: ["MS-core"] },
        { id: "case-a", title: "Case Alpha", status: "published", band: ["MS-core"], domains_touched: ["Measurement"] },
        { id: "retired-one", title: "Retired One", status: "retired" },
      ],
    });
    assert.deepEqual(
      rows.map((r) => r.id),
      ["case-a", "legacy-one"],
    );
    assert.equal(rows[0].preview_route, "/guide/library/case-a");
  });

  it("returns the full fixture library from the readmodel", () => {
    process.env.MATH_BUILDER_READMODEL = fixtureRoot;
    const library = buildApprovedCaseLibrary();
    assert.equal(library.available, true);
    assert.equal(library.total, 3);
    assert.equal(library.published, 3);
    assert.equal(library.cases.length, library.total);
    assert.ok(library.cases.some((c) => c.id === "case-a"));
    assert.ok(library.cases.some((c) => c.id === "shipped-one"));
    const lookup = getApprovedCase("case-b");
    assert.equal(lookup.case?.title, "Case Beta");
    assert.equal(getApprovedCase("missing-case").case, null);
  });

  it("returns the full approved production library, not only shipped Hero cases", () => {
    process.env.MATH_BUILDER_READMODEL =
      process.env.MATH_BUILDER_READMODEL_PROD ||
      path.join(repoRoot, "content", "readmodel");
    const library = buildApprovedCaseLibrary();
    if (!library.available) {
      assert.equal(library.reason, "readmodel_missing");
      return;
    }
    assert.ok(library.total >= 175);
    assert.equal(library.cases.length, library.total);
    assert.equal(library.published + library.legacy, library.total);
    assert.ok(library.cases.every((c) => c.status === "published" || c.status === "legacy"));
    assert.ok(library.cases.some((c) => c.id === "driving-age" && c.shipped_in_hero_app));
    assert.ok(library.cases.some((c) => !c.shipped_in_hero_app));
    assert.ok(library.total > library.shipped_in_hero_app);

    const map = buildCurriculumMap();
    assert.equal(map.available, true);
    assert.equal(map.approved_library.total, library.total);
    assert.equal(map.headline.approved_cases, library.total);
  });
});
