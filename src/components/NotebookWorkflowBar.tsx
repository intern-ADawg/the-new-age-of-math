import type { CheckSummary } from "../lib/notebookWorkflow";
import { workflowNudge } from "../lib/notebookWorkflow";
import type { NotebookSaveState } from "../hooks/useNotebookDraft";
import styles from "./NotebookWorkflowBar.module.css";
import { CaseTerms } from "./TermText";

function saveLabel(state: NotebookSaveState, savedAt: string | null) {
  if (state === "saving") return "Saving notebook…";
  if (state === "error") return "Offline — saved on this device only";
  if (state === "saved" && savedAt) {
    const t = new Date(savedAt);
    if (!Number.isNaN(t.getTime())) {
      return `Saved ${t.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
    }
    return "Saved to your profile";
  }
  return "Notebook autosave on";
}

type Props = {
  caseId: string;
  saveState: NotebookSaveState;
  savedAt: string | null;
  checks: CheckSummary | undefined;
  pick: string | null;
};

export function NotebookWorkflowBar({ caseId, saveState, savedAt, checks, pick }: Props) {
  const nudge = workflowNudge(checks, pick);
  return (
    <aside className={styles.bar} aria-live="polite">
      <span className={styles.save} data-state={saveState}>
        {saveLabel(saveState, savedAt)}
      </span>
      {checks && checks.attempted > 0 && (
        <p className={styles.checks}>
          Checks: {checks.passed} OK
          {checks.failed > 0 ? ` · ${checks.failed} retry` : ""}
        </p>
      )}
      {nudge && (
        <p className={styles.nudge}>
          <CaseTerms caseId={caseId} text={nudge} />
        </p>
      )}
    </aside>
  );
}