import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { syncProgress } from "../lib/syncProgress";

export type NotebookSaveState = "idle" | "saving" | "saved" | "error";

type FeedbackProgress = {
  notebook_draft?: Record<string, unknown> | null;
};

/**
 * Debounced autosave of notebook fields to Neon case_progress.payload.notebook_draft.
 * Hydrates once from GET /api/student/case/:caseId/feedback when enabled.
 */
export function useNotebookDraft(
  caseId: string,
  draft: Record<string, unknown> | null,
  opts?: {
    enabled?: boolean;
    debounceMs?: number;
    onHydrate?: (draft: Record<string, unknown>) => void;
  },
) {
  const enabled = opts?.enabled !== false;
  const debounceMs = opts?.debounceMs ?? 900;
  const [saveState, setSaveState] = useState<NotebookSaveState>("idle");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const hydrated = useRef(false);
  const skipNextSave = useRef(false);
  const onHydrateRef = useRef(opts?.onHydrate);
  onHydrateRef.current = opts?.onHydrate;

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    void (async () => {
      try {
        const row = await api<{ progress?: FeedbackProgress | null }>(
          `/api/student/case/${encodeURIComponent(caseId)}/feedback`,
        );
        const fromServer = row.progress?.notebook_draft;
        if (!cancelled && fromServer && typeof fromServer === "object" && !hydrated.current) {
          skipNextSave.current = true;
          onHydrateRef.current?.(fromServer as Record<string, unknown>);
        }
      } catch {
        // Offline or no assignment — local-only notebook OK.
      } finally {
        if (!cancelled) hydrated.current = true;
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [caseId, enabled]);

  useEffect(() => {
    if (!enabled || !hydrated.current || draft == null) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    const handle = window.setTimeout(() => {
      setSaveState("saving");
      void syncProgress(caseId, { payload: { notebook_draft: draft } })
        .then(() => {
          setSaveState("saved");
          setSavedAt(new Date().toISOString());
        })
        .catch(() => setSaveState("error"));
    }, debounceMs);
    return () => window.clearTimeout(handle);
  }, [caseId, draft, debounceMs, enabled]);

  return { saveState, savedAt };
}