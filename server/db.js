import { neon } from "@neondatabase/serverless";
import { SHIPPED_CASES, isShippedCaseId, interactiveHref } from "./shippedCases.js";

let sql = null;
let ready = null;

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  if (!sql) sql = neon(url);
  return sql;
}

export async function ensureSchema() {
  if (ready) return ready;
  ready = (async () => {
    const db = getSql();
    await db`
      CREATE TABLE IF NOT EXISTS learners (
        clerk_user_id TEXT PRIMARY KEY,
        display_name TEXT NOT NULL,
        email TEXT,
        weekly_goal TEXT NOT NULL DEFAULT '',
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;
    await db`
      CREATE TABLE IF NOT EXISTS assignments (
        id SERIAL PRIMARY KEY,
        clerk_user_id TEXT NOT NULL REFERENCES learners(clerk_user_id) ON DELETE CASCADE,
        case_id TEXT NOT NULL,
        case_title TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'assigned',
        assigned_on DATE NOT NULL DEFAULT CURRENT_DATE,
        due_on DATE,
        UNIQUE (clerk_user_id, case_id)
      )
    `;
    await db`
      CREATE TABLE IF NOT EXISTS case_progress (
        clerk_user_id TEXT NOT NULL REFERENCES learners(clerk_user_id) ON DELETE CASCADE,
        case_id TEXT NOT NULL,
        story BOOLEAN NOT NULL DEFAULT false,
        skill BOOLEAN NOT NULL DEFAULT false,
        read_chapters BOOLEAN NOT NULL DEFAULT false,
        notebook BOOLEAN NOT NULL DEFAULT false,
        decision BOOLEAN NOT NULL DEFAULT false,
        submitted BOOLEAN NOT NULL DEFAULT false,
        pick TEXT,
        payload JSONB NOT NULL DEFAULT '{}'::jsonb,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        PRIMARY KEY (clerk_user_id, case_id)
      )
    `;
    await db`
      CREATE TABLE IF NOT EXISTS submissions (
        id SERIAL PRIMARY KEY,
        clerk_user_id TEXT NOT NULL REFERENCES learners(clerk_user_id) ON DELETE CASCADE,
        case_id TEXT NOT NULL,
        pick TEXT,
        work JSONB,
        note TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;
    await db`
      CREATE TABLE IF NOT EXISTS events (
        id SERIAL PRIMARY KEY,
        clerk_user_id TEXT NOT NULL,
        case_id TEXT,
        type TEXT NOT NULL,
        payload JSONB NOT NULL DEFAULT '{}'::jsonb,
        client_event_id TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;
    await db`
      ALTER TABLE events ADD COLUMN IF NOT EXISTS client_event_id TEXT
    `;
    await db`
      CREATE UNIQUE INDEX IF NOT EXISTS events_user_client
        ON events (clerk_user_id, client_event_id)
        WHERE client_event_id IS NOT NULL
    `;
    await db`
      ALTER TABLE learners ADD COLUMN IF NOT EXISTS self_assessment JSONB
    `;
    await db`
      ALTER TABLE learners ADD COLUMN IF NOT EXISTS consent JSONB NOT NULL DEFAULT '{}'::jsonb
    `;
    await db`
      ALTER TABLE assignments ADD COLUMN IF NOT EXISTS outcome JSONB
    `;
    await db`
      ALTER TABLE assignments ADD COLUMN IF NOT EXISTS provisional_feedback JSONB
    `;
    await db`
      ALTER TABLE assignments ADD COLUMN IF NOT EXISTS guide_note TEXT
    `;
    await db`
      ALTER TABLE assignments ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ
    `;
    await db`
      ALTER TABLE submissions ADD COLUMN IF NOT EXISTS guide_note TEXT
    `;
    await db`
      ALTER TABLE submissions ADD COLUMN IF NOT EXISTS outcome JSONB
    `;
    await db`
      ALTER TABLE submissions ADD COLUMN IF NOT EXISTS review_status TEXT
    `;
    await db`
      ALTER TABLE submissions ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ
    `;
  })();
  return ready;
}

/** Legacy assignment states — do not invent a second machine (PLATFORM_PLAN). */
export const ASSIGNMENT_STATUSES = new Set([
  "assigned",
  "in_progress",
  "submitted",
  "reviewed",
  "revise",
  "complete",
]);

/** Ensure every shipped Hero case has an assignment row (Wave 5 backfill on login). */
export async function syncShippedAssignments(userId) {
  await ensureSchema();
  const db = getSql();
  const { assertHeroCaseAssignable } = await import("./caseAssignGate.js");
  for (const c of SHIPPED_CASES) {
    try {
      await assertHeroCaseAssignable(c.id);
    } catch {
      continue;
    }
    await db`
      INSERT INTO assignments (clerk_user_id, case_id, case_title, status)
      VALUES (${userId}, ${c.id}, ${c.title}, 'assigned')
      ON CONFLICT (clerk_user_id, case_id) DO NOTHING
    `;
  }
}

export async function ensureLearner(userId, { displayName, email }) {
  await ensureSchema();
  const db = getSql();
  const name = (displayName || "Hero").trim() || "Hero";
  await db`
    INSERT INTO learners (clerk_user_id, display_name, email)
    VALUES (${userId}, ${name}, ${email || null})
    ON CONFLICT (clerk_user_id) DO UPDATE SET
      display_name = COALESCE(NULLIF(${name}, ''), learners.display_name),
      email = COALESCE(${email || null}, learners.email),
      updated_at = now()
  `;
  await syncShippedAssignments(userId);
}

export async function assignCase(userId, caseId) {
  const { assertHeroCaseAssignable } = await import("./caseAssignGate.js");
  await assertHeroCaseAssignable(caseId);
  await ensureSchema();
  const meta = SHIPPED_CASES.find((c) => c.id === caseId);
  const db = getSql();
  const rows = await db`
    INSERT INTO assignments (clerk_user_id, case_id, case_title, status)
    VALUES (${userId}, ${caseId}, ${meta.title}, 'assigned')
    ON CONFLICT (clerk_user_id, case_id) DO UPDATE SET
      case_title = EXCLUDED.case_title,
      status = CASE
        WHEN assignments.status IN ('complete') THEN assignments.status
        ELSE 'assigned'
      END
    RETURNING id, case_id, case_title, status, assigned_on
  `;
  return rows[0];
}

export async function buildStudentState(userId) {
  await ensureSchema();
  const db = getSql();
  const [learner] = await db`
    SELECT clerk_user_id, display_name, email, weekly_goal, self_assessment, created_at
    FROM learners WHERE clerk_user_id = ${userId}
  `;
  if (!learner) return null;

  await syncShippedAssignments(userId);

  const assignments = await db`
    SELECT a.case_id, a.case_title, a.status, a.assigned_on, a.due_on,
           p.story, p.skill, p.read_chapters, p.notebook, p.decision, p.submitted, p.pick, p.updated_at
    FROM assignments a
    LEFT JOIN case_progress p
      ON p.clerk_user_id = a.clerk_user_id AND p.case_id = a.case_id
    WHERE a.clerk_user_id = ${userId}
    ORDER BY a.assigned_on ASC, a.id ASC
  `;

  const complete = assignments.filter((a) => a.status === "complete" || a.submitted).length;
  const going = assignments.filter((a) => !(a.status === "complete" || a.submitted)).length;
  const warmed = assignments.filter((a) => a.skill).length;
  const badgesTotal = 4;
  const badgesEarned = Math.min(badgesTotal, Math.floor(complete / 1));

  return {
    learner: {
      id: learner.clerk_user_id,
      display_name: learner.display_name,
      email: learner.email,
      weekly_goal: learner.weekly_goal || "",
      self_assessment: learner.self_assessment || null,
    },
    assignments: assignments.map((a) => ({
      case_id: a.case_id,
      case_title: a.case_title,
      status:
        a.status === "complete"
          ? "complete"
          : a.status === "reviewed"
            ? "reviewed"
            : a.status === "revise"
              ? "revise"
              : a.submitted || a.status === "submitted"
                ? "submitted"
                : a.decision || a.story
                  ? "in-progress"
                  : a.status,
      assigned_on: a.assigned_on,
      due_on: a.due_on,
      pick: a.pick,
      progress: {
        story: !!a.story,
        skill: !!a.skill,
        read: !!a.read_chapters,
        notebook: !!a.notebook,
        decision: !!a.decision,
        submitted: !!a.submitted,
        updated: a.updated_at,
      },
      interactiveHref: interactiveHref(a.case_id),
    })),
    stats: {
      complete,
      going,
      warmed,
      badges: badgesEarned,
      badges_total: badgesTotal,
      badge_names: ["The Call", "The Threshold", "The Trials", "The Return"],
    },
  };
}

export async function patchProgress(userId, caseId, patch) {
  await ensureSchema();
  const db = getSql();
  const cur = (
    await db`SELECT * FROM case_progress WHERE clerk_user_id = ${userId} AND case_id = ${caseId}`
  )[0];
  const prevPayload =
    cur?.payload && typeof cur.payload === "object" && !Array.isArray(cur.payload) ? cur.payload : {};
  const nextPayload =
    patch.payload !== undefined && patch.payload !== null && typeof patch.payload === "object"
      ? { ...prevPayload, ...patch.payload }
      : prevPayload;
  const next = {
    story: patch.story ?? cur?.story ?? false,
    skill: patch.skill ?? cur?.skill ?? false,
    read_chapters: patch.read ?? patch.read_chapters ?? cur?.read_chapters ?? false,
    notebook: patch.notebook ?? cur?.notebook ?? false,
    decision: patch.decision ?? cur?.decision ?? false,
    submitted: patch.submitted ?? cur?.submitted ?? false,
    pick: patch.pick ?? cur?.pick ?? null,
    payload: nextPayload,
  };
  await db`
    INSERT INTO case_progress (
      clerk_user_id, case_id, story, skill, read_chapters, notebook, decision, submitted, pick, payload, updated_at
    ) VALUES (
      ${userId}, ${caseId}, ${next.story}, ${next.skill}, ${next.read_chapters},
      ${next.notebook}, ${next.decision}, ${next.submitted}, ${next.pick},
      ${JSON.stringify(next.payload)}::jsonb, now()
    )
    ON CONFLICT (clerk_user_id, case_id) DO UPDATE SET
      story = EXCLUDED.story,
      skill = EXCLUDED.skill,
      read_chapters = EXCLUDED.read_chapters,
      notebook = EXCLUDED.notebook,
      decision = EXCLUDED.decision,
      submitted = EXCLUDED.submitted,
      pick = EXCLUDED.pick,
      payload = EXCLUDED.payload,
      updated_at = now()
  `;
  if (next.story || next.skill || next.decision || next.notebook) {
    await db`
      UPDATE assignments SET status = 'in_progress'
      WHERE clerk_user_id = ${userId} AND case_id = ${caseId} AND status = 'assigned'
    `;
  }
  if (next.submitted) {
    await db`
      UPDATE assignments SET status = 'submitted'
      WHERE clerk_user_id = ${userId} AND case_id = ${caseId}
        AND status NOT IN ('complete', 'reviewed', 'revise')
    `;
  }
  return next;
}

export async function saveSubmission(userId, { caseId, pick, work, note }) {
  await ensureSchema();
  const db = getSql();
  const rows = await db`
    INSERT INTO submissions (clerk_user_id, case_id, pick, work, note)
    VALUES (${userId}, ${caseId}, ${pick || null}, ${work ? JSON.stringify(work) : null}::jsonb, ${note || null})
    RETURNING id, created_at
  `;
  await patchProgress(userId, caseId, { submitted: true, decision: true, pick: pick || undefined });
  await db`
    UPDATE assignments SET status = 'submitted'
    WHERE clerk_user_id = ${userId} AND case_id = ${caseId}
      AND status IN ('assigned', 'in_progress', 'revise')
  `;
  return rows[0];
}

export async function setWeeklyGoal(userId, goal) {
  await ensureSchema();
  const db = getSql();
  await db`
    UPDATE learners SET weekly_goal = ${goal}, updated_at = now()
    WHERE clerk_user_id = ${userId}
  `;
}

export async function logDbEvent(userId, { caseId, type, payload, clientEventId, step, ts }) {
  await ensureSchema();
  const db = getSql();
  const body = { ...(payload || {}), ...(step ? { step } : {}) };
  if (clientEventId) {
    const dupe = await db`
      SELECT 1 FROM events
      WHERE clerk_user_id = ${userId} AND client_event_id = ${clientEventId}
      LIMIT 1
    `;
    if (dupe.length) return;
    await db`
      INSERT INTO events (clerk_user_id, case_id, type, payload, client_event_id, created_at)
      VALUES (
        ${userId},
        ${caseId || null},
        ${type},
        ${JSON.stringify(body)}::jsonb,
        ${clientEventId},
        ${ts ? new Date(ts) : new Date()}
      )
    `;
    return;
  }
  await db`
    INSERT INTO events (clerk_user_id, case_id, type, payload, created_at)
    VALUES (
      ${userId},
      ${caseId || null},
      ${type},
      ${JSON.stringify(body)}::jsonb,
      ${ts ? new Date(ts) : new Date()}
    )
  `;
}

export async function getSelfAssessment(userId) {
  await ensureSchema();
  const db = getSql();
  const [row] = await db`
    SELECT self_assessment FROM learners WHERE clerk_user_id = ${userId}
  `;
  return row?.self_assessment ?? null;
}

export async function saveSelfAssessment(userId, assessment) {
  await ensureSchema();
  const db = getSql();
  const prev = (await getSelfAssessment(userId)) || {};
  const touches =
    assessment.grade_level !== undefined ||
    assessment.current_branch !== undefined ||
    assessment.interests !== undefined;
  const reviewOnly = assessment.reviewed_by_guide === true && !touches;
  const next = {
    grade_level: assessment.grade_level ?? prev.grade_level ?? null,
    current_branch: assessment.current_branch ?? prev.current_branch ?? null,
    interests: assessment.interests ?? prev.interests ?? [],
    reviewed_by_guide: reviewOnly
      ? true
      : touches
        ? false
        : !!prev.reviewed_by_guide,
    updated_at: new Date().toISOString(),
  };
  if (next.grade_level !== null) {
    const g = Number(next.grade_level);
    if (!Number.isInteger(g) || g < 6 || g > 12) {
      throw new Error("Grade level must be 6 through 12");
    }
    next.grade_level = g;
  }
  if (!Array.isArray(next.interests)) {
    throw new Error("interests must be an array of cluster ids");
  }
  await db`
    UPDATE learners SET self_assessment = ${JSON.stringify(next)}::jsonb, updated_at = now()
    WHERE clerk_user_id = ${userId}
  `;
  return next;
}

export async function completedCaseIds(userId) {
  await ensureSchema();
  const db = getSql();
  const rows = await db`
    SELECT a.case_id
    FROM assignments a
  WHERE a.clerk_user_id = ${userId} AND a.status = 'complete'
  `;
  return new Set(rows.map((r) => r.case_id));
}

export async function guideAssignCase(guideId, learnerId, { caseId, dueOn }) {
  if (!isShippedCaseId(caseId)) throw new Error("That case is not assignable yet");
  await ensureSchema();
  const meta = SHIPPED_CASES.find((c) => c.id === caseId);
  const db = getSql();
  const rows = await db`
    INSERT INTO assignments (clerk_user_id, case_id, case_title, status, due_on)
    VALUES (${learnerId}, ${caseId}, ${meta.title}, 'assigned', ${dueOn || null})
    ON CONFLICT (clerk_user_id, case_id) DO UPDATE SET
      case_title = EXCLUDED.case_title,
      due_on = COALESCE(EXCLUDED.due_on, assignments.due_on),
      status = CASE
        WHEN assignments.status = 'complete' THEN assignments.status
        ELSE 'assigned'
      END
    RETURNING id, clerk_user_id, case_id, case_title, status, assigned_on, due_on
  `;
  await logDbEvent(guideId, {
    caseId,
    type: "guide_assign",
    payload: { learner_id: learnerId, case_id: caseId, due_on: dueOn || null },
  });
  return rows[0];
}

export async function listLearnersForGuide() {
  await ensureSchema();
  const db = getSql();
  return db`
    SELECT clerk_user_id, display_name, email, weekly_goal, self_assessment, consent, created_at, updated_at
    FROM learners
    ORDER BY display_name ASC, created_at ASC
  `;
}

export async function listGuideAssignmentRows() {
  await ensureSchema();
  const db = getSql();
  const rows = await db`
    SELECT
      l.clerk_user_id,
      l.display_name,
      l.self_assessment,
      a.case_id,
      a.case_title,
      a.status,
      a.assigned_on,
      a.due_on,
      a.reviewed_at,
      p.submitted AS progress_submitted,
      p.updated_at AS progress_updated_at
    FROM learners l
    LEFT JOIN assignments a ON a.clerk_user_id = l.clerk_user_id
    LEFT JOIN case_progress p
      ON p.clerk_user_id = a.clerk_user_id AND p.case_id = a.case_id
    ORDER BY l.display_name, a.assigned_on NULLS LAST
  `;
  const journeySeen = new Set();
  return rows.map((row) => {
    const sa = row.self_assessment || {};
    const pending =
      Array.isArray(sa.interests) &&
      sa.interests.length > 0 &&
      !sa.reviewed_by_guide &&
      !journeySeen.has(row.clerk_user_id);
    if (pending) journeySeen.add(row.clerk_user_id);
    return {
      ...row,
      _journey_pending: pending,
    };
  });
}

export async function listSubmissionsForGuide(limit = 100) {
  await ensureSchema();
  const db = getSql();
  const cap = Math.min(Math.max(Number(limit) || 100, 1), 200);
  return db`
    SELECT s.id, s.clerk_user_id, l.display_name, s.case_id, s.pick, s.work, s.note, s.created_at,
           a.status AS assignment_status,
           a.provisional_feedback,
           a.outcome,
           a.guide_note
    FROM submissions s
    JOIN learners l ON l.clerk_user_id = s.clerk_user_id
    LEFT JOIN assignments a ON a.clerk_user_id = s.clerk_user_id AND a.case_id = s.case_id
    ORDER BY s.created_at DESC
    LIMIT ${cap}
  `;
}

export async function getSubmissionById(id) {
  await ensureSchema();
  const db = getSql();
  const sid = Number(id);
  if (!Number.isInteger(sid) || sid < 1) return null;
  const rows = await db`
    SELECT id, clerk_user_id, case_id, pick, work, note, created_at
    FROM submissions WHERE id = ${sid}
  `;
  return rows[0] || null;
}

export async function saveAssignmentProvisional(learnerId, caseId, provisional) {
  await ensureSchema();
  const db = getSql();
  const rows = await db`
    UPDATE assignments SET
      provisional_feedback = ${JSON.stringify(provisional)}::jsonb
    WHERE clerk_user_id = ${learnerId} AND case_id = ${caseId}
    RETURNING id, clerk_user_id, case_id, provisional_feedback
  `;
  if (!rows.length) throw new Error("No assignment for that learner and case");
  return rows[0];
}

export async function confirmAssignmentOutcome(
  guideId,
  learnerId,
  caseId,
  { status, guideNote, outcome, provisionalFeedback },
) {
  await ensureSchema();
  const db = getSql();
  const nextStatus = status || "reviewed";
  if (!ASSIGNMENT_STATUSES.has(nextStatus)) {
    throw new Error("Invalid assignment status");
  }
  const allowed = new Set(["reviewed", "complete", "revise"]);
  if (!allowed.has(nextStatus)) {
    throw new Error("Guide outcome must be reviewed, complete, or revise");
  }
  const rows = await db`
    UPDATE assignments SET
      status = ${nextStatus},
      guide_note = ${guideNote || null},
      outcome = ${outcome ? JSON.stringify(outcome) : null}::jsonb,
      provisional_feedback = ${provisionalFeedback ? JSON.stringify(provisionalFeedback) : null}::jsonb,
      reviewed_at = now()
    WHERE clerk_user_id = ${learnerId} AND case_id = ${caseId}
    RETURNING *
  `;
  if (!rows.length) throw new Error("No assignment for that learner and case");
  const stampedId = Number(outcome?.submission_id);
  const target = Number.isInteger(stampedId) && stampedId > 0
    ? await db`
        SELECT id FROM submissions
        WHERE id = ${stampedId} AND clerk_user_id = ${learnerId} AND case_id = ${caseId}
      `
    : await db`
        SELECT id FROM submissions
        WHERE clerk_user_id = ${learnerId} AND case_id = ${caseId}
        ORDER BY created_at DESC, id DESC
        LIMIT 1
      `;
  if (target.length) {
    await db`
      UPDATE submissions SET
        guide_note = ${guideNote || null},
        outcome = ${outcome ? JSON.stringify(outcome) : null}::jsonb,
        review_status = ${nextStatus},
        reviewed_at = now()
      WHERE id = ${target[0].id}
    `;
  }
  await logDbEvent(guideId, {
    caseId,
    type: "guide_confirm",
    payload: { learner_id: learnerId, status: nextStatus, submission_id: target[0]?.id || null },
  });
  return rows[0];
}

export async function getHeroCaseFeedback(userId, caseId) {
  await ensureSchema();
  const db = getSql();
  const { publicOutcome } = await import("./learnerPathway.js");
  const [assignment] = await db`
  SELECT case_id, case_title, status, guide_note, outcome, reviewed_at
  FROM assignments
  WHERE clerk_user_id = ${userId} AND case_id = ${caseId}
  `;
  if (!assignment) return null;
  const [progress] = await db`
    SELECT story, skill, read_chapters, notebook, decision, submitted, pick, payload, updated_at
    FROM case_progress
    WHERE clerk_user_id = ${userId} AND case_id = ${caseId}
  `;
  const submissions = await db`
    SELECT id, pick, created_at, review_status, reviewed_at
    FROM submissions
    WHERE clerk_user_id = ${userId} AND case_id = ${caseId}
    ORDER BY created_at DESC, id DESC
    LIMIT 5
  `;
  const official =
    assignment.status === "reviewed" ||
    assignment.status === "complete" ||
    assignment.status === "revise";
  const latest = submissions[0] || null;
  return {
    case_id: assignment.case_id,
    case_title: assignment.case_title,
    status: assignment.status,
    guide_note: official ? assignment.guide_note || null : null,
    outcome: official ? publicOutcome(assignment.outcome) : null,
    reviewed_at: official ? assignment.reviewed_at : null,
    progress: progress
      ? {
          story: !!progress.story,
          skill: !!progress.skill,
          notebook: !!progress.notebook,
          decision: !!progress.decision,
          submitted: !!progress.submitted,
          pick: progress.pick,
          notebook_draft:
            progress.payload && typeof progress.payload === "object"
              ? progress.payload.notebook_draft ?? null
              : null,
          updated_at: progress.updated_at,
        }
      : null,
    latest_submission: latest
      ? { id: String(latest.id), pick: latest.pick, created_at: latest.created_at }
      : null,
    submission_count: submissions.length,
  };
}

export async function loadLearnerPathwayRows(userId) {
  await ensureSchema();
  const db = getSql();
  const [learner] = await db`
    SELECT clerk_user_id, display_name, email, weekly_goal, self_assessment
    FROM learners WHERE clerk_user_id = ${userId}
  `;
  if (!learner) return null;
  const assignments = await db`
    SELECT
      a.case_id, a.case_title, a.status, a.guide_note, a.outcome, a.provisional_feedback,
      p.story, p.skill, p.notebook, p.decision, p.submitted, p.updated_at AS progress_updated_at
    FROM assignments a
    LEFT JOIN case_progress p
      ON p.clerk_user_id = a.clerk_user_id AND p.case_id = a.case_id
    WHERE a.clerk_user_id = ${userId}
    ORDER BY a.assigned_on ASC, a.id ASC
  `;
  const submissions = await db`
    SELECT id, case_id, pick, work, note, created_at, guide_note, outcome, review_status, reviewed_at
    FROM submissions
    WHERE clerk_user_id = ${userId}
    ORDER BY created_at ASC, id ASC
  `;
  return { learner, assignments, submissions };
}

export async function saveLearnerConsent(userId, patch) {
  await ensureSchema();
  const db = getSql();
  const [row] = await db`SELECT consent FROM learners WHERE clerk_user_id = ${userId}`;
  const prev = row?.consent || {};
  const next = {
    ...prev,
    ...patch,
    updated_at: new Date().toISOString(),
  };
  if (patch.parent_consent === true && !next.consented_at) {
    next.consented_at = new Date().toISOString();
  }
  await db`
    UPDATE learners SET consent = ${JSON.stringify(next)}::jsonb, updated_at = now()
    WHERE clerk_user_id = ${userId}
  `;
  return next;
}

export async function getLearnerEmail(userId) {
  await ensureSchema();
  const db = getSql();
  const [row] = await db`
    SELECT email FROM learners WHERE clerk_user_id = ${userId}
  `;
  return row?.email || null;
}

export async function getLearnerConsent(userId) {
  await ensureSchema();
  const db = getSql();
  const [row] = await db`SELECT consent FROM learners WHERE clerk_user_id = ${userId}`;
  return row?.consent ?? {};
}

export async function listEvents(userId, limit = 500) {
  await ensureSchema();
  const db = getSql();
  const cap = Math.min(Math.max(Number(limit) || 500, 1), 500);
  const rows = await db`
    SELECT case_id, type, payload, client_event_id, created_at
    FROM events
    WHERE clerk_user_id = ${userId}
    ORDER BY created_at ASC, id ASC
    LIMIT ${cap}
  `;
  return rows.map((row) => ({
    id: row.client_event_id || `db-${row.created_at}`,
    learner: userId,
    caseId: row.case_id || undefined,
    step: typeof row.payload?.step === "string" ? row.payload.step : undefined,
    type: row.type,
    payload: row.payload,
    ts: new Date(row.created_at).toISOString(),
  }));
}
