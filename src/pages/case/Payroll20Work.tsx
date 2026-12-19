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
import { PAYROLL_2_0_CASE_STEPS } from "../../data/payroll20Coach";
import {
  PAYROLL_2_0_CONTEXT,
  PAYROLL_2_0_DECISION_QUESTION,
  PAYROLL_2_0_DESIGN_QUESTION,
  PAYROLL_2_0_NOT_DECIDING,
  PAYROLL_2_0_OPTION_A_INSIGHT,
  PAYROLL_2_0_OPTION_B_INSIGHT,
  PAYROLL_2_0_PRIMARY_METRIC,
  PAYROLL_2_0_STAKES_MATH,
} from "../../data/payroll20Dilemma";
import { PAYROLL_2_0_STORY, PAYROLL_2_0_TWIST } from "../../data/payroll20Story";
import { Payroll20Data } from "./Payroll20Data";
import { Payroll20Notebook } from "./Payroll20Notebook";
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

export function Payroll20Work({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("payroll-2-0");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [twistOpen, setTwistOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(progress.receiptId ?? null);
  const step = PAYROLL_2_0_CASE_STEPS[tab === "overview" ? "overview" : tab];
  const notebookDraft = useMemo(() => ({ fields, marks }), [fields, marks]);
  const onHydrate = useCallback((draft: Record<string, unknown>) => {
    if (draft.fields && typeof draft.fields === "object") {
      setFields(draft.fields as Record<string, string>);
    }
    if (draft.marks && typeof draft.marks === "object") {
      setMarks(draft.marks as Record<string, string>);
    }
  }, []);
  const { saveState, savedAt } = useNotebookDraft("payroll-2-0", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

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
    markOpened("payroll-2-0");
    logEvent({ learner: learnerName, caseId: "payroll-2-0", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") void syncProgress("payroll-2-0", { read: true });
    if (id === "notebook") void syncProgress("payroll-2-0", { notebook: true });
    if (id === "overview") void syncProgress("payroll-2-0", { story: true });
    if (id === "warmup") void syncProgress("payroll-2-0", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick Full Stop or Even Keel on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "payroll-2-0", pick, work },
      });
      markSubmitted("payroll-2-0", data.id);
      void syncProgress("payroll-2-0", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "payroll-2-0", type: "submit", payload: { id: data.id, pick } });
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
        caseId="payroll-2-0"
        caseTitle="Payroll 2.0"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}>MS-stretch · Calculus · Tier T3</p>
          <h1>
            <CaseTerms caseId="payroll-2-0" text="Case Study: Payroll 2.0" />
          </h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>
              <CaseTerms caseId="payroll-2-0" text="Heroes Academy · Grampoline payroll shortfall" />
            </span>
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
            seed="payroll-2-0"
            film="payroll-2-0"
            clip="overview"
            audioBase="/audio/payroll-2-0"
            paragraphs={PAYROLL_2_0_STORY}
            label="Payroll 2.0 story"
            playLabel="Play the story"
          />
        </section>
      )}
      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <CaseWarmup caseId="payroll-2-0" learnerName={review ? "Review" : learnerName} quiet={review} onDone={() => go("dilemma")} />
        </section>
      )}
      {tab === "dilemma" && (
        <section className={styles.section}>
          <h2>The dilemma</h2>
          <div className={styles.card}>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="payroll-2-0" text={PAYROLL_2_0_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="payroll-2-0" text={PAYROLL_2_0_PRIMARY_METRIC} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="payroll-2-0" text={PAYROLL_2_0_NOT_DECIDING} /></p>
            <p className={styles.lede}><CaseTerms caseId="payroll-2-0" text={PAYROLL_2_0_DECISION_QUESTION} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}><CaseTerms caseId="payroll-2-0" text={PAYROLL_2_0_DESIGN_QUESTION} /></p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}><CaseTerms caseId="payroll-2-0" text={PAYROLL_2_0_STAKES_MATH} /></p>
          </div>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Full Stop</h4>
                <p>{PAYROLL_2_0_OPTION_A_INSIGHT}</p>
              </button>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Even Keel</h4>
                <p>{PAYROLL_2_0_OPTION_B_INSIGHT}</p>
              </button>
            </article>
          </div>
        </section>
      )}
      {tab === "data" && <Payroll20Data />}
      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="payroll-2-0"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
          <Payroll20Notebook fields={fields} marks={marks} onField={onField} onMark={markField} />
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
              seed="payroll-2-0-twist"
              film="payroll-2-0-twist"
              clip="twist"
              audioBase="/audio/payroll-2-0"
              paragraphs={PAYROLL_2_0_TWIST}
              label="Twist"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}
      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="payroll-2-0"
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
