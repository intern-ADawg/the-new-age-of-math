import { useAuth, useUser } from "@clerk/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api, setApiTokenGetter } from "./api";
import { hydrateEventsFromServer } from "./events";
import { hydrateProgressFromServer } from "./syncProgress";

export type SelfAssessment = {
  grade_level?: number | null;
  current_branch?: string | null;
  interests?: string[];
  reviewed_by_guide?: boolean;
  updated_at?: string;
};

export type Assignment = {
  case_id: string;
  case_title: string;
  status: string;
  assigned_on?: string;
  due_on?: string | null;
  pick?: string | null;
  progress: {
    story: boolean;
    skill: boolean;
    read: boolean;
    notebook: boolean;
    decision: boolean;
    submitted: boolean;
    updated?: string;
  };
  interactiveHref: string | null;
};

export type StudentState = {
  learner: {
    id: string;
    display_name: string;
    email?: string | null;
    weekly_goal: string;
    self_assessment?: SelfAssessment | null;
  };
  assignments: Assignment[];
  stats: {
    complete: number;
    going: number;
    warmed: number;
    badges: number;
    badges_total: number;
    badge_names: string[];
  };
};

type Ctx = {
  state: StudentState | null;
  loading: boolean;
  error: string;
  isGuide: boolean;
  refresh: () => Promise<void>;
  setGoal: (goal: string) => Promise<void>;
};

const StudentContext = createContext<Ctx | null>(null);

export function StudentProvider({ children }: { children: ReactNode }) {
  const { getToken, isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const [state, setState] = useState<StudentState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isGuide, setIsGuide] = useState(false);

  useEffect(() => {
    setApiTokenGetter(() => getToken());
  }, [getToken]);

  const refresh = useCallback(async () => {
    if (!isSignedIn || !user) {
      setState(null);
      setIsGuide(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const displayName =
        user.fullName ||
        [user.firstName, user.lastName].filter(Boolean).join(" ") ||
        user.primaryEmailAddress?.emailAddress ||
        "Hero";
      const next = await api<StudentState>("/api/student/bootstrap", {
        method: "POST",
        json: {
          displayName,
          email: user.primaryEmailAddress?.emailAddress || null,
        },
      });
      setState(next);
      hydrateProgressFromServer(next.assignments);
      await hydrateEventsFromServer(next.learner.id);
      try {
        const who = await api<{ guide?: boolean; dual?: boolean }>("/api/guide/whoami");
        setIsGuide(!!who.guide || !!who.dual);
      } catch {
        setIsGuide(false);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load dashboard");
      setIsGuide(false);
    } finally {
      setLoading(false);
    }
  }, [isSignedIn, user]);

  useEffect(() => {
    if (!isLoaded) return;
    void refresh();
  }, [isLoaded, refresh]);

  const setGoal = useCallback(
    async (goal: string) => {
      await api("/api/student/goal", { method: "POST", json: { goal } });
      await refresh();
    },
    [refresh],
  );

  const value = useMemo(
    () => ({ state, loading, error, isGuide, refresh, setGoal }),
    [state, loading, error, isGuide, refresh, setGoal],
  );

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used within StudentProvider");
  return ctx;
}
