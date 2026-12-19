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
    assert.equal(SHIPPED_CASES.length, 18);
    assert.ok(isShippedCaseId("driving-age"));
    assert.ok(isShippedCaseId("air-traffic-controller"));
    assert.ok(isShippedCaseId("a-coachs-dilemma"));
    assert.ok(isShippedCaseId("acton-survey"));
    assert.ok(isShippedCaseId("codebreaker"));
    assert.ok(isShippedCaseId("cold-chain"));
    assert.ok(isShippedCaseId("navigation"));
    assert.ok(isShippedCaseId("robotics-engineer"));
    assert.ok(isShippedCaseId("airplane-manufacturer"));
    assert.ok(isShippedCaseId("electoral-college"));
    assert.ok(isShippedCaseId("gerrymandering"));
    assert.ok(isShippedCaseId("family-trip"));
    assert.ok(isShippedCaseId("wildfire"));
    assert.ok(isShippedCaseId("payroll-2-0"));
    assert.ok(isShippedCaseId("nuclear-waste"));
    assert.ok(isShippedCaseId("house-plans"));
    assert.ok(isShippedCaseId("travel-planner"));
    assert.ok(isShippedCaseId("cinema"));
  });

  it("maps interactive hrefs for Heroes", () => {
    assert.equal(interactiveHref("driving-age"), "/case/driving-age");
    assert.equal(interactiveHref("air-traffic-controller"), "/case/air-traffic-controller");
    assert.equal(interactiveHref("a-coachs-dilemma"), "/case/a-coachs-dilemma");
    assert.equal(interactiveHref("acton-survey"), "/case/acton-survey");
    assert.equal(interactiveHref("codebreaker"), "/case/codebreaker");
    assert.equal(interactiveHref("cold-chain"), "/case/cold-chain");
    assert.equal(interactiveHref("navigation"), "/case/navigation");
    assert.equal(interactiveHref("robotics-engineer"), "/case/robotics-engineer");
    assert.equal(interactiveHref("airplane-manufacturer"), "/case/airplane-manufacturer");
    assert.equal(interactiveHref("electoral-college"), "/case/electoral-college");
    assert.equal(interactiveHref("gerrymandering"), "/case/gerrymandering");
    assert.equal(interactiveHref("family-trip"), "/case/family-trip");
    assert.equal(interactiveHref("wildfire"), "/case/wildfire");
    assert.equal(interactiveHref("payroll-2-0"), "/case/payroll-2-0");
    assert.equal(interactiveHref("cinema"), "/case/cinema");
    assert.equal(interactiveHref("unknown"), null);
    assert.equal(shippedCase("air-traffic-controller")?.studentSubmit, true);
    assert.equal(shippedCase("codebreaker")?.studentSubmit, true);
    assert.equal(shippedCase("wildfire")?.studentSubmit, true);
  });

  it("tracks port-in-progress routes separately from shipped", () => {
    assert.equal(PORT_IN_PROGRESS.length, 0);
    assert.equal(isPortInProgressCaseId("robotics-engineer"), false);
    assert.equal(portInProgressRoute("robotics-engineer"), null);
    assert.equal(isShippedCaseId("robotics-engineer"), true);
    assert.equal(portInProgressRoute("codebreaker"), null);
    assert.equal(isPortInProgressCaseId("payroll-2-0"), false);
    assert.equal(portInProgressRoute("payroll-2-0"), null);
    assert.equal(isShippedCaseId("payroll-2-0"), true);
    assert.equal(isShippedCaseId("cinema"), true);
  });
});