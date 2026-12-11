import { buildExceptions, exceptionCounts } from "./exceptions.js";
import { listGuideAssignmentRows } from "./db.js";

/** Neon-backed guide exception queue (D-016 / D-043). */
export async function loadGuideExceptions() {
  const rows = await listGuideAssignmentRows();
  const exceptions = buildExceptions(rows);
  const counts = exceptionCounts(exceptions);
  return {
    exceptions,
    counts,
    total: exceptions.length,
  };
}