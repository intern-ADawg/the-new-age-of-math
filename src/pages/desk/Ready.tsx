import { DRIVING_AGE_FINDINGS, DRIVING_AGE_RECORDS } from "../../desk/findings";
import { ladder, openStep } from "../../desk/place";
import type { DeskDraft } from "../../desk/rules";
import styles from "./CaseDesk.module.css";

export function Ready({ draft }: { draft: DeskDraft }) {
  const steps = ladder(draft);
  const open = openStep(steps);
  const named = draft.id === "driving-age" ? DRIVING_AGE_FINDINGS : [];

  return (
    <div className={styles.ready}>
      <h2>Where this case is</h2>
      <ol className={styles.ladder}>
        {steps.map((step) => (
          <li key={step.id}>
            <span className={styles.badge}>{stepWord(step.state)}</span>
            <div>
              <strong>{step.label}</strong>
              <p className={styles.detail}>{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.summary}>
        {open
          ? `The open big item is ${open.label}. ${open.detail}`
          : "No big item is open on this record."}
      </p>

      {draft.id === "driving-age" && (
        <>
          <h2>Two records, not one total</h2>
          <ul className={styles.queue}>
            {DRIVING_AGE_RECORDS.map((record) => (
              <li key={record.source}>
                <strong>
                  {record.source}, {record.asOf}
                </strong>
                <span>
                  {record.checksRun} checks run, {record.checksPass} passed, {record.gaps} gaps, {record.blockers}{" "}
                  blockers.
                </span>
              </li>
            ))}
          </ul>
          <h2>The {named.length} Tier 1 gaps</h2>
          <p className={styles.lede}>
            A blocker would stop the case. There are none. A gap is recorded and does not stop the
            script. These three are gaps. The desk does not apply a fix.
          </p>
          <ul className={styles.findings}>
            {named.map((finding) => (
              <li key={finding.id}>
                <span className={`${styles.badge} ${styles.gap}`}>Gap</span>
                <div>
                  <strong>
                    {finding.id} · {finding.name}
                  </strong>
                  <p className={styles.detail}>{finding.what}</p>
                  <p className={styles.rule}>{finding.fix}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function stepWord(state: "done" | "open" | "not-recorded"): string {
  if (state === "done") return "Done";
  if (state === "open") return "Open";
  return "Not recorded";
}
