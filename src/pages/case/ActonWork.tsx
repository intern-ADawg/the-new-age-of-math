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
import { Term } from "../../components/Term";
import { ACTON_CASE_STEPS } from "../../data/actonCoach";
import { ACTON_GLOSSARY } from "../../data/actonCase";
import {
  ACTON_DECISION_QUESTION,
  ACTON_DESIGN_QUESTION,
  ACTON_OPTION_A_INSIGHT,
  ACTON_OPTION_B_INSIGHT,
  ACTON_MASCOT_CONTEXT,
  ACTON_NICKNAME_CONTEXT,
  ACTON_STAKES_MATH,
  ACTON_SURVEY_QUESTIONS,
  ACTON_WHY_METHOD_MATTERS,
} from "../../data/actonDilemma";
import { ACTON_STORY, ACTON_TWIST } from "../../data/actonStory";
import { ActonData } from "./ActonData";
import { ActonNotebook } from "./ActonNotebook";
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

function glossary(label: string) {
  return ACTON_GLOSSARY.find((e) => e.label === label);
}

export function ActonWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("acton-survey");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [twistOpen, setTwistOpen] = useState(false);
  const [twistApplied, setTwistApplied] = useState(false);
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
  const { saveState, savedAt } = useNotebookDraft("acton-survey", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

  const step = ACTON_CASE_STEPS[tab === "overview" ? "overview" : tab];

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
    markOpened("acton-survey");
    logEvent({ learner: learnerName, caseId: "acton-survey", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("acton-survey", { read: true });
    }
    if (id === "notebook") void syncProgress("acton-survey", { notebook: true });
    if (id === "overview") void syncProgress("acton-survey", { story: true });
    if (id === "warmup") void syncProgress("acton-survey", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick Simple or Stratified on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen, twistApplied };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "acton-survey", pick, work },
      });
      markSubmitted("acton-survey", data.id);
      void syncProgress("acton-survey", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "acton-survey", type: "submit", payload: { id: data.id, pick } });
      setReceipt(data.id);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Submit failed");
    } finally {
      setBusy(false);
    }
  }

  function setField(id: string, value: string) {
    setFields((current) => ({ ...current, [id]: value }));
  }

  function markField(id: string, ok: boolean) {
    setMarks((current) => ({ ...current, [id]: ok ? "✓" : "try again" }));
  }

  const popTerm = glossary("Population");
  const srsTerm = glossary("Simple Random Sampling");
  const stratTerm = glossary("Stratified Sampling");

  return (
    <div className={styles.page}>
      <CoachDrawer
        caseId="acton-survey"
        caseTitle="Acton Survey"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}><CaseTerms caseId="acton-survey" text="MS/HS stretch · Sampling · Probability · Statistics · Tier T4" /></p>
          <h1>Case Study: Acton Survey</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>Xander Morgan · survey design</span>
            <span className={styles.pill}>{pick ? `Current pick: ${pick}` : "No pick yet"}</span>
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
          <p className={styles.lede}>Play the story — Jeff&apos;s call while Xander stares at the roster and two columns on a legal pad.</p>
          <StoryVideo
            seed="acton-survey"
            film="acton"
            clip="overview"
            audioBase="/audio/acton-survey"
            paragraphs={ACTON_STORY}
            label="Jeff's call, illustrated"
            playLabel="Play the story"
          />
        </section>
      )}

      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <p className={styles.lede}>
            <CaseTerms caseId="acton-survey" text="Four quick drills on percent, proportion, time, and what a simple random sample means — the same ideas you use to defend a sample of " />
            <strong>142</strong> learners and Jeff&apos;s call schedule. Answer each question, then continue to the dilemma.
          </p>
          <CaseWarmup
            caseId="acton-survey"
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
            <h3 style={{ margin: "0 0 10px", fontSize: "1.05rem" }}>Network context</h3>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="acton-survey" text={ACTON_NICKNAME_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="acton-survey" text={ACTON_MASCOT_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="acton-survey" text={ACTON_SURVEY_QUESTIONS} /></p>
            <h3 style={{ margin: "16px 0 8px", fontSize: "1.05rem" }}>Jeff&apos;s decision</h3>
            <p className={styles.lede} style={{ marginBottom: 10 }}>
              <CaseTerms caseId="acton-survey" text={ACTON_DECISION_QUESTION} />
            </p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}><CaseTerms caseId="acton-survey" text={ACTON_DESIGN_QUESTION} /></p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}><CaseTerms caseId="acton-survey" text={ACTON_STAKES_MATH} /></p>
          </div>
          <h3>Why the method depends on the insight you need</h3>
          <ul className={styles.implications}>
            {ACTON_WHY_METHOD_MATTERS.map((line) => (
              <li key={line.slice(0, 40)}>
                <CaseTerms caseId="acton-survey" text={line} />
              </li>
            ))}
          </ul>
          <p className={styles.lede}>Pick the method you would defend to Jeff. This only records your position — it does not grade you.</p>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Simple Random Sample</h4>
                <p>{ACTON_OPTION_A_INSIGHT}</p>
                <p style={{ marginTop: 8, fontSize: "0.88rem" }}>
                  One flat draw of 1,420 IDs — no per-campus quotas. Jeff still places every call himself.
                </p>
              </button>
              <ul className={styles.implications}>
                <li>
                  A{" "}
                  {srsTerm ? (
                    <Term id={srsTerm.label} entry={srsTerm}>
                      simple random sample
                    </Term>
                  ) : (
                    "simple random sample"
                  )}{" "}
                  <CaseTerms caseId="acton-survey" text="can shut out small campuses by chance — see Appendix C on the data tab." />
                </li>
                <li>Guide-coordination calls depend on how many campuses are reached — your D3 estimate feeds D5.</li>
              </ul>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Stratified Sample</h4>
                <p>{ACTON_OPTION_B_INSIGHT}</p>
                <p style={{ marginTop: 8, fontSize: "0.88rem" }}>
                  Proportionate draws from each campus — all 50 guide coordination calls, every site represented in the
                  sample plan.
                </p>
              </button>
              <ul className={styles.implications}>
                <li>
                  {stratTerm ? (
                    <Term id={stratTerm.label} entry={stratTerm}>
                      Stratified sampling
                    </Term>
                  ) : (
                    "Stratified sampling"
                  )}{" "}
                  uses <CaseTerms caseId="acton-survey" text="Hamilton allocation" /> in Appendix B — 142 interviews split across campuses.
                </li>
                <li>
                  The{" "}
                  {popTerm ? (
                    <Term id={popTerm.label} entry={popTerm}>
                      population
                    </Term>
                  ) : (
                    "population"
                  )}{" "}
                  is still 1,420 learners; method changes reach and total hours, not n.
                </li>
              </ul>
            </article>
          </div>
        </section>
      )}

      {tab === "data" && <ActonData />}

      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="acton-survey"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
        <ActonNotebook
          fields={fields}
          marks={marks}
          twistApplied={twistApplied}
          onField={setField}
          onMark={markField}
        />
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
            <>
              <StoryVideo
                seed="acton-survey-twist"
                film="acton-twist"
                clip="twist"
                audioBase="/audio/acton-survey"
                paragraphs={ACTON_TWIST}
                label="Twist"
                playLabel="Play twist"
              />
              <label className={styles.chk}>
                <input
                  type="checkbox"
                  checked={twistApplied}
                  onChange={(e) => setTwistApplied(e.target.checked)}
                />
                Apply the twist to notebook step 3 (coordination calls at 20 minutes)
              </label>
              <p className={styles.goal}>Return to the notebook and re-run step 3 with the checkbox on. The checks grade your arithmetic, not your recommendation.</p>
            </>
          )}
        </section>
      )}

      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="acton-survey"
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