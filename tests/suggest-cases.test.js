import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { matchScore, suggestCases } from "../server/suggestCases.js";

const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/suggest-mini.json", import.meta.url), "utf8"),
);

describe("suggest_cases port", () => {
  it("scores tier fit against grade", () => {
    const caseRow = { tier: "T2", domains_touched: ["Statistics"] };
    const [score, breakdown] = matchScore(caseRow, "HIGH", new Set(["Statistics"]), 9);
    assert.ok(score > 0);
    assert.ok(breakdown["Matches a priority interest area"] === 30);
  });

  it("returns empty when self-assessment is not reviewed", () => {
    const out = suggestCases({
      selfAssessment: { interests: ["movement"], reviewed_by_guide: false },
      completedCaseIds: new Set(),
      domainsDoc: fixture.domains,
      casesIndex: fixture.cases,
      curriculumTree: fixture.tree,
      limit: 3,
    });
    assert.equal(out.reason, "needs_reviewed_self_assessment");
    assert.equal(out.suggestions.length, 0);
  });

  it("ranks cases and skips completed ids", () => {
    const out = suggestCases({
      selfAssessment: {
        interests: ["movement"],
        reviewed_by_guide: true,
        grade_level: 9,
        current_branch: "algebra-1",
      },
      completedCaseIds: new Set(["air-traffic-controller"]),
      domainsDoc: fixture.domains,
      casesIndex: fixture.cases,
      curriculumTree: fixture.tree,
      limit: 5,
    });
    assert.equal(out.reason, null);
    assert.equal(out.suggestions.length, 1);
    assert.equal(out.suggestions[0].case_id, "driving-age");
    assert.equal(out.suggestions[0].match_score > 0, true);
  });
});