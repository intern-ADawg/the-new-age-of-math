import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import { buildCurriculumMap } from "../server/curriculumMap.js";

const fixtureRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures/curriculum-readmodel");

describe("buildCurriculumMap", () => {
  it("aggregates spine, feeders, and case_touch from fixture readmodel", () => {
    process.env.MATH_BUILDER_READMODEL = fixtureRoot;
    const map = buildCurriculumMap();
    assert.equal(map.available, true);
    assert.equal(map.branches.length, 2);

    const alpha = map.branches.find((b) => b.id === "alpha");
    assert.ok(alpha);
    assert.equal(alpha.coverage.n_skills, 3);
    assert.equal(alpha.coverage.n_covered, 2);
    assert.equal(alpha.spine_by_domain.length, 2);
    assert.equal(alpha.feeding?.domains.length, 2);
    assert.equal(alpha.feeding?.domains[0].name, "Sports Analytics");
    assert.equal(alpha.case_starved, true);
    assert.equal(alpha.case_touch.n_indexed, 2);
    assert.deepEqual(alpha.case_touch.domains_touched.map((d) => d.label), ["Statistics", "Measurement"]);
    assert.equal(alpha.case_touch.primary_skills.length, 1);
    assert.equal(alpha.case_touch.primary_skills[0].label, "s-a");
    assert.ok(map.explorer?.spine?.domains?.length >= 2);
    assert.ok(map.explorer?.interests?.clusters?.length >= 1);

    const beta = map.branches.find((b) => b.id === "beta");
    assert.equal(beta.coverage.state, "unmapped");
    assert.equal(beta.feeding, null);
  });

  it("builds when production readmodel path is set", () => {
    process.env.MATH_BUILDER_READMODEL =
      process.env.MATH_BUILDER_READMODEL_PROD ||
      "/Users/manan/Documents/Claude/Projects/Math Builder/readmodel";
    const map = buildCurriculumMap();
    if (!map.available) {
      assert.equal(map.reason, "readmodel_missing");
      return;
    }
    assert.equal(map.branches.length, 10);
    assert.equal(map.headline.hero_shipped_total, 13);
    assert.ok(map.headline.hero_shipped_ids.includes("acton-survey"));
    assert.ok(map.headline.hero_shipped_ids.includes("codebreaker"));
    assert.ok(map.headline.hero_shipped_ids.includes("robotics-engineer"));
    assert.ok(map.headline.hero_shipped_ids.includes("wildfire"));
    const alphaBranch = map.branches[0];
    assert.ok(alphaBranch.spine_by_domain?.length >= 1);
    assert.ok(alphaBranch.case_touch);
    const starved = map.branches.filter((b) => b.case_starved);
    assert.ok(starved.length >= 1);
  });
});