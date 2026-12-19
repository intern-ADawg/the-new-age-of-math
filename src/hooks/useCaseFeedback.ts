import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

export type HeroOutcome = {
  version?: number;
  criteria?: Record<string, { level?: string; evidence?: string }>;
};

export type HeroCaseFeedback = {
  case_id: string;
  case_title: string;
  status: string;
  guide_note: string | null;
  outcome: HeroOutcome | null;
  reviewed_at: string | null;
  latest_submission: { id: string; pick: string | null; created_at: string } | null;
  submission_count: number;
};

const STATUS_LABEL: Record<string, string> = {
  assigned: "Not started",
  in_progress: "Working",
  submitted: "With your guide",
  reviewed: "Guide reviewed",
  revise: "Revise and resubmit",
  complete: "Complete",
};

export function heroStatusLabel(status: string) {
  return STATUS_LABEL[status] || status;
}

export function useCaseFeedback(caseId: string, refreshKey?: string | null) {
  const [feedback, setFeedback] = useState<HeroCaseFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const row = await api<HeroCaseFeedback>(`/api/student/case/${encodeURIComponent(caseId)}/feedback`);
      setFeedback(row);
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : "Could not load feedback");
      setFeedback(null);
    } finally {
      setLoading(false);
    }
  }, [caseId]);

  useEffect(() => {
    void reload();
  }, [reload, refreshKey]);

  return { feedback, loading, error, reload };
}