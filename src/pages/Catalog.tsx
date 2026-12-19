import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { getCase } from "../data/cases";
import { flagsFromProgress } from "../components/JourneyStrip";
import { useStudent } from "../lib/StudentContext";
import styles from "./Catalog.module.css";

export function Catalog() {
  const { state, loading } = useStudent();

  if (loading) {
    return <p className={styles.sub}>Loading cases…</p>;
  }

  const assigned = state?.assignments || [];

  return (
    <div>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Case catalog</p>
        <h1>Your assigned work</h1>
        <p className={styles.sub}>
          Open a case in-app — story, warm-up, notebook, then one-click Submit. Progress saves to your
          account.
        </p>
      </header>
      <h2 className={styles.week}>Assigned</h2>
      <div className={styles.grid}>
        {assigned.map((a, i) => {
          const meta = getCase(a.case_id);
          const flags = flagsFromProgress(a.progress);
          const label = a.progress.submitted
            ? "Submitted"
            : flags.count
              ? "In progress"
              : "Not started";
          const href = a.interactiveHref || meta?.interactiveHref || `/case/${a.case_id}`;
          return (
            <motion.div
              key={a.case_id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
            >
              <Link className={styles.card} to={href}>
                <span className={styles.tag}>{meta?.tag || "Case"}</span>
                <h3>{a.case_title}</h3>
                <p className={styles.ask}>{meta?.ask || "Open this case in the Hero player."}</p>
                <div className={styles.foot}>
                  <span>{label}</span>
                  <span className={styles.go}>{a.interactiveHref ? "Open →" : "Materials pending"}</span>
                </div>
              </Link>
            </motion.div>
          );
        })}
        {assigned.length === 0 && (
          <p className={styles.sub}>No cases assigned yet. Check back with your guide.</p>
        )}
      </div>
    </div>
  );
}