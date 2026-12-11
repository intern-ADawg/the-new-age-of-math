import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import { interactiveHrefFor } from "../lib/shippedCases";
import { useStudent } from "../lib/StudentContext";
import styles from "../pages/StudentHome.module.css";

type Suggestion = {
  case_id: string;
  title: string;
  match_score: number;
  why_it_engages?: string;
  domain?: string;
  shipped_in_app?: boolean;
  match_breakdown?: Record<string, number>;
};

function PanelHead({ children }: { children: ReactNode }) {
  return <div className={styles.panelHead}>{children}</div>;
}

export function SuggestedCases() {
  const { state, refresh } = useStudent();
  const [items, setItems] = useState<Suggestion[]>([]);
  const [reason, setReason] = useState<string | null>(null);
  const [assigning, setAssigning] = useState<string | null>(null);

  useEffect(() => {
    if (!state?.learner.self_assessment?.reviewed_by_guide) {
      setItems([]);
      setReason("needs_reviewed_self_assessment");
      return;
    }
    void api<{ suggestions: Suggestion[]; reason: string | null }>("/api/student/suggest?limit=3").then(
      (data) => {
        setItems(data.suggestions || []);
        setReason(data.reason);
      },
      () => {
        setItems([]);
        setReason("error");
      },
    );
  }, [state?.learner.self_assessment]);

  if (!state) return null;

  if (reason === "needs_reviewed_self_assessment") {
    return (
      <section className={styles.panel}>
        <PanelHead>
          <h2>Recommended next</h2>
        </PanelHead>
        <p className={styles.ask}>
          Set your interests on <Link to="/profile">Profile</Link> and ask your guide to review them —
          then cases rank here from the curriculum tree.
        </p>
      </section>
    );
  }

  if (!items.length) return null;

  async function assign(caseId: string) {
    if (!interactiveHrefFor(caseId)) return;
    setAssigning(caseId);
    try {
      await api("/api/student/assign", { method: "POST", json: { caseId } });
      await refresh();
    } finally {
      setAssigning(null);
    }
  }

  return (
    <section className={styles.panel}>
      <PanelHead>
        <h2>Recommended for you</h2>
        <span className={styles.tag}>Curriculum match</span>
      </PanelHead>
      <div className={styles.caseGrid}>
        {items.map((s) => {
          const href = interactiveHrefFor(s.case_id);
          return (
            <article key={s.case_id} className={styles.caseCard}>
              <div className={styles.caseBody}>
                <h3>{s.title}</h3>
                <p className={styles.metaLine}>
                  {s.domain} · score {s.match_score}
                  {s.shipped_in_app ? " · in app" : " · library only"}
                </p>
                {s.why_it_engages && <p className={styles.ask}>{s.why_it_engages}</p>}
                <div className={styles.ctaRow}>
                  {href ? (
                    <>
                      <button
                        type="button"
                        className={styles.primary}
                        disabled={assigning === s.case_id}
                        onClick={() => void assign(s.case_id)}
                      >
                        {assigning === s.case_id ? "Adding…" : "Add to my desk"}
                      </button>
                      <Link className={styles.hint} to={href}>
                        Open →
                      </Link>
                    </>
                  ) : (
                    <span className={styles.hint}>Not in the Hero app yet — ask your guide.</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}