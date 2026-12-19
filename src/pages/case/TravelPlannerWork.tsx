import { useUser } from "@clerk/react";
import { useCallback, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "../../lib/api";
import { logEvent as writeEvent } from "../../lib/events";
import { getProgress, markOpened, markSubmitted } from "../../lib/storage";
import { syncProgress } from "../../lib/syncProgress";
import { CaseWarmup } from "../../components/CaseWarmup";
import { CoachDrawer } from "../../components/CoachDrawer";
import { StoryVideo } from "../../components/StoryVideo";
import { TRAVEL_PLANNER_CASE_STEPS } from "../../data/travelPlannerCoach";
import {
  TRAVEL_PLANNER_CONTEXT,
  TRAVEL_PLANNER_DECISION_QUESTION,
  TRAVEL_PLANNER_DESIGN_QUESTION,
  TRAVEL_PLANNER_NOT_DECIDING,
  TRAVEL_PLANNER_OPTION_A_INSIGHT,
  TRAVEL_PLANNER_OPTION_B_INSIGHT,
  TRAVEL_PLANNER_PRIMARY_METRIC,
  TRAVEL_PLANNER_STAKES_MATH,
} from "../../data/travelPlannerDilemma";
import { TRAVEL_PLANNER_STORY, TRAVEL_PLANNER_TWIST } from "../../data/travelPlannerStory";
import { TravelPlannerData } from "./TravelPlannerData";
import { TravelPlannerNotebook } from "./TravelPlannerNotebook";
import styles from "./CaseWork.module.css";
import { CaseTerms } from "../../components/TermText";
import { CaseSubmitPanel } from "../../components/CaseSubmitPanel";
import { NotebookWorkflowBar } from "../../components/NotebookWorkflowBar";
import { useNotebookDraft } from "../../hooks/useNotebookDraft";
import { summarizeNotebookMarks } from "../../lib/notebookWorkflow";

const TABS = [
  { id: "overview", label: "Story" },
  { id: "warmup", label: "Warm-up" },
  { id: "dilemma", label: "Dilemma" },
  { id: "data", label: "Data" },
  { id: "notebook", label: "Notebook" },
  { id: "twist", label: "Twist" },
  { id: "submit", label: "Submit" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function TravelPlannerWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("travel-planner");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [twistOpen, setTwistOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(progress.receiptId ?? null);
  const notebookDraft = useMemo(() => ({ fields, marks }), [fields, marks]);
  const onHydrate = useCallback((draft: Record<string, unknown>) => {
    if (draft.fields && typeof draft.fields === "object") {
      setFields(draft.fields as Record<string, string>);
    }
    if (draft.marks && typeof draft.marks === "object") {
      setMarks(draft.marks as Record<string, string>);
    }
  }, []);
  const { saveState, savedAt } = useNotebookDraft("travel-planner", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

  const step = TRAVEL_PLANNER_CASE_STEPS[tab === "overview" ? "overview" : tab];

  function onField(id: string, value: string) {
    setFields((current) => ({ ...current, [id]: value }));
  }

  function markField(id: string, ok: boolean) {
    setMarks((current) => ({ ...current, [id]: ok ? "✓" : "try again" }));
  }

  if (!review) {
    if (!isLoaded) return null;
    if (!user) return <Navigate to="/sign-in" replace />;
  }

  function logEvent(event: Parameters<typeof writeEvent>[0]) {
    if (!review) writeEvent(event);
  }

  function go(id: TabId) {
    setTab(id);
    if (review) return;
    markOpened("travel-planner");
    logEvent({ learner: learnerName, caseId: "travel-planner", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") void syncProgress("travel-planner", { read: true });
    if (id === "notebook") void syncProgress("travel-planner", { notebook: true });
    if (id === "overview") void syncProgress("travel-planner", { story: true });
    if (id === "warmup") void syncProgress("travel-planner", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick the Wizarding World Plan or the Disney Classic Plan on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "travel-planner", pick, work },
      });
      markSubmitted("travel-planner", data.id);
      void syncProgress("travel-planner", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "travel-planner", type: "submit", payload: { id: data.id, pick } });
      setReceipt(data.id);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Submit failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.page}>
      <CoachDrawer
        caseId="travel-planner"
        caseTitle="Travel Planner"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}><CaseTerms caseId="travel-planner" text="MS · Number Theory + Linear Algebra · Tier T2" /></p>
          <h1>Case Study: Travel Planner</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>Heroes Academy · Betteridge California trip</span>
            <span className={styles.pill}>{pick ? `Studio lean: ${pick}` : "No lean yet"}</span>
          </div>
        </div>
      </header>
      <nav className={styles.tabs} aria-label="Case chapters">
        <div className={styles.tabsInner}>
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? styles.tabActive : undefined}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {tab === "overview" && (
        <section className={styles.section}>
          <h2>The story</h2>
          <p className={styles.lede}>Play the story before appendix arithmetic.</p>
          <StoryVideo
            seed="travel-planner"
            film="travel-planner"
            clip="overview"
            audioBase="/audio/travel-planner"
            paragraphs={TRAVEL_PLANNER_STORY}
            label="Travel Planner story"
            playLabel="Play the story"
          />
        </section>
      )}
      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <CaseWarmup caseId="travel-planner" learnerName={review ? "Review" : learnerName} quiet={review} onDone={() => go("dilemma")} />
        </section>
      )}
      {tab === "dilemma" && (
        <section className={styles.section}>
          <h2>The dilemma</h2>
          <div className={styles.card}>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="travel-planner" text={TRAVEL_PLANNER_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="travel-planner" text={TRAVEL_PLANNER_PRIMARY_METRIC} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="travel-planner" text={TRAVEL_PLANNER_NOT_DECIDING} /></p>
            <p className={styles.lede}><CaseTerms caseId="travel-planner" text={TRAVEL_PLANNER_DECISION_QUESTION} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}><CaseTerms caseId="travel-planner" text={TRAVEL_PLANNER_DESIGN_QUESTION} /></p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}><CaseTerms caseId="travel-planner" text={TRAVEL_PLANNER_STAKES_MATH} /></p>
          </div>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Wizarding World Plan</h4>
                <p>{TRAVEL_PLANNER_OPTION_A_INSIGHT}</p>
              </button>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Disney Classic Plan</h4>
                <p>{TRAVEL_PLANNER_OPTION_B_INSIGHT}</p>
              </button>
            </article>
          </div>
        </section>
      )}
      {tab === "data" && <TravelPlannerData />}
      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="travel-planner"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
          <TravelPlannerNotebook fields={fields} marks={marks} onField={onField} onMark={markField} />
        </>
      )}
      {tab === "twist" && (
        <section className={styles.section}>
          <h2>Twist</h2>
          <p className={styles.lede}>Ask your guide before revealing.</p>
          {!twistOpen ? (
            <button type="button" className={styles.btn} onClick={() => setTwistOpen(true)}>
              I&apos;ve been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="travel-planner-twist"
              film="travel-planner-twist"
              clip="twist"
              audioBase="/audio/travel-planner"
              paragraphs={TRAVEL_PLANNER_TWIST}
              label="Twist"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}
      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="travel-planner"
          review={review}
          pick={pick}
          receipt={receipt}
          busy={busy}
          err={err}
          onSubmit={() => void submitWork()}
          onClearReceipt={() => setReceipt(null)}
          checksSummary={checkSummary}
        />
      )}
    </div>
  );
}
