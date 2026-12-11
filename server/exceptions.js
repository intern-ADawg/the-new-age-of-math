/** Port of admin_core exception kinds — Neon-backed (read assignments + progress). */

export const EXCEPTION_KIND_ORDER = [
  "JOURNEY_REVIEW",
  "AWAITING_REVIEW",
  "OVERDUE",
  "NEEDS_RESUBMISSION",
  "STALE",
  "BADGE_ELIGIBLE",
  "NO_OPEN_WORK",
];

const STALE_DAYS = Number(process.env.STALE_ASSIGNMENT_DAYS) || 14;

/** @param {{ kind: string }[]} exceptions */
export function exceptionCounts(exceptions) {
  /** @type {Record<string, number>} */
  const counts = Object.fromEntries(EXCEPTION_KIND_ORDER.map((k) => [k, 0]));
  for (const ex of exceptions) {
    counts[ex.kind] = (counts[ex.kind] ?? 0) + 1;
  }
  return counts;
}

function daysSince(dateLike) {
  if (!dateLike) return 0;
  const t = new Date(dateLike).getTime();
  if (Number.isNaN(t)) return 0;
  return (Date.now() - t) / (24 * 60 * 60 * 1000);
}

function todayYmd() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * @param {object[]} rows — from listGuideAssignmentRows()
 */
export function buildExceptions(rows) {
  const out = [];
  const today = todayYmd();

  for (const row of rows) {
    const base = {
      clerk_user_id: row.clerk_user_id,
      display_name: row.display_name,
      case_id: row.case_id,
      case_title: row.case_title,
      assignment_status: row.status,
    };

    if (row.due_on && row.due_on < today && !["complete", "reviewed"].includes(row.status)) {
      out.push({
        ...base,
        kind: "OVERDUE",
        detail: `Due ${row.due_on}; status ${row.status}`,
      });
    }

    if (row.status === "submitted" || (row.progress_submitted && row.status !== "complete")) {
      out.push({
        ...base,
        kind: "AWAITING_REVIEW",
        detail: "Hero submitted — guide confirm pending",
      });
    }

    if (row.status === "revise") {
      out.push({
        ...base,
        kind: "NEEDS_RESUBMISSION",
        detail: "Guide asked for a revision",
      });
    }

    const staleRef = row.progress_updated_at || row.assigned_on;
    if (
      ["assigned", "in_progress"].includes(row.status) &&
      !row.progress_submitted &&
      daysSince(staleRef) >= STALE_DAYS
    ) {
      out.push({
        ...base,
        kind: "STALE",
        detail: `No submit in ${STALE_DAYS}+ days (last activity ${String(staleRef).slice(0, 10)})`,
      });
    }

    if (row.status === "reviewed" && row.progress_submitted) {
      out.push({
        ...base,
        kind: "BADGE_ELIGIBLE",
        detail: "Reviewed — mark complete to close the loop",
      });
    }
  }

  const journeySeen = new Set();
  for (const row of rows) {
    if (!row._journey_pending || journeySeen.has(row.clerk_user_id)) continue;
    journeySeen.add(row.clerk_user_id);
    out.push({
      clerk_user_id: row.clerk_user_id,
      display_name: row.display_name,
      kind: "JOURNEY_REVIEW",
      detail: "Interests saved — guide review needed before ranked suggestions",
    });
  }

  const learners = new Set(rows.map((r) => r.clerk_user_id));
  for (const userId of learners) {
    const mine = rows.filter((r) => r.clerk_user_id === userId);
    const hasOpen = mine.some(
      (r) =>
        ["assigned", "in_progress", "revise"].includes(r.status) && !r.progress_submitted,
    );
    if (!hasOpen) {
      const name = mine[0]?.display_name || userId;
      out.push({
        clerk_user_id: userId,
        display_name: name,
        kind: "NO_OPEN_WORK",
        detail: "No active assignment — suggest or assign next case",
      });
    }
  }

  out.sort((a, b) => EXCEPTION_KIND_ORDER.indexOf(a.kind) - EXCEPTION_KIND_ORDER.indexOf(b.kind));
  return out;
}