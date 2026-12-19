import { Link } from "react-router-dom";
import type { CheckSummary } from "../lib/notebookWorkflow";
import { heroStatusLabel, useCaseFeedback } from "../hooks/useCaseFeedback";
import styles from "../pages/case/CaseWork.module.css";
import { CaseTerms } from "./TermText";

const LEVEL_LABEL: Record<string, string> = {
  not_yet: "Not yet",
  proficient: "Proficient",
  exemplary: "Exemplary",
  developing: "Developing",
};

function formatLevel(level: string | undefined) {
  if (!level) return "—";
  return LEVEL_LABEL[level] || level.replaceAll("_", " ");
}

type Props = {
  caseId: string;
  review?: boolean;
  pick: string | null;
  receipt: string | null;
  busy: boolean;
  err: string;
  onSubmit: () => void;
  onClearReceipt?: () => void;
  checksSummary?: CheckSummary;
  readiness?: React.ReactNode;
};

export function CaseSubmitPanel({
  caseId,
  review,
  pick,
  receipt,
  busy,
  err,
  onSubmit,
  onClearReceipt,
  checksSummary,
  readiness,
}: Props) {
  const { feedback, loading } = useCaseFeedback(caseId, receipt);
  const showOfficial =
    feedback &&
    (feedback.status === "reviewed" ||
      feedback.status === "complete" ||
      feedback.status === "revise") &&
    (feedback.guide_note || feedback.outcome?.criteria);

  const awaitingGuide =
    !showOfficial &&
    (receipt ||
      feedback?.status === "submitted" ||
      (feedback?.latest_submission && !showOfficial));

  return (
    <section className={styles.section}>
      <h2>Submit</h2>
      <p className={styles.lede}>
        {review ? (
          <CaseTerms caseId={caseId} text="Desk review mode does not submit student work." />
        ) : (
          <CaseTerms
            caseId={caseId}
            text="One click sends your dilemma pick and notebook work. Your guide confirms the official rubric (Tier T2); draft AI rubric stays guide-only until calibration."
          />
        )}
      </p>

      {showOfficial && (
        <div className={styles.card} style={{ borderColor: "rgba(21,128,61,0.35)" }}>
          <p style={{ margin: 0, fontWeight: 700 }}>Your guide said</p>
          {feedback.guide_note && <p style={{ marginTop: 8 }}>{feedback.guide_note}</p>}
          {feedback.outcome?.criteria && (
            <ul style={{ margin: "12px 0 0", paddingLeft: 18, color: "var(--sub)" }}>
              {Object.entries(feedback.outcome.criteria).map(([key, row]) => (
                <li key={key} style={{ marginBottom: 6 }}>
                  <strong>{key}</strong> · {formatLevel(row.level)}
                  {row.evidence ? (
                    <span style={{ display: "block", fontSize: "0.88rem", marginTop: 2 }}>{row.evidence}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
          {feedback.reviewed_at && (
            <p style={{ fontSize: "0.88rem", color: "var(--sub)", margin: "10px 0 0" }}>
              Confirmed{" "}
              {new Date(feedback.reviewed_at).toLocaleString(undefined, {
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          )}
          {feedback.status === "revise" && onClearReceipt && (
            <div style={{ marginTop: 14 }}>
              <button type="button" className={styles.btn} onClick={onClearReceipt}>
                Submit a revision
              </button>
            </div>
          )}
        </div>
      )}

      {!showOfficial && awaitingGuide && (
        <div
          className={styles.card}
          style={{ background: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.35)" }}
        >
          <p style={{ margin: 0 }}>
            <strong>Submitted.</strong>{" "}
            {receipt ? `Receipt #${receipt}.` : feedback?.latest_submission ? `Receipt #${feedback.latest_submission.id}.` : ""}{" "}
            Status: {heroStatusLabel(feedback?.status || "submitted")}. Your guide will post confirmed feedback here when ready.
          </p>
          <p style={{ fontSize: "0.88rem", color: "var(--sub)", margin: "8px 0 0" }}>
            Provisional AI rubric is visible to your guide only (Tier T1), not shown here.
          </p>
        </div>
      )}

      {!review && !awaitingGuide && !showOfficial && (
        <div className={styles.card}>
          {readiness}
          <ul style={{ margin: "0 0 16px", paddingLeft: 18, color: "var(--sub)" }}>
            <li>
              Pick: <strong>{pick || "not chosen yet"}</strong>
            </li>
            {checksSummary && checksSummary.attempted > 0 && (
              <li>
                Notebook checks: {checksSummary.passed} OK
                {checksSummary.failed > 0 ? `, ${checksSummary.failed} retry` : ""}
              </li>
            )}
          </ul>
          <button type="button" className={styles.btn} disabled={busy} onClick={onSubmit}>
            {busy ? "Sending…" : "Submit to guide"}
          </button>
        </div>
      )}

      {!review && awaitingGuide && !showOfficial && onClearReceipt ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
          <Link className={styles.btn} to="/home">
            Back to home
          </Link>
          <button type="button" className={styles.btnGhost} onClick={onClearReceipt}>
            Submit another revision
          </button>
        </div>
      ) : null}

      {err && <p className={styles.err}>{err}</p>}
      {loading && !feedback && <p className={styles.meta}>Loading assignment status…</p>}
    </section>
  );
}