import { Link } from "react-router-dom";
import styles from "./LearnerPathway.module.css";

export type PathwayRound = {
  round: number;
  id: number;
  created_at: string;
  pick: string | null;
  note: string | null;
  work_summary: string;
  guide_note: string | null;
  outcome: { version?: number; criteria?: Record<string, { level?: string; evidence?: string }> } | null;
  review_status: string | null;
  reviewed_at: string | null;
};

export type PathwayCase = {
  case_id: string;
  case_title: string;
  status: string;
  progress: {
    story: boolean;
    skill: boolean;
    notebook: boolean;
    decision: boolean;
    submitted: boolean;
    updated_at: string | null;
  };
  guide_note: string | null;
  outcome: PathwayRound["outcome"];
  provisional_feedback?: { summary?: string; version?: number; criteria?: Record<string, { level?: string }> } | null;
  rounds: PathwayRound[];
};

const STATUS: Record<string, string> = {
  assigned: "Not started",
  in_progress: "Working",
  submitted: "Submitted",
  reviewed: "Guide reviewed",
  revise: "Revise and resubmit",
  complete: "Complete",
};

function when(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function Criteria({ outcome }: { outcome: PathwayRound["outcome"] }) {
  const criteria = outcome?.criteria;
  if (!criteria) return null;
  return (
    <ul className={styles.criteria}>
      {Object.entries(criteria).map(([key, row]) => (
        <li key={key}>
          <strong>{key}</strong> {row.level || "—"}
          {row.evidence ? <span className={styles.evidence}>{row.evidence}</span> : null}
        </li>
      ))}
    </ul>
  );
}

export function LearnerPathway({
  cases,
  audience,
}: {
  cases: PathwayCase[];
  audience: "hero" | "guide";
}) {
  if (cases.length === 0) {
    return <p className={styles.empty}>No cases on this profile yet.</p>;
  }

  return (
    <div className={styles.list}>
      {cases.map((item) => {
        const steps = [
          item.progress.story ? "Story" : null,
          item.progress.skill ? "Warm-up" : null,
          item.progress.notebook ? "Notebook" : null,
          item.progress.decision ? "Dilemma" : null,
          item.progress.submitted ? "Submitted" : null,
        ].filter(Boolean);
        return (
          <article key={item.case_id} className={styles.case}>
            <header className={styles.caseHead}>
              <div>
                <h3>{item.case_title}</h3>
                <p className={styles.meta}>{STATUS[item.status] || item.status}</p>
              </div>
              {audience === "hero" && (
                <Link to={`/case/${item.case_id}`}>Open case</Link>
              )}
            </header>
            <p className={styles.meta}>{steps.length ? steps.join(" · ") : "No saved steps yet"}</p>
            {item.guide_note && (
              <p className={styles.note}>
                <strong>{audience === "hero" ? "Your guide said. " : "Guide note. "}</strong>
                {item.guide_note}
              </p>
            )}
            <Criteria outcome={item.outcome} />
            {audience === "guide" && item.provisional_feedback && (
              <p className={styles.draft}>
                Draft rubric
                {item.provisional_feedback.summary ? `: ${item.provisional_feedback.summary}` : " on file"}
                {item.provisional_feedback.criteria
                  ? ` — ${Object.entries(item.provisional_feedback.criteria)
                      .map(([key, row]) => `${key} ${row.level || ""}`)
                      .join(", ")}`
                  : ""}
              </p>
            )}
            <ol className={styles.rounds}>
              {item.rounds.map((round) => (
                <li key={round.id}>
                  <p className={styles.roundTitle}>
                    Round {round.round}
                    {when(round.created_at) ? ` · ${when(round.created_at)}` : ""}
                    {round.review_status ? ` · ${STATUS[round.review_status] || round.review_status}` : " · Saved"}
                  </p>
                  {round.pick && <p>Pick: {round.pick}</p>}
                  {round.note && <p>{round.note}</p>}
                  {round.work_summary && <pre className={styles.work}>{round.work_summary}</pre>}
                  {round.guide_note && <p className={styles.note}>{round.guide_note}</p>}
                  <Criteria outcome={round.outcome} />
                </li>
              ))}
              {item.rounds.length === 0 && <li className={styles.meta}>No submission saved yet.</li>}
            </ol>
          </article>
        );
      })}
    </div>
  );
}
