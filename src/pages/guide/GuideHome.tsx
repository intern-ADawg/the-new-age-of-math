import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GuideCaseLibrary, type ApprovedLibrary } from "../../components/guide/GuideCaseLibrary";
import { api } from "../../lib/api";
import styles from "./GuideHome.module.css";

type Exception = {
  kind: string;
  clerk_user_id?: string;
  display_name?: string;
  case_id?: string;
  case_title?: string;
  detail: string;
};

type Learner = {
  id: string;
  display_name: string;
  email?: string | null;
  self_assessment?: {
    interests?: string[];
    reviewed_by_guide?: boolean;
    grade_level?: number;
    current_branch?: string;
  } | null;
};

type ProvisionalFeedback = {
  version?: number;
  guide_only?: boolean;
  model?: string;
  rubric_status?: string;
  criteria?: Record<string, { level: string; evidence?: string }>;
  summary?: string;
};

type Submission = {
  id: number;
  clerk_user_id: string;
  display_name: string;
  case_id: string;
  pick: string | null;
  work: unknown;
  note: string | null;
  created_at: string;
  assignment_status: string | null;
  provisional_feedback?: ProvisionalFeedback | null;
  outcome?: { version?: number; criteria?: Record<string, unknown> } | null;
  guide_note?: string | null;
};

type Suggestion = {
  case_id: string;
  title: string;
  score: number;
  shipped_in_app: boolean;
};

type ExceptionCounts = Record<string, number>;

type Dashboard = {
  exceptions: Exception[];
  exception_counts?: ExceptionCounts;
  exception_total?: number;
  learners: Learner[];
  submissions: Submission[];
  corpus: { available: boolean; branches?: { id: string; label: string }[]; clusters?: { id: string; label: string }[] };
  case_library?: ApprovedLibrary;
};

const COUNT_LABELS: Record<string, string> = {
  JOURNEY_REVIEW: "Journey",
  AWAITING_REVIEW: "Awaiting review",
  OVERDUE: "Overdue",
  NEEDS_RESUBMISSION: "Needs resubmit",
  STALE: "Stale",
  BADGE_ELIGIBLE: "Badge eligible",
  NO_OPEN_WORK: "No open work",
};

export function GuideHome() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [selectedLearner, setSelectedLearner] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  async function refresh() {
    setErr("");
    const dash = await api<Dashboard>("/api/guide/dashboard");
    setData(dash);
    if (!selectedLearner && dash.learners[0]) {
      setSelectedLearner(dash.learners[0].id);
    }
  }

  useEffect(() => {
    refresh().catch((e: unknown) => setErr(e instanceof Error ? e.message : "Load failed"));
  }, []);

  useEffect(() => {
    if (!selectedLearner) return;
    api<{ suggestions: Suggestion[] }>(`/api/guide/suggest/${selectedLearner}?limit=5`)
      .then((out) => setSuggestions(out.suggestions || []))
      .catch(() => setSuggestions([]));
  }, [selectedLearner]);

  async function reviewJourney(userId: string) {
    setBusy(userId);
  try {
      await api("/api/desk/review-journey", { method: "POST", json: { clerk_user_id: userId } });
      setNotice("Journey reviewed — ranked suggestions are active for that Hero.");
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Review failed");
    } finally {
      setBusy("");
    }
  }

  async function generateDraft(sub: Submission) {
    const key = `${sub.id}-grade`;
    setBusy(key);
    try {
      await api("/api/guide/grade", {
        method: "POST",
        json: { submission_id: sub.id },
      });
      setNotice(`Draft rubric (K1–K6) saved for ${sub.display_name} · ${sub.case_id}.`);
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Grade draft failed");
    } finally {
      setBusy("");
    }
  }

  function provisionalSummary(sub: Submission) {
    const p = sub.provisional_feedback;
    if (!p) return null;
    if (p.version === 1 && p.criteria) {
      const levels = Object.entries(p.criteria)
        .map(([k, v]) => `${k}:${v.level}`)
        .join(" ");
      return `Draft rubric (${p.model || "graded"}) — ${levels}`;
    }
    if (p.summary) return p.summary;
    return null;
  }

  async function confirmSubmission(sub: Submission, status: "reviewed" | "complete" | "revise") {
    const key = `${sub.id}-${status}`;
    setBusy(key);
    try {
      await api("/api/guide/confirm", {
        method: "POST",
        json: {
          clerk_user_id: sub.clerk_user_id,
          caseId: sub.case_id,
          status,
          guide_note: status === "revise" ? "Please revise and resubmit." : "",
          provisional_feedback: sub.provisional_feedback ?? undefined,
          outcome:
            sub.outcome?.version === 1 && sub.outcome.criteria
              ? { ...sub.outcome, submission_id: sub.id, pick: sub.pick }
              : { pick: sub.pick, submission_id: sub.id },
        },
      });
      setNotice(`Marked ${sub.display_name} · ${sub.case_id} as ${status}.`);
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Confirm failed");
    } finally {
      setBusy("");
    }
  }

  async function markComplete(userId: string, caseId: string) {
    const key = `${userId}-${caseId}-complete`;
    setBusy(key);
    try {
      await api("/api/guide/confirm", {
        method: "POST",
        json: {
          clerk_user_id: userId,
          caseId,
          status: "complete",
          guide_note: "",
          outcome: null,
        },
      });
      setNotice(`Marked ${caseId} complete for ${userId}.`);
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Complete failed");
    } finally {
      setBusy("");
    }
  }

  function focusLearner(userId?: string) {
    if (!userId) return;
    setSelectedLearner(userId);
    document.getElementById("curriculum-shortlist")?.scrollIntoView({ behavior: "smooth" });
  }

  async function assignCase(userId: string, caseId: string) {
    setBusy(`${userId}-${caseId}`);
    try {
      await api("/api/guide/assign", {
        method: "POST",
        json: { clerk_user_id: userId, caseId },
      });
      setNotice(`Assigned ${caseId} to ${userId}.`);
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Assign failed");
    } finally {
      setBusy("");
    }
  }

  if (err && !data) {
    return (
      <div className={styles.page}>
        <p className={styles.err}>{err}</p>
        <p className={styles.sub}>
          Set <code>GUIDE_USER_IDS</code> to your Clerk user id in <code>.env</code>, or set{" "}
          <code>publicMetadata.role</code> to <code>guide</code> in Clerk.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.page}>
        <p>Loading…</p>
      </div>
    );
  }

  const journey = data.exceptions.filter((e) => e.kind === "JOURNEY_REVIEW");
  const ops = data.exceptions.filter((e) => e.kind !== "JOURNEY_REVIEW");
  const counts = data.exception_counts ?? {};
  const totalExceptions = data.exception_total ?? data.exceptions.length;
  const countEntries = Object.entries(counts).filter(([, n]) => n > 0);

  function matchingSubmission(ex: Exception) {
    if (!ex.clerk_user_id || !ex.case_id) return undefined;
    return data!.submissions.find(
      (s) => s.clerk_user_id === ex.clerk_user_id && s.case_id === ex.case_id,
    );
  }

  return (
    <div className={styles.page}>
      <p className={styles.kicker}>Guide room</p>
      <h1>Exceptions and curriculum</h1>
      <p className={styles.lede}>
        Operations home for Heroes Discovery Studio. Corpus{" "}
        {data.corpus.available ? "is connected" : "is missing — set MATH_BUILDER_READMODEL"}.
      </p>
      {notice && <p className={styles.notice}>{notice}</p>}
      {err && <p className={styles.err}>{err}</p>}

      <section className={styles.section} aria-label="Children">
        <h2>Children</h2>
        <p className={styles.sub}>
          A profile is created when a child signs in. Open it for saved work, guide feedback, and each submit.
        </p>
        {data.learners.length === 0 ? (
          <p className={styles.sub}>No child profiles yet.</p>
        ) : (
          <ul className={styles.list}>
            {data.learners.map((l) => (
              <li key={l.id}>
                <Link to={`/guide/learner/${encodeURIComponent(l.id)}`}>{l.display_name}</Link>
                {l.email ? <span className={styles.sub}> · {l.email}</span> : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section} aria-label="Exception summary">
        <p className={styles.sub}>
          <strong>{totalExceptions}</strong> exception{totalExceptions === 1 ? "" : "s"} · Neon
          assignment + progress (not localStorage).
        </p>
        {countEntries.length > 0 ? (
          <ul className={styles.counts}>
            {countEntries.map(([kind, n]) => (
              <li key={kind}>
                <span className={styles.kind}>{COUNT_LABELS[kind] || kind}</span> {n}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.sub}>Queue clear — no exception kinds flagged.</p>
        )}
      </section>

      <section className={styles.section}>
        <h2>
          Journey review
          {journey.length > 0 && <span className={styles.badge}>{journey.length}</span>}
        </h2>
        {journey.length === 0 ? (
          <p className={styles.sub}>No learners waiting on interest review.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Hero</th>
                <th>Detail</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {journey.map((row) => (
                <tr key={row.clerk_user_id}>
                  <td>{row.display_name}</td>
                  <td>{row.detail}</td>
                  <td>
                    <button
                      type="button"
                      className={styles.btn}
                      disabled={busy === row.clerk_user_id}
                      onClick={() => row.clerk_user_id && void reviewJourney(row.clerk_user_id)}
                    >
                      Confirm interests
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className={styles.section}>
        <h2>
          Exception queue
          {ops.length > 0 && <span className={styles.badge}>{ops.length}</span>}
        </h2>
        {ops.length === 0 ? (
          <p className={styles.sub}>No exceptions right now.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Kind</th>
                <th>Hero</th>
                <th>Case</th>
                <th>Detail</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ops.map((row, i) => {
                const sub = matchingSubmission(row);
                const busyKey =
                  row.kind === "BADGE_ELIGIBLE" && row.clerk_user_id && row.case_id
                    ? `${row.clerk_user_id}-${row.case_id}-complete`
                    : sub
                      ? `${sub.id}-reviewed`
                      : "";
                return (
                  <tr key={`${row.kind}-${row.clerk_user_id}-${row.case_id}-${i}`}>
                    <td>
                      <span className={styles.kind}>{row.kind}</span>
                    </td>
                    <td>{row.display_name || row.clerk_user_id}</td>
                    <td>{row.case_title || row.case_id || "—"}</td>
                    <td>{row.detail}</td>
                    <td className={styles.rowActions}>
                      {row.kind === "AWAITING_REVIEW" && sub && (
                        <button
                          type="button"
                          className={styles.btn}
                          disabled={busy === `${sub.id}-reviewed`}
                          onClick={() => void confirmSubmission(sub, "reviewed")}
                        >
                          Review submission
                        </button>
                      )}
                      {row.kind === "AWAITING_REVIEW" && !sub && row.case_id && (
                        <a className={styles.linkBtn} href="#submission-inbox">
                          Open inbox
                        </a>
                      )}
                      {row.kind === "BADGE_ELIGIBLE" && row.clerk_user_id && row.case_id && (
                        <button
                          type="button"
                          className={styles.btn}
                          disabled={busy === busyKey}
                          onClick={() => void markComplete(row.clerk_user_id!, row.case_id!)}
                        >
                          Mark complete
                        </button>
                      )}
                      {row.kind === "NO_OPEN_WORK" && (
                        <button
                          type="button"
                          className={styles.ghost}
                          onClick={() => focusLearner(row.clerk_user_id)}
                        >
                          Suggest & assign
                        </button>
                      )}
                      {(row.kind === "OVERDUE" || row.kind === "STALE") && row.clerk_user_id && (
                        <button
                          type="button"
                          className={styles.ghost}
                          onClick={() => focusLearner(row.clerk_user_id)}
                        >
                          Assign next
                        </button>
                      )}
                      {row.kind === "NEEDS_RESUBMISSION" && (
                        <span className={styles.sub}>Waiting on Hero</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      <section className={styles.section} id="submission-inbox">
        <h2>Submission inbox</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>When</th>
              <th>Hero</th>
              <th>Case</th>
              <th>Pick</th>
              <th>Draft rubric</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.submissions.map((sub) => (
              <tr key={sub.id}>
                <td>{new Date(sub.created_at).toLocaleString()}</td>
                <td>{sub.display_name}</td>
                <td>{sub.case_id}</td>
                <td>{sub.pick || "—"}</td>
                <td>
                  <p className={styles.sub}>{provisionalSummary(sub) || "—"}</p>
                  <button
                    type="button"
                    className={styles.ghost}
                    disabled={busy === `${sub.id}-grade`}
                    onClick={() => void generateDraft(sub)}
                  >
                    Generate draft
                  </button>
                </td>
                <td className={styles.rowActions}>
                  <button
                    type="button"
                    className={styles.ghost}
                    disabled={busy === `${sub.id}-reviewed`}
                    onClick={() => void confirmSubmission(sub, "reviewed")}
                  >
                    Reviewed
                  </button>
                  <button
                    type="button"
                    className={styles.btn}
                    disabled={busy === `${sub.id}-complete`}
                    onClick={() => void confirmSubmission(sub, "complete")}
                  >
                    Complete
                  </button>
                  <button
                    type="button"
                    className={styles.ghost}
                    disabled={busy === `${sub.id}-revise`}
                    onClick={() => void confirmSubmission(sub, "revise")}
                  >
                    Revise
                  </button>
                </td>
              </tr>
            ))}
            {data.submissions.length === 0 && (
              <tr>
                <td colSpan={6}>No submissions yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className={styles.section} id="curriculum-shortlist">
        <h2>Curriculum shortlist</h2>
        <label className={styles.sub}>
          Hero{" "}
          <select
            className={styles.select}
            value={selectedLearner}
            onChange={(e) => setSelectedLearner(e.target.value)}
          >
            {data.learners.map((l) => (
              <option key={l.id} value={l.id}>
                {l.display_name}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.grid2}>
          <CurriculumSpine corpus={data.corpus} />
          <div className={styles.card}>
            <h3>Suggested cases</h3>
            <ul className={styles.list}>
              {suggestions.map((s) => (
                <li key={s.case_id}>
                  {s.title} ({s.score})
                  {s.shipped_in_app ? (
                    <button
                      type="button"
                      className={styles.btn}
                      style={{ marginLeft: 8 }}
                      disabled={busy === `${selectedLearner}-${s.case_id}`}
                      onClick={() => void assignCase(selectedLearner, s.case_id)}
                    >
                      Assign
                    </button>
                  ) : (
                    <span className={styles.sub}> — not in Hero app yet</span>
                  )}
                </li>
              ))}
              {suggestions.length === 0 && <li className={styles.sub}>No suggestions (corpus or interests).</li>}
            </ul>
            <p className={styles.sub}>
              Assign from the full approved library below. Only cases shipped in the Hero app can be
              assigned.
            </p>
          </div>
        </div>
      </section>

      <GuideCaseLibrary
        library={data.case_library}
        selectedLearner={selectedLearner}
        assignBusy={busy}
        onAssign={(caseId) => void assignCase(selectedLearner, caseId)}
      />

      <p className={styles.sub}>
        <Link to="/guide/curriculum">Curriculum map</Link> (coverage vs dashboard.html) ·{" "}
        <a href="#approved-case-library">Approved case library</a> ·{" "}
        <Link to="/home">Hero desk</Link> · <Link to="/desk">Case desk</Link>
      </p>
    </div>
  );
}

function CurriculumSpine({
  corpus,
}: {
  corpus: Dashboard["corpus"];
}) {
  if (!corpus.available) {
    return (
      <div className={styles.card}>
        <h3>Curriculum spine</h3>
        <p className={styles.sub}>Connect readmodel JSON via MATH_BUILDER_READMODEL.</p>
      </div>
    );
  }
  return (
    <div className={styles.card}>
      <h3>Curriculum spine</h3>
      <p className={styles.sub}>{corpus.branches?.length ?? 0} branches · {corpus.clusters?.length ?? 0} interest clusters</p>
      <ul className={styles.list}>
        {(corpus.branches || []).slice(0, 10).map((b) => (
          <li key={b.id}>{b.label}</li>
        ))}
      </ul>
    </div>
  );
}