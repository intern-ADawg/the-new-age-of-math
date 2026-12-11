import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EXCEPTION_KIND_ORDER,
  buildExceptions,
  exceptionCounts,
} from "../server/exceptions.js";

function baseRow(overrides = {}) {
  return {
    clerk_user_id: "u1",
    display_name: "Hero",
    status: "assigned",
    case_id: "driving-age",
    case_title: "Driving Age",
    progress_submitted: false,
    assigned_on: new Date().toISOString(),
    _journey_pending: false,
    ...overrides,
  };
}

describe("buildExceptions", () => {
  it("flags journey review when interests are not reviewed", () => {
    const rows = [
      {
        clerk_user_id: "u1",
        display_name: "Hero One",
        self_assessment: { interests: ["movement"], reviewed_by_guide: false },
        case_id: "driving-age",
        case_title: "Driving Age",
        status: "assigned",
        progress_submitted: false,
        _journey_pending: true,
      },
    ];
    const ex = buildExceptions(rows);
    assert.ok(ex.some((e) => e.kind === "JOURNEY_REVIEW"));
  });

  it("dedupes journey review per learner", () => {
    const rows = [
      baseRow({ _journey_pending: true }),
      baseRow({ case_id: "acton-survey", case_title: "Acton", _journey_pending: true }),
    ];
    const ex = buildExceptions(rows);
    assert.equal(ex.filter((e) => e.kind === "JOURNEY_REVIEW").length, 1);
  });

  it("flags awaiting review on submitted work", () => {
    const rows = [
      {
        clerk_user_id: "u1",
        display_name: "Hero",
        status: "submitted",
        case_id: "acton-survey",
        case_title: "Acton Survey",
        progress_submitted: true,
        _journey_pending: false,
      },
    ];
    const ex = buildExceptions(rows);
    assert.ok(ex.some((e) => e.kind === "AWAITING_REVIEW"));
  });

  it("flags overdue when due_on is in the past", () => {
    const rows = [baseRow({ due_on: "2020-01-01", status: "in_progress" })];
    const ex = buildExceptions(rows);
    const overdue = ex.find((e) => e.kind === "OVERDUE");
    assert.ok(overdue);
    assert.match(overdue.detail, /Due 2020-01-01/);
  });

  it("flags needs resubmission after guide revise", () => {
    const rows = [baseRow({ status: "revise" })];
    const ex = buildExceptions(rows);
    assert.ok(ex.some((e) => e.kind === "NEEDS_RESUBMISSION"));
  });

  it("flags stale assignments with no recent activity", () => {
    const stale = new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString();
    const rows = [baseRow({ status: "assigned", assigned_on: stale, progress_updated_at: null })];
    const ex = buildExceptions(rows);
    assert.ok(ex.some((e) => e.kind === "STALE"));
  });

  it("flags badge eligible when reviewed but not complete", () => {
    const rows = [
      baseRow({ status: "reviewed", progress_submitted: true }),
    ];
    const ex = buildExceptions(rows);
    assert.ok(ex.some((e) => e.kind === "BADGE_ELIGIBLE"));
  });

  it("flags no open work when learner has no active assignment", () => {
    const rows = [baseRow({ status: "complete", progress_submitted: true })];
    const ex = buildExceptions(rows);
    assert.ok(ex.some((e) => e.kind === "NO_OPEN_WORK"));
  });

  it("sorts exceptions by admin_core kind priority", () => {
    const rows = [
      baseRow({ status: "complete", progress_submitted: true }),
      baseRow({ status: "submitted", progress_submitted: true, _journey_pending: true }),
    ];
    const kinds = buildExceptions(rows).map((e) => e.kind);
    const indices = kinds.map((k) => EXCEPTION_KIND_ORDER.indexOf(k));
    assert.ok(indices.every((i, idx) => idx === 0 || i >= indices[idx - 1]));
  });
});

describe("exceptionCounts", () => {
  it("returns zeroed buckets for every kind", () => {
    const counts = exceptionCounts([]);
    for (const kind of EXCEPTION_KIND_ORDER) {
      assert.equal(counts[kind], 0);
    }
  });

  it("aggregates kinds from a built list", () => {
    const rows = [
      baseRow({ status: "submitted", progress_submitted: true }),
      baseRow({ clerk_user_id: "u2", display_name: "Two", status: "revise", case_id: "coach" }),
    ];
    const counts = exceptionCounts(buildExceptions(rows));
    assert.ok(counts.AWAITING_REVIEW >= 1);
    assert.ok(counts.NEEDS_RESUBMISSION >= 1);
  });
});