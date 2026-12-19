import { useUser } from "@clerk/react";
import { useCallback, useMemo, useState } from "react";
import { CodebreakerData } from "./CodebreakerData";
import { CodebreakerNotebook } from "./CodebreakerNotebook";
import { Link, Navigate } from "react-router-dom";
import { api } from "../../lib/api";
import { logEvent as writeEvent } from "../../lib/events";
import { getProgress, markOpened, markSubmitted } from "../../lib/storage";
import { syncProgress } from "../../lib/syncProgress";
import { CaseWarmup } from "../../components/CaseWarmup";
import { CoachDrawer } from "../../components/CoachDrawer";
import { StoryVideo } from "../../components/StoryVideo";
import { CODEBREAKER_CASE_STEPS } from "../../data/codebreakerCoach";
import {
  CODEBREAKER_DECISION_QUESTION,
  CODEBREAKER_DESIGN_QUESTION,
  CODEBREAKER_KLAUS_CONTEXT,
  CODEBREAKER_LONDON_CONTEXT,
  CODEBREAKER_METRIC_LAYERS,
  CODEBREAKER_NOT_DECIDING,
  CODEBREAKER_OPTION_A_INSIGHT,
  CODEBREAKER_OPTION_B_INSIGHT,
  CODEBREAKER_STAKES_MATH,
  CODEBREAKER_WHY_MATH_MATTERS,
} from "../../data/codebreakerDilemma";
import { CODEBREAKER_STORY, CODEBREAKER_TWIST } from "../../data/codebreakerStory";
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

export function CodebreakerWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("codebreaker");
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
  const { saveState, savedAt } = useNotebookDraft("codebreaker", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

  const step = CODEBREAKER_CASE_STEPS[tab === "overview" ? "overview" : tab];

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
    markOpened("codebreaker");
    logEvent({ learner: learnerName, caseId: "codebreaker", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("codebreaker", { read: true });
    }
    if (id === "notebook") void syncProgress("codebreaker", { notebook: true });
    if (id === "overview") void syncProgress("codebreaker", { story: true });
    if (id === "warmup") void syncProgress("codebreaker", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick Alphanumeric or Circle Shift on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "codebreaker", pick, work },
      });
      markSubmitted("codebreaker", data.id);
      void syncProgress("codebreaker", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "codebreaker", type: "submit", payload: { id: data.id, pick } });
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
        caseId="codebreaker"
        caseTitle="Codebreaker"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}><CaseTerms caseId="codebreaker" text="HS · Number Theory Essentials · Tier T3" /></p>
          <h1>Case Study: Codebreaker</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>James Charmichael · Agent 008</span>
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
          <p className={styles.lede}>
            <CaseTerms caseId="codebreaker" text="Play the story — Rieterpark, Klaus, and London's zero-error standard before the cipher arithmetic." />
          </p>
          <StoryVideo
            seed="codebreaker"
            film="codebreaker"
            clip="overview"
            audioBase="/audio/codebreaker"
            paragraphs={CODEBREAKER_STORY}
            label="Espionage story"
            playLabel="Play the story"
          />
        </section>
      )}

      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <p className={styles.lede}>
            <CaseTerms caseId="codebreaker" text="Four drills on factorial, scientific notation, permutation, and per-character accuracy — skills for D1–D3 and D7, without Appendix C answers or a cipher pick." />
          </p>
          <CaseWarmup
            caseId="codebreaker"
            learnerName={review ? "Review" : learnerName}
            quiet={review}
            onDone={() => go("dilemma")}
          />
        </section>
      )}

      {tab === "dilemma" && (
        <section className={styles.section}>
          <h2>The dilemma</h2>
          <div className={styles.card}>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.05rem" }}>London vs Klaus</h3>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="codebreaker" text={CODEBREAKER_LONDON_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="codebreaker" text={CODEBREAKER_KLAUS_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="codebreaker" text={CODEBREAKER_METRIC_LAYERS} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="codebreaker" text={CODEBREAKER_NOT_DECIDING} /></p>
            <h3 style={{ margin: "16px 0 8px", fontSize: "1.05rem" }}>London&apos;s decision fork</h3>
            <p className={styles.lede} style={{ marginBottom: 10 }}>
              <CaseTerms caseId="codebreaker" text={CODEBREAKER_DECISION_QUESTION} />
            </p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}><CaseTerms caseId="codebreaker" text={CODEBREAKER_DESIGN_QUESTION} /></p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}><CaseTerms caseId="codebreaker" text={CODEBREAKER_STAKES_MATH} /></p>
          </div>
          <h3>Why the metric choice matters before the arithmetic</h3>
          <ul className={styles.implications}>
            {CODEBREAKER_WHY_MATH_MATTERS.map((line) => (
              <li key={line.slice(0, 40)}>
                <CaseTerms caseId="codebreaker" text={line} />
              </li>
            ))}
          </ul>
          <p className={styles.lede}>
            <CaseTerms caseId="codebreaker" text="Record which cipher you lean toward for studio discussion. This tab does not grade you." />
          </p>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Alphanumeric Cipher</h4>
                <p>{CODEBREAKER_OPTION_A_INSIGHT}</p>
                <p style={{ marginTop: 8, fontSize: "0.88rem", color: "var(--sub)" }}>
                  Letter-value table × secret multiplier.
                </p>
              </button>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Circle Shift Cipher</h4>
                <p>{CODEBREAKER_OPTION_B_INSIGHT}</p>
                <p style={{ marginTop: 8, fontSize: "0.88rem", color: "var(--sub)" }}>
                  Every-third-letter transposition.
                </p>
              </button>
            </article>
          </div>
        </section>
      )}

      {tab === "data" && <CodebreakerData />}

      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="codebreaker"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
        <CodebreakerNotebook fields={fields} marks={marks} onField={onField} onMark={markField} />
        </>
      )}

      {tab === "twist" && (
        <section className={styles.section}>
          <h2>Twist</h2>
          <p className={styles.lede}>Ask your guide before revealing — same timing as a live studio discussion.</p>
          {!twistOpen ? (
            <button type="button" className={styles.btn} onClick={() => setTwistOpen(true)}>
              I&apos;ve been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="codebreaker-twist"
              film="codebreaker-twist"
              clip="twist"
              audioBase="/audio/codebreaker"
              paragraphs={CODEBREAKER_TWIST}
              label="Frequency-analysis twist"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}

      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="codebreaker"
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