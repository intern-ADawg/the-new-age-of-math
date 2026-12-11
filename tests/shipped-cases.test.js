import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  PORT_IN_PROGRESS,
  SHIPPED_CASES,
  interactiveHref,
  isPortInProgressCaseId,
  isShippedCaseId,
  portInProgressRoute,
  shippedCase,
} from "../server/shippedCases.js";

describe("shipped cases ops gate", () => {
  it("lists shipped Hero cases", () => {
    assert.equal(SHIPPED_CASES.length, 4);
    assert.ok(isShippedCaseId("driving-age"));
    assert.ok(isShippedCaseId("air-traffic-controller"));
    assert.ok(isShippedCaseId("a-coachs-dilemma"));
    assert.ok(isShippedCaseId("acton-survey"));
  });

  it("maps interactive hrefs for Heroes", () => {
    assert.equal(interactiveHref("driving-age"), "/case/driving-age");
    assert.equal(interactiveHref("air-traffic-controller"), "/case/air-traffic-controller");
    assert.equal(interactiveHref("a-coachs-dilemma"), "/case/a-coachs-dilemma");
    assert.equal(interactiveHref("acton-survey"), "/case/acton-survey");
    assert.equal(interactiveHref("unknown"), null);
    assert.equal(shippedCase("air-traffic-controller")?.studentSubmit, true);
  });

  it("tracks port-in-progress routes separately from shipped", () => {
    assert.equal(PORT_IN_PROGRESS.length, 3);
    assert.ok(isPortInProgressCaseId("codebreaker"));
    assert.ok(isPortInProgressCaseId("cold-chain"));
    assert.ok(isPortInProgressCaseId("navigation"));
    assert.equal(portInProgressRoute("codebreaker"), "/case/codebreaker");
    assert.equal(isShippedCaseId("codebreaker"), false);
    assert.equal(interactiveHref("codebreaker"), null);
    assert.equal(isShippedCaseId("cold-chain"), false);
    assert.equal(isShippedCaseId("navigation"), false);
  });
});