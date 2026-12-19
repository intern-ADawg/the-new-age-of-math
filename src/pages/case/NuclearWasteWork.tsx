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
import { NUCLEAR_WASTE_CASE_STEPS } from "../../data/nuclearWasteCoach";
import {
  NUCLEAR_WASTE_CONTEXT,
  NUCLEAR_WASTE_DECISION_QUESTION,
  NUCLEAR_WASTE_DESIGN_QUESTION,
  NUCLEAR_WASTE_NOT_DECIDING,
  NUCLEAR_WASTE_OPTION_A_INSIGHT,
  NUCLEAR_WASTE_OPTION_B_INSIGHT,
  NUCLEAR_WASTE_PRIMARY_METRIC,
  NUCLEAR_WASTE_STAKES_MATH,
} from "../../data/nuclearWasteDilemma";
import { NUCLEAR_WASTE_STORY, NUCLEAR_WASTE_TWIST } from "../../data/nuclearWasteStory";
import { NuclearWasteData } from "./NuclearWasteData";
import { NuclearWasteNotebook } from "./NuclearWasteNotebook";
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

export function NuclearWasteWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("nuclear-waste");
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
  const { saveState, savedAt } = useNotebookDraft("nuclear-waste", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

  const step = NUCLEAR_WASTE_CASE_STEPS[tab === "overview" ? "overview" : tab];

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
    markOpened("nuclear-waste");
    logEvent({ learner: learnerName, caseId: "nuclear-waste", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") void syncProgress("nuclear-waste", { read: true });
    if (id === "notebook") void syncProgress("nuclear-waste", { notebook: true });
    if (id === "overview") void syncProgress("nuclear-waste", { story: true });
    if (id === "warmup") void syncProgress("nuclear-waste", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick Isolation International or NuStorage, LLC on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "nuclear-waste", pick, work },
      });
      markSubmitted("nuclear-waste", data.id);
      void syncProgress("nuclear-waste", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "nuclear-waste", type: "submit", payload: { id: data.id, pick } });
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
        caseId="nuclear-waste"
        caseTitle="Nuclear Waste"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}>MS-stretch · HS-entry · Calculus / Algebra 2 / Geometry · Tier T3</p>
          <h1>Case Study: Nuclear Waste</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>
              <CaseTerms caseId="nuclear-waste" text="Heroes Academy · Region Three storage award" />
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
            seed="nuclear-waste"
            film="nuclear-waste"
            clip="overview"
            audioBase="/audio/nuclear-waste"
            paragraphs={NUCLEAR_WASTE_STORY}
            label="Nuclear Waste story"
            playLabel="Play the story"
          />
        </section>
      )}
      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <CaseWarmup caseId="nuclear-waste" learnerName={review ? "Review" : learnerName} quiet={review} onDone={() => go("dilemma")} />
        </section>
      )}
      {tab === "dilemma" && (
        <section className={styles.section}>
          <h2>The dilemma</h2>
          <div className={styles.card}>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="nuclear-waste" text={NUCLEAR_WASTE_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="nuclear-waste" text={NUCLEAR_WASTE_PRIMARY_METRIC} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="nuclear-waste" text={NUCLEAR_WASTE_NOT_DECIDING} /></p>
            <p className={styles.lede}><CaseTerms caseId="nuclear-waste" text={NUCLEAR_WASTE_DECISION_QUESTION} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}><CaseTerms caseId="nuclear-waste" text={NUCLEAR_WASTE_DESIGN_QUESTION} /></p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}><CaseTerms caseId="nuclear-waste" text={NUCLEAR_WASTE_STAKES_MATH} /></p>
          </div>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Isolation International</h4>
                <p>{NUCLEAR_WASTE_OPTION_A_INSIGHT}</p>
              </button>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — NuStorage, LLC</h4>
                <p>{NUCLEAR_WASTE_OPTION_B_INSIGHT}</p>
              </button>
            </article>
          </div>
        </section>
      )}
      {tab === "data" && <NuclearWasteData />}
      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="nuclear-waste"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
          <NuclearWasteNotebook fields={fields} marks={marks} onField={onField} onMark={markField} />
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
              seed="nuclear-waste-twist"
              film="nuclear-waste-twist"
              clip="twist"
              audioBase="/audio/nuclear-waste"
              paragraphs={NUCLEAR_WASTE_TWIST}
              label="Twist"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}
      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="nuclear-waste"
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
