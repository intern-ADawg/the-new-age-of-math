/**
 * Hero assign gate — shippedCases registry plus live machine intake (MB2-14, D-072).
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { isShippedCaseId } from "./shippedCases.js";
import { listStoryAudio } from "./storyAudio.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let intakeLoader = null;

async function loadIntake() {
  if (!intakeLoader) {
    const { register } = await import("tsx/esm/api");
    register();
    intakeLoader = import("../src/desk/machineIntake.ts");
  }
  return intakeLoader;
}

/** @returns {Promise<number>} gap count (0 = green) */
export async function machineIntakeGapCountForCase(caseId) {
  const { machineIntakeGapCount } = await loadIntake();
  const clips = listStoryAudio(ROOT, caseId);
  return machineIntakeGapCount(caseId, clips);
}

export async function assertHeroCaseAssignable(caseId) {
  if (!isShippedCaseId(caseId)) {
    throw new Error("That case is not assignable yet");
  }
  const gaps = await machineIntakeGapCountForCase(caseId);
  if (gaps > 0) {
    throw new Error(
      `Desk intake has ${gaps} gap(s). This case is in the registry but not assignable until intake is green (MB2-14).`,
    );
  }
}