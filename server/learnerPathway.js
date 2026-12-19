/** Child record: saved work, guide feedback, and each submit round. */

export function workSummary(work) {
  if (work == null || work === "") return "";
  if (typeof work === "string") return work.slice(0, 400);
  if (typeof work !== "object") return String(work).slice(0, 400);
  const parts = [];
  for (const [key, value] of Object.entries(work)) {
    if (value == null || value === "") continue;
    const text = typeof value === "string" ? value : JSON.stringify(value);
    parts.push(`${key}: ${text.slice(0, 180)}`);
    if (parts.length >= 6) break;
  }
  return parts.join("\n");
}

export function publicOutcome(outcome) {
  if (!outcome || outcome.version !== 1 || !outcome.criteria) return null;
  const criteria = {};
  for (const [key, row] of Object.entries(outcome.criteria)) {
    if (!row || typeof row !== "object") continue;
    criteria[key] = {
      level: row.level || "",
      evidence: row.evidence || "",
    };
  }
  return { version: 1, criteria };
}

function sortRounds(rows) {
  return rows.slice().sort((a, b) => {
    const ta = new Date(a.created_at).getTime();
    const tb = new Date(b.created_at).getTime();
    if (ta !== tb) return ta - tb;
    return (a.id || 0) - (b.id || 0);
  });
}

/**
 * @param {{ learner: object, assignments: object[], submissions: object[], audience: "hero" | "guide" }} input
 */
export function shapeLearnerPathway({ learner, assignments, submissions, audience }) {
  const byCase = new Map();
  for (const row of submissions || []) {
    const list = byCase.get(row.case_id) || [];
    list.push(row);
    byCase.set(row.case_id, list);
  }

  const cases = (assignments || []).map((assignment) => {
    const rounds = sortRounds(byCase.get(assignment.case_id) || []).map((row, index) => ({
      round: index + 1,
      id: row.id,
      created_at: row.created_at,
      pick: row.pick || null,
      note: row.note || null,
      work_summary: workSummary(row.work),
      guide_note: row.guide_note || null,
      outcome: audience === "hero" ? publicOutcome(row.outcome) : row.outcome || null,
      review_status: row.review_status || null,
      reviewed_at: row.reviewed_at || null,
    }));

    const official =
      assignment.status === "reviewed" ||
      assignment.status === "complete" ||
      assignment.status === "revise";

    return {
      case_id: assignment.case_id,
      case_title: assignment.case_title,
      status: assignment.status,
      progress: {
        story: !!assignment.story,
        skill: !!assignment.skill,
        notebook: !!assignment.notebook,
        decision: !!assignment.decision,
        submitted: !!assignment.submitted,
        updated_at: assignment.progress_updated_at || assignment.updated_at || null,
      },
      guide_note: official || audience === "guide" ? assignment.guide_note || null : null,
      outcome:
        official || audience === "guide"
          ? audience === "hero"
            ? publicOutcome(assignment.outcome)
            : assignment.outcome || null
          : null,
      provisional_feedback: audience === "guide" ? assignment.provisional_feedback || null : null,
      rounds,
    };
  });

  return {
    learner: {
      id: learner.clerk_user_id || learner.id,
      display_name: learner.display_name,
      email: learner.email || null,
      weekly_goal: learner.weekly_goal || "",
      self_assessment: learner.self_assessment || null,
    },
    cases,
  };
}
