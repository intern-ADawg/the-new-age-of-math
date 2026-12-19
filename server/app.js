import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { requireAuth } from "./auth.js";
import { requireGuide } from "./guideAuth.js";
import { loadGuideExceptions } from "./guideExceptions.js";
import { listDrafts, readDraft, saveDraft } from "./deskStore.js";
import { readReview, saveReview } from "./reviewStore.js";
import { caseLibraryRoot, readCasePage } from "./casePage.js";
import { listStoryAudio } from "./storyAudio.js";
import { coachLabel, runCoach } from "./coach.js";
import {
  assignCase,
  buildStudentState,
  ensureLearner,
  ensureSchema,
  getSelfAssessment,
  listEvents,
  logDbEvent,
  patchProgress,
  saveSelfAssessment,
  saveSubmission,
  setWeeklyGoal,
  listLearnersForGuide,
  listSubmissionsForGuide,
  getSubmissionById,
  saveAssignmentProvisional,
  confirmAssignmentOutcome,
  guideAssignCase,
  getLearnerConsent,
  saveLearnerConsent,
  loadLearnerPathwayRows,
  getHeroCaseFeedback,
} from "./db.js";
import { corpusAvailable, readmodelSourceKind } from "./corpus.js";
import { corpusMeta, suggestForUser } from "./studentSuggest.js";
import { isGuide } from "./guideAuth.js";
import { buildCurriculumMap } from "./curriculumMap.js";
import { buildApprovedCaseLibrary, getApprovedCase } from "./approvedCaseLibrary.js";
import { SHIPPED_CASES } from "./shippedCases.js";
import { shapeLearnerPathway } from "./learnerPathway.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SUBMISSIONS = path.join(ROOT, "submissions");

function deskWritesBlocked() {
  return !!process.env.VERCEL && process.env.DESK_FS_OK !== "1";
}

function slug(text) {
  return (
    String(text)
      .replace(/[^A-Za-z0-9._-]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "unknown"
  );
}

const app = express();

const origins = [
  "http://127.0.0.1:5173",
  "http://localhost:5173",
  process.env.APP_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || origins.includes(origin) || /\.vercel\.app$/.test(origin || "")) {
        cb(null, true);
      } else {
        cb(null, true); // allow preview URLs
      }
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  let db = "missing";
  try {
    if (process.env.DATABASE_URL) {
      await ensureSchema();
      db = "ok";
    }
  } catch (e) {
    db = e instanceof Error ? e.message : "error";
  }
  res.json({
    ok: true,
    db,
    corpus: corpusAvailable() ? "ok" : "missing",
    readmodel_source: readmodelSourceKind(),
    coach: coachLabel(),
    clerk: process.env.CLERK_SECRET_KEY ? "ok" : "missing",
  });
});

app.get("/api/desk/case-page/:id", requireAuth, (req, res) => {
  try {
    const html = readCasePage(caseLibraryRoot(), req.params.id);
    if (!html) {
      res.status(404).json({ error: "No published page for that case" });
      return;
    }
    res.json({ html });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "case page failed" });
  }
});

app.get("/api/desk/story-audio/:id", requireAuth, (req, res) => {
  try {
    res.json({ clips: listStoryAudio(ROOT, req.params.id) });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "story audio failed" });
  }
});

app.get("/api/desk/port-intake-gaps", requireAuth, async (_req, res) => {
  try {
    const { machineIntakeGapCountForCase } = await import("./caseAssignGate.js");
    const { register } = await import("tsx/esm/api");
    register();
    const { PORT_BACKLOG_IDS } = await import("../src/desk/portBacklog.ts");
    const gaps = {};
    const signOffs = {};
    for (const id of PORT_BACKLOG_IDS) {
      gaps[id] = await machineIntakeGapCountForCase(id);
      try {
        const review = readReview(ROOT, id);
        const answer = review?.answer;
        signOffs[id] = answer === "yes" || answer === "not-yet" ? answer : "unset";
      } catch {
        signOffs[id] = "unset";
      }
    }
    res.json({ gaps, signOffs });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "port intake gaps failed" });
  }
});

app.get("/api/desk/reviews/:id", requireAuth, (req, res) => {
  try {
    const review = readReview(ROOT, req.params.id);
    if (!review) {
      res.status(404).json({ error: "No review with that id in this app" });
      return;
    }
    res.json(review);
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "review read failed" });
  }
});

app.post("/api/desk/reviews", requireAuth, async (req, res) => {
  if (deskWritesBlocked()) {
    res.status(503).json({
      error:
        "Desk review save is not durable on this host. Commit desk-reviews locally or enable DESK_STORE=neon (Cloud-3).",
      code: "desk_fs_unavailable",
    });
    return;
  }
  try {
    const body = req.body || {};
    const id = body.id;
    if (typeof id === "string" && /^[a-z0-9-]{1,80}$/.test(id)) {
      const { register } = await import("tsx/esm/api");
      register();
      const { machineIntakeGapCount } = await import("../src/desk/machineIntake.ts");
      const clips = listStoryAudio(ROOT, id);
      const gaps = machineIntakeGapCount(id, clips);
      if (gaps > 0) {
        res.status(400).json({
          error: `Machine intake has ${gaps} gap(s). Sign-off is blocked until intake is green (MB2-14).`,
        });
        return;
      }
    }
    res.json(saveReview(ROOT, body));
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "review save failed" });
  }
});

app.get("/api/desk/drafts", requireAuth, (_req, res) => {
  try {
    res.json(listDrafts(ROOT));
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "draft list failed" });
  }
});

app.get("/api/desk/drafts/:id", requireAuth, (req, res) => {
  try {
    const draft = readDraft(ROOT, req.params.id);
    if (!draft) {
      res.status(404).json({ error: "No draft with that id in this app" });
      return;
    }
    res.json(draft);
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "draft read failed" });
  }
});

app.post("/api/desk/drafts", requireAuth, (req, res) => {
  if (deskWritesBlocked()) {
    res.status(503).json({
      error:
        "Desk draft save is not durable on this host. Commit desk-drafts locally or enable DESK_STORE=neon (Cloud-3).",
      code: "desk_fs_unavailable",
    });
    return;
  }
  try {
    const stored = saveDraft(ROOT, req.body || {});
    res.json(stored);
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "draft save failed" });
  }
});

app.post("/api/student/bootstrap", requireAuth, async (req, res) => {
  try {
    const { displayName, email } = req.body || {};
    await ensureLearner(req.userId, { displayName, email });
    const state = await buildStudentState(req.userId);
    res.json(state);
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "bootstrap failed" });
  }
});

app.get("/api/student/state", requireAuth, async (req, res) => {
  try {
    let state = await buildStudentState(req.userId);
    if (!state) {
      await ensureLearner(req.userId, {
        displayName: "Hero",
        email: null,
      });
      state = await buildStudentState(req.userId);
    }
    res.json(state);
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "state failed" });
  }
});

app.post("/api/student/goal", requireAuth, async (req, res) => {
  try {
    const goal = String(req.body?.goal || "").trim();
    await setWeeklyGoal(req.userId, goal);
    res.json({ ok: true, goal });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "goal failed" });
  }
});

app.get("/api/student/shipped-cases", requireAuth, (_req, res) => {
  res.json({ cases: SHIPPED_CASES });
});

app.get("/api/corpus/meta", requireAuth, (_req, res) => {
  try {
    res.json(corpusMeta());
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "corpus meta failed" });
  }
});

app.get("/api/student/self-assessment", requireAuth, async (req, res) => {
  try {
    const assessment = await getSelfAssessment(req.userId);
    res.json({ assessment });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "self-assessment read failed" });
  }
});

app.post("/api/student/self-assessment", requireAuth, async (req, res) => {
  try {
    await ensureLearner(req.userId, { displayName: "Hero", email: null });
    const body = req.body || {};
    const assessment = await saveSelfAssessment(req.userId, {
      grade_level: body.grade_level,
      current_branch: body.current_branch,
      interests: body.interests,
    });
    res.json({ ok: true, assessment });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "self-assessment save failed" });
  }
});

app.get("/api/guide/whoami", requireAuth, (req, res) => {
  const guide = isGuide(req.userId, req.auth, req.userEmail);
  res.json({
    guide,
    hero: true,
    email: req.userEmail || null,
    dual: guide,
    reason: guide
      ? "allowed"
      : req.userEmail
        ? "email_not_on_guide_list"
        : "email_unknown_check_bootstrap_or_restart_api",
  });
});

app.get("/api/guide/curriculum-map", requireAuth, requireGuide, (_req, res) => {
  try {
    res.json(buildCurriculumMap());
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "curriculum map failed" });
  }
});

app.get("/api/guide/case-library", requireAuth, requireGuide, (_req, res) => {
  try {
    res.json(buildApprovedCaseLibrary());
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "case library failed" });
  }
});

app.get("/api/guide/case-library/:id", requireAuth, requireGuide, (req, res) => {
  try {
    const out = getApprovedCase(req.params.id);
    if (!out.available) {
      res.json(out);
      return;
    }
    if (!out.case) {
      res.status(404).json({ error: "That case is not in the approved library" });
      return;
    }
    res.json(out);
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "case library lookup failed" });
  }
});

app.get("/api/guide/exceptions", requireAuth, requireGuide, async (_req, res) => {
  try {
    res.json(await loadGuideExceptions());
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "guide exceptions failed" });
  }
});

app.get("/api/guide/dashboard", requireAuth, requireGuide, async (_req, res) => {
  try {
    const { exceptions, counts, total } = await loadGuideExceptions();
    const learners = await listLearnersForGuide();
    const submissions = await listSubmissionsForGuide(50);
    res.json({
      exceptions,
      exception_counts: counts,
      exception_total: total,
      learners: learners.map((l) => ({
        id: l.clerk_user_id,
        display_name: l.display_name,
        email: l.email,
        self_assessment: l.self_assessment,
        consent: l.consent,
      })),
      submissions,
      corpus: corpusMeta(),
      case_library: buildApprovedCaseLibrary(),
    });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "guide dashboard failed" });
  }
});

app.get("/api/guide/learners/:learnerId", requireAuth, requireGuide, async (req, res) => {
  try {
    const rows = await loadLearnerPathwayRows(req.params.learnerId);
    if (!rows) {
      res.status(404).json({ error: "No profile for that child" });
      return;
    }
    res.json(shapeLearnerPathway({ ...rows, audience: "guide" }));
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "learner profile failed" });
  }
});

app.get("/api/student/pathway", requireAuth, async (req, res) => {
  try {
    const rows = await loadLearnerPathwayRows(req.userId);
    if (!rows) {
      res.status(404).json({ error: "No profile yet" });
      return;
    }
    res.json(shapeLearnerPathway({ ...rows, audience: "hero" }));
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "pathway failed" });
  }
});

app.get("/api/student/case/:caseId/feedback", requireAuth, async (req, res) => {
  try {
    const caseId = String(req.params.caseId || "").trim();
    if (!caseId) {
      res.status(400).json({ error: "caseId required" });
      return;
    }
    const row = await getHeroCaseFeedback(req.userId, caseId);
    if (!row) {
      res.status(404).json({ error: "No assignment for this case" });
      return;
    }
    res.json(row);
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "feedback failed" });
  }
});

app.get("/api/guide/suggest/:learnerId", requireAuth, requireGuide, async (req, res) => {
  try {
    const out = await suggestForUser(req.params.learnerId, Number(req.query.limit) || 5);
    res.json(out);
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "suggest failed" });
  }
});

app.post("/api/guide/assign", requireAuth, requireGuide, async (req, res) => {
  try {
    const learnerId = String(req.body?.clerk_user_id || "").trim();
    const caseId = String(req.body?.caseId || "").trim();
    const dueOn = req.body?.due_on ? String(req.body.due_on).slice(0, 10) : null;
    if (!learnerId || !caseId) {
      res.status(400).json({ error: "clerk_user_id and caseId required" });
      return;
    }
    const row = await guideAssignCase(req.userId, learnerId, { caseId, dueOn });
    res.json({ ok: true, assignment: row });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "assign failed";
    res.status(msg.includes("not assignable") ? 400 : 500).json({ error: msg });
  }
});

app.post("/api/guide/grade", requireAuth, requireGuide, async (req, res) => {
  try {
    const submissionId = Number(req.body?.submission_id);
    if (!submissionId) {
      res.status(400).json({ error: "submission_id required" });
      return;
    }
    const submission = await getSubmissionById(submissionId);
    if (!submission) {
      res.status(404).json({ error: "No submission with that id" });
      return;
    }
    const { gradeSubmissionProvisional, validateProvisionalFeedback } = await import("./grader.js");
    const provisional = await gradeSubmissionProvisional(submission);
    const err = validateProvisionalFeedback(provisional);
    if (err) {
      res.status(502).json({ error: err });
      return;
    }
    const row = await saveAssignmentProvisional(
      submission.clerk_user_id,
      submission.case_id,
      provisional,
    );
    res.json({ ok: true, provisional_feedback: row.provisional_feedback });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "grade failed" });
  }
});

app.post("/api/guide/confirm", requireAuth, requireGuide, async (req, res) => {
  try {
    const learnerId = String(req.body?.clerk_user_id || "").trim();
    const caseId = String(req.body?.caseId || "").trim();
    const status = String(req.body?.status || "reviewed").trim();
    const guideNote = String(req.body?.guide_note || "").trim();
    let outcome = req.body?.outcome ?? null;
    let provisionalFeedback = req.body?.provisional_feedback ?? null;
    const hasStructuredProvisional = provisionalFeedback?.criteria && provisionalFeedback?.version === 1;
    const hasStructuredOutcome = outcome?.criteria && outcome?.version === 1;
    if (!hasStructuredOutcome && hasStructuredProvisional && status === "reviewed") {
      const { outcomeFromProvisional } = await import("./grader.js");
      outcome = outcomeFromProvisional(provisionalFeedback, {
        submissionId: provisionalFeedback.submission_id ?? outcome?.submission_id,
        pick: outcome?.pick ?? null,
      });
    }
    if (!hasStructuredProvisional && !provisionalFeedback && status === "reviewed" && !hasStructuredOutcome) {
      provisionalFeedback = {
        draft: true,
        summary: "Provisional AI rubric placeholder — guide-only until calibration (R3).",
        generated_at: new Date().toISOString(),
      };
    }
    if (!learnerId || !caseId) {
      res.status(400).json({ error: "clerk_user_id and caseId required" });
      return;
    }
    const row = await confirmAssignmentOutcome(req.userId, learnerId, caseId, {
      status,
      guideNote,
      outcome,
      provisionalFeedback,
    });
    res.json({ ok: true, assignment: row });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "confirm failed" });
  }
});

app.post("/api/desk/review-journey", requireAuth, requireGuide, async (req, res) => {
  try {
    const userId = String(req.body?.clerk_user_id || req.userId);
    const current = await getSelfAssessment(userId);
    if (!current?.interests?.length) {
      res.status(400).json({ error: "No interests on file for that learner" });
      return;
    }
    const assessment = await saveSelfAssessment(userId, { reviewed_by_guide: true });
    res.json({ ok: true, assessment });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "review failed" });
  }
});

app.get("/api/student/suggest", requireAuth, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 5;
    const out = await suggestForUser(req.userId, limit);
    res.json(out);
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "suggest failed" });
  }
});

app.post("/api/student/assign", requireAuth, async (req, res) => {
  try {
    const caseId = String(req.body?.caseId || "").trim();
    if (!caseId) {
      res.status(400).json({ error: "caseId required" });
      return;
    }
    const row = await assignCase(req.userId, caseId);
    res.json({ ok: true, assignment: row });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "assign failed";
    const status = msg.includes("not assignable") ? 400 : 500;
    res.status(status).json({ error: msg });
  }
});

app.get("/api/student/events", requireAuth, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 500;
    const events = await listEvents(req.userId, limit);
    res.json({ events });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "events failed" });
  }
});

app.post("/api/student/progress", requireAuth, async (req, res) => {
  try {
    const caseId = String(req.body?.caseId || "").trim();
    if (!caseId) {
      res.status(400).json({ error: "caseId required" });
      return;
    }
    const progress = await patchProgress(req.userId, caseId, req.body || {});
    res.json({ ok: true, progress });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "progress failed" });
  }
});

app.post("/api/events", requireAuth, async (req, res) => {
  try {
    const body = req.body || {};
    await logDbEvent(req.userId, {
      caseId: body.caseId,
      type: String(body.type || "event"),
      payload: body.payload || {},
      clientEventId: body.id ? String(body.id) : undefined,
      step: body.step,
      ts: body.ts,
    });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "log failed" });
  }
});

app.get("/api/student/consent", requireAuth, async (req, res) => {
  try {
    const consent = await getLearnerConsent(req.userId);
    res.json({ consent });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "consent read failed" });
  }
});

app.post("/api/student/consent", requireAuth, async (req, res) => {
  try {
    const body = req.body || {};
    const consent = await saveLearnerConsent(req.userId, {
      parent_consent: body.parent_consent === true,
      guardian_name: body.guardian_name ? String(body.guardian_name).trim() : undefined,
      learner_ack: body.learner_ack === true,
    });
    res.json({ ok: true, consent });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : "consent save failed" });
  }
});

app.post("/api/coach", requireAuth, async (req, res) => {
  try {
    const consent = await getLearnerConsent(req.userId);
    if (!process.env.CONSENT_OPTIONAL && !consent.parent_consent) {
      res.status(403).json({
        error: "Parent or guardian consent is required before using Coach (R5). Complete the consent step on Profile.",
        code: "consent_required",
      });
      return;
    }
    const out = await runCoach(req.body || {});
    if (!out.ok) {
      const status = out.code === "missing_key" ? 503 : 502;
      res.status(status).json({ error: out.error, via: "openrouter" });
      return;
    }
    res.json({ reply: out.reply, via: out.via, model: out.model });
  } catch {
    res.status(502).json({
      error: "The coach request failed. Try again in a moment.",
      via: "openrouter",
    });
  }
});

app.post("/api/submit", requireAuth, async (req, res) => {
  try {
    const body = req.body || {};
    const caseId = slug(String(body.case_id || body.caseId || ""));
    const work = body.work || null;
    const pick = body.pick || null;
    const note = String(body.note || body.answer_text || "").trim();

    if (!pick && !work && !note) {
      res.status(400).json({ error: "Nothing to submit — pick a side or finish notebook work" });
      return;
    }

    const row = await saveSubmission(req.userId, { caseId, pick, work, note });

    const exportMirror =
      process.env.SUBMISSION_EXPORT === "1" ||
      (!process.env.VERCEL && process.env.SUBMISSION_EXPORT !== "0");
    if (exportMirror) {
      try {
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        const id = `${stamp}-${slug(req.userId)}`;
        const folder = path.join(SUBMISSIONS, caseId, id);
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(
          path.join(folder, "submission.json"),
          JSON.stringify(
            {
              case_id: caseId,
              clerk_user_id: req.userId,
              pick,
              note,
              work,
              db_id: row.id,
              submitted_at: row.created_at,
            },
            null,
            2,
          ),
        );
      } catch {
        // Optional export only — Neon row is the source of truth.
      }
    }

    res.json({ ok: true, id: String(row.id) });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "Submit failed" });
  }
});

export default app;
