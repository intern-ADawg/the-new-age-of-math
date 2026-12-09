import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { requireAuth } from "./auth.js";
import { listDrafts, readDraft, saveDraft } from "./deskStore.js";
import { readReview, saveReview } from "./reviewStore.js";
import { caseLibraryRoot, readCasePage } from "./casePage.js";
import { listStoryAudio } from "./storyAudio.js";
import { coachLabel, runCoach } from "./coach.js";
import {
  buildStudentState,
  ensureLearner,
  ensureSchema,
  logDbEvent,
  patchProgress,
  saveSubmission,
  setWeeklyGoal,
} from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SUBMISSIONS = path.join(ROOT, "submissions");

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

app.post("/api/desk/reviews", requireAuth, (req, res) => {
  try {
    res.json(saveReview(ROOT, req.body || {}));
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
    await logDbEvent(req.userId, {
      caseId: req.body?.caseId,
      type: String(req.body?.type || "event"),
      payload: req.body?.payload || req.body || {},
    });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "log failed" });
  }
});

app.post("/api/coach", requireAuth, async (req, res) => {
  try {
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
      // Serverless filesystems are read-only — Neon row is the source of truth.
    }

    res.json({ ok: true, id: String(row.id) });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : "Submit failed" });
  }
});

export default app;
