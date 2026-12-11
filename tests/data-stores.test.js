import test from "node:test";
import assert from "node:assert/strict";

// Contract tests for D-053 / MB2-13 (no browser env).

test("mergeEvents prefers remote on duplicate id", async () => {
  const { mergeEvents } = await import("../src/lib/eventsMerge.ts");
  const local = [
    {
      id: "1",
      learner: "u1",
      type: "case_opened",
      ts: "2026-01-01T00:00:00.000Z",
      payload: { tab: "local" },
    },
  ];
  const remote = [
    {
      id: "1",
      learner: "u1",
      type: "case_opened",
      ts: "2026-01-02T00:00:00.000Z",
      payload: { tab: "server" },
    },
  ];
  const merged = mergeEvents(local, remote);
  assert.equal(merged.length, 1);
  assert.deepEqual(merged[0].payload, { tab: "server" });
});

test("mergeEvents keeps local-only ids until synced", async () => {
  const { mergeEvents } = await import("../src/lib/eventsMerge.ts");
  const local = [
    {
      id: "offline-1",
      learner: "u1",
      type: "reflect",
      ts: "2026-01-01T00:00:00.000Z",
    },
  ];
  const merged = mergeEvents(local, []);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].id, "offline-1");
});