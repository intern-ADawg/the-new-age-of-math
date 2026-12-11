import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXCEPTION_KIND_ORDER, exceptionCounts } from "../server/exceptions.js";

describe("GET /api/guide/exceptions contract", () => {
  it("documents response shape shared with dashboard exception fields", () => {
    const payload = {
      exceptions: [
        {
          kind: "AWAITING_REVIEW",
          clerk_user_id: "user_abc",
          display_name: "Hero",
          case_id: "driving-age",
          case_title: "Driving Age",
          assignment_status: "submitted",
          detail: "Hero submitted — guide confirm pending",
        },
      ],
      counts: exceptionCounts([
        {
          kind: "AWAITING_REVIEW",
          clerk_user_id: "user_abc",
          detail: "x",
        },
      ]),
      total: 1,
    };

    assert.equal(payload.total, payload.exceptions.length);
    assert.ok(Array.isArray(payload.exceptions));
    assert.equal(typeof payload.counts, "object");
    for (const kind of EXCEPTION_KIND_ORDER) {
      assert.equal(typeof payload.counts[kind], "number");
    }
    const ex = payload.exceptions[0];
    assert.ok(ex.kind);
    assert.ok(ex.detail);
  });
});