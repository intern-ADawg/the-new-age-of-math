import { useUser } from "@clerk/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "../../lib/api";
import { logEvent as writeEvent } from "../../lib/events";
import { getProgress, markOpened, markSubmitted } from "../../lib/storage";
import { syncProgress } from "../../lib/syncProgress";
import { evaluateCoach, nearCoach } from "../../cases/a-coachs-dilemma/model";
import { BarChart } from "../../components/Charts";
import { CaseWarmup } from "../../components/CaseWarmup";
import { CoachDrawer } from "../../components/CoachDrawer";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";
import { CaseSubmitPanel } from "../../components/CaseSubmitPanel";
import { NotebookWorkflowBar } from "../../components/NotebookWorkflowBar";
import { useNotebookDraft } from "../../hooks/useNotebookDraft";
import { summarizeNotebookMarks } from "../../lib/notebookWorkflow";
import { StoryVideo } from "../../components/StoryVideo";
import { Term } from "../../components/Term";
import termStyles from "../../components/Term.module.css";
import { COACH_CASE_STEPS } from "../../data/coachCoach";
import {
  COACH_APPENDIX_BOUNDARY,
  COACH_DECISION_QUESTION,
  COACH_DESIGN_QUESTION,
  COACH_NOT_DECIDING,
  COACH_OPTION_A_INSIGHT,
  COACH_OPTION_B_INSIGHT,
  COACH_ROLE_CONTEXT,
  COACH_STAKES_MATH,
  COACH_TIMELINE_CONTEXT,
  COACH_WHY_MATH_MATTERS,
} from "../../data/coachDilemma";
import type { GlossaryEntry } from "../../data/glossary";
import { COACH_STORY, COACH_TWIST } from "../../data/coachStory";
import { CoachData } from "./CoachData";
import styles from "./CaseWork.module.css";

const FREE_THROW: GlossaryEntry = {
  label: "Free throw",
  kind: "story",
  def: "An uncontested shot from the line after a foul. The makes and attempts are in Appendix B. The percent is notebook work.",
  href: "https://en.wikipedia.org/wiki/Free_throw",
};

const FOUL_OUT: GlossaryEntry = {
  label: "Foul out",
  kind: "story",
  def: "An NBA player must leave after 6 personal fouls. How many remain in the planning scene is notebook work.",
  href: "https://en.wikipedia.org/wiki/Personal_foul_(basketball)",
};

const TRANSITION: GlossaryEntry = {
  label: "Transition",
  kind: "story",
  def: "A fast break before the defense is set. Appendix D states the points Houston gives up by fouling. The corrected total is notebook work.",
  href: "https://en.wikipedia.org/wiki/Fast_break",
};

const OFFENSIVE_RATING: GlossaryEntry = {
  label: "Offensive rating",
  kind: "story",
  def: "Points scored per 100 possessions. Appendix B lists 112.4 for the Clippers. Turning that into points per possession is notebook work.",
  href: "https://www.nba.com/stats/help/glossary",
};

const PACE: GlossaryEntry = {
  label: "Pace",
  kind: "story",
  def: "Possessions a team plays per 48 minutes. Appendix B lists 94.7. Pace is context. It is not one of the notebook calculations.",
  href: "https://www.nba.com/stats/help/glossary",
};

function EvidenceLink({
  anchor,
  onOpen,
  children,
}: {
  anchor: string;
  onOpen: (anchor: string) => void;
  children: string;
}) {
  return (
    <button type="button" className={termStyles.jump} onClick={() => onOpen(anchor)}>
      {children}
    </button>
  );
}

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

export function CoachWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("a-coachs-dilemma");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [twistOpen, setTwistOpen] = useState(false);
  const [evidenceAnchor, setEvidenceAnchor] = useState<string | null>(null);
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
  const { saveState, savedAt } = useNotebookDraft("a-coachs-dilemma", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

  const model = evaluateCoach();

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
    markOpened("a-coachs-dilemma");
    logEvent({ learner: learnerName, caseId: "a-coachs-dilemma", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("a-coachs-dilemma", { read: true });
    }
    if (id === "notebook") void syncProgress("a-coachs-dilemma", { notebook: true });
    if (id === "overview") void syncProgress("a-coachs-dilemma", { story: true });
    if (id === "warmup") void syncProgress("a-coachs-dilemma", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick hack-a-Jordan or play it straight on the Dilemma tab before submitting.");
      go("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "a-coachs-dilemma", pick, work },
      });
      markSubmitted("a-coachs-dilemma", data.id);
      void syncProgress("a-coachs-dilemma", { submitted: true, decision: true, pick });
      logEvent({
        learner: learnerName,
        caseId: "a-coachs-dilemma",
        type: "submit",
        payload: { id: data.id, pick },
      });
      logEvent({
        learner: learnerName,
        caseId: "a-coachs-dilemma",
        type: "reflect",
        payload: { via: "submit_tab" },
      });
      setReceipt(data.id);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Submit failed");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (tab !== "data" || !evidenceAnchor) return;
    document.getElementById(evidenceAnchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [tab, evidenceAnchor]);

  function openEvidence(anchor: string) {
    setEvidenceAnchor(anchor);
    setTab("data");
  }

  function setField(id: string, value: string) {
    setFields((current) => ({ ...current, [id]: value }));
  }

  function mark(id: string, ok: boolean) {
    setMarks((current) => ({ ...current, [id]: ok ? "✓" : "try again" }));
  }

  function read(id: string): number {
    return Number(fields[id]);
  }

  function checkD1() {
    mark("d1ft", nearCoach(read("d1ft"), model.ftPercent, 0.05));
    mark("d1playoff", nearCoach(read("d1playoff"), model.playoffFtPercent, 0.05));
    mark("d1ppp", nearCoach(read("d1ppp"), model.ppp, 0.002));
  }
  function checkD2() {
    mark("d2a", nearCoach(read("d2a"), model.naiveA, 0.002));
    mark("d2b", nearCoach(read("d2b"), model.ppp, 0.002));
  }
  function checkD3() {
    mark("d3ma2", nearCoach(read("d3ma2"), model.ma2, 0.002));
    mark("d3ma3", nearCoach(read("d3ma3"), model.transition, 0.005));
    mark("d3total", nearCoach(read("d3total"), model.realisticA, 0.005));
  }
  function checkD4() {
    mark("d4room", read("d4room") === model.foulsRemaining);
    mark("d4backup", nearCoach(read("d4backup"), model.backup, 0.002));
  }

  const step = COACH_CASE_STEPS[tab === "overview" ? "overview" : tab];

  return (
    <div className={styles.page}>
      <CoachDrawer
        caseId="a-coachs-dilemma"
        caseTitle="A Coach's Dilemma"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}>
            <CaseTerms caseId="a-coachs-dilemma" text="MS · Math · Case Study · Percent · Probability · Expected value" />
          </p>
          <h1>Case Study: A Coach's Dilemma</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>Analytics coordinator</span>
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
          <p className={styles.lede}>
            Play the story. The narration is the locker room; each beat pairs photographs, illustrations, and motion.
          </p>
          <StoryVideo
            seed="a-coachs-dilemma"
            film="coach"
            clip="overview"
            audioBase="/audio/a-coachs-dilemma"
            paragraphs={COACH_STORY}
            label="Illustrated story"
            playLabel="Play the story"
          />
        </section>
      )}

      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <CaseWarmup
            caseId="a-coachs-dilemma"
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
            <h3 style={{ margin: "0 0 10px", fontSize: "1.05rem" }}>Locker-room context</h3>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="a-coachs-dilemma" text={COACH_ROLE_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}><CaseTerms caseId="a-coachs-dilemma" text={COACH_TIMELINE_CONTEXT} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="a-coachs-dilemma" text={COACH_APPENDIX_BOUNDARY} /></p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}><CaseTerms caseId="a-coachs-dilemma" text={COACH_NOT_DECIDING} /></p>
            <h3 style={{ margin: "16px 0 8px", fontSize: "1.05rem" }}>McHale&apos;s decision</h3>
            <p className={styles.lede} style={{ marginBottom: 10 }}>
              <CaseTerms caseId="a-coachs-dilemma" text={COACH_DECISION_QUESTION} />
            </p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}><CaseTerms caseId="a-coachs-dilemma" text={COACH_DESIGN_QUESTION} /></p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}><CaseTerms caseId="a-coachs-dilemma" text={COACH_STAKES_MATH} /></p>
          </div>
          <h3>Why the notebook depends on the insight you need</h3>
          <ul className={styles.implications}>
            {COACH_WHY_MATH_MATTERS.map((line) => (
              <li key={line.slice(0, 40)}>
                <CaseTerms caseId="a-coachs-dilemma" text={line} />
              </li>
            ))}
          </ul>
          <p className={styles.lede}>
            <CaseTerms caseId="a-coachs-dilemma" text="Pick hack-a-Jordan or play it straight for your submit record. Neither card says which memo is the better one." />
          </p>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Hack-a-Jordan</h4>
                <p>{COACH_OPTION_A_INSIGHT}</p>
                <p style={{ marginTop: 8, fontSize: "0.88rem" }}>
                  Instruct Houston’s centers to foul DeAndre Jordan away from the ball, all game, and send him to the line for two free throws instead of letting the Clippers run a possession.
                </p>
              </button>
              <ul className={styles.implications}>
                <li>
                  The <Term entry={FREE_THROW}>free-throw record</Term> is in{" "}
                  <EvidenceLink anchor="appendix-b" onOpen={openEvidence}>
                    Appendix B
                  </EvidenceLink>
                  . The <CaseTerms caseId="a-coachs-dilemma" text="two-shot" /> rule is in{" "}
                  <EvidenceLink anchor="appendix-c" onOpen={openEvidence}>
                    Appendix C
                  </EvidenceLink>
                  .
                </li>
                <li>
                  Each foul counts toward the same 6. See the <Term entry={FOUL_OUT}>foul-out</Term> rule in{" "}
                  <EvidenceLink anchor="appendix-c" onOpen={openEvidence}>
                    Appendix C
                  </EvidenceLink>
                  .
                </li>
                <li>
                  The <CaseTerms caseId="a-coachs-dilemma" text="rebound" /> and <Term entry={TRANSITION}>transition</Term> costs are stated in{" "}
                  <EvidenceLink anchor="appendix-d" onOpen={openEvidence}>
                    Appendix D
                  </EvidenceLink>
                  . They are not decided on this card.
                </li>
              </ul>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Play It Straight</h4>
                <p>{COACH_OPTION_B_INSIGHT}</p>
                <p style={{ marginTop: 8, fontSize: "0.88rem" }}>
                  Defend every Clippers possession, contest every shot, and never foul on purpose. Let Houston’s rim protection play as ordinary defense.
                </p>
              </button>
              <ul className={styles.implications}>
                <li>
                  The Clippers’ offense is the <Term entry={OFFENSIVE_RATING}>112.4 rating</Term> and the{" "}
                  <Term entry={PACE}>94.7 pace</Term> in{" "}
                  <EvidenceLink anchor="appendix-b" onOpen={openEvidence}>
                    Appendix B
                  </EvidenceLink>
                  .
                </li>
                <li>
                  <CaseTerms caseId="a-coachs-dilemma" text="Pace is context. It is not one of the notebook calculations." />
                </li>
                <li>
                  <CaseTerms caseId="a-coachs-dilemma" text="This card does not say the possession is worth more or less than two free throws." />
                </li>
              </ul>
            </article>
          </div>
        </section>
      )}

      {tab === "data" && <CoachData />}

      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="a-coachs-dilemma"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
        <section className={styles.section}>
          <h2>Notebook</h2>
          <CaseTermGlossary caseId="a-coachs-dilemma" />
          <p className={styles.lede}>
            Type your own numbers, then check. A mark does not show the answer, and it does not pick the memo.
          </p>
          <div className={styles.stepbox}>
            <h4>
              <CaseTerms caseId="a-coachs-dilemma" text="Step 1 — Real splits and points per possession" />
            </h4>
            <p className={styles.goal}>
              <CaseTerms
                caseId="a-coachs-dilemma"
                text="From Appendix B, Jordan’s season free-throw percent is 187 divided by 471, as a percent to one decimal. The playoff free-throw percent is 28 divided by 73, the same way. The Clippers’ points per possession are 112.4 divided by 100."
              />
            </p>
            <div className={styles.fields}>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Jordan season free-throw percent, one decimal" />
                <input value={fields.d1ft ?? ""} onChange={(event) => setField("d1ft", event.target.value)} />
                <span>{marks.d1ft ?? ""}</span>
              </label>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Jordan playoff free-throw percent, one decimal" />
                <input value={fields.d1playoff ?? ""} onChange={(event) => setField("d1playoff", event.target.value)} />
                <span>{marks.d1playoff ?? ""}</span>
              </label>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Clippers points per possession" />
                <input value={fields.d1ppp ?? ""} onChange={(event) => setField("d1ppp", event.target.value)} />
                <span>{marks.d1ppp ?? ""}</span>
              </label>
              <button type="button" className={styles.btn} onClick={checkD1}>
                Check step 1
              </button>
            </div>
          </div>
          <div className={styles.stepbox}>
            <h4>
              <CaseTerms caseId="a-coachs-dilemma" text="Step 2 — Gut check" />
            </h4>
            <p className={styles.goal}>
              <CaseTerms
                caseId="a-coachs-dilemma"
                text="Expected points from two free throws at the season rate you found, set next to points per possession if Houston plays it straight. No adjustments yet. This step does not print either figure."
              />
            </p>
            <div className={styles.fields}>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Expected points, two free throws" />
                <input value={fields.d2a ?? ""} onChange={(event) => setField("d2a", event.target.value)} />
                <span>{marks.d2a ?? ""}</span>
              </label>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Points per possession, play it straight" />
                <input value={fields.d2b ?? ""} onChange={(event) => setField("d2b", event.target.value)} />
                <span>{marks.d2b ?? ""}</span>
              </label>
              <button type="button" className={styles.btn} onClick={checkD2}>
                Check step 2
              </button>
            </div>
          </div>
          <div className={styles.stepbox}>
            <h4>
              <CaseTerms caseId="a-coachs-dilemma" text="Step 3 — Corrected comparison" />
            </h4>
            <p className={styles.goal}>
              <CaseTerms
                caseId="a-coachs-dilemma"
                text="Start from the two-shot figure. Add the rebound risk and the transition cost stated in Appendix D. The rebound risk uses the chance of a miss, the stated rebound rate, and the points per possession. This step does not print the sum."
              />
            </p>
            <div className={styles.fields}>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Rebound-risk extra points" />
                <input value={fields.d3ma2 ?? ""} onChange={(event) => setField("d3ma2", event.target.value)} />
                <span>{marks.d3ma2 ?? ""}</span>
              </label>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Transition points given up" />
                <input value={fields.d3ma3 ?? ""} onChange={(event) => setField("d3ma3", event.target.value)} />
                <span>{marks.d3ma3 ?? ""}</span>
              </label>
              <label>
                Corrected points conceded
                <input value={fields.d3total ?? ""} onChange={(event) => setField("d3total", event.target.value)} />
                <span>{marks.d3total ?? ""}</span>
              </label>
              <button type="button" className={styles.btn} onClick={checkD3}>
                Check step 3
              </button>
            </div>
          </div>
          <div className={styles.stepbox}>
            <h4>
              <CaseTerms caseId="a-coachs-dilemma" text="Step 4 — Foul budget" />
            </h4>
            <p className={styles.goal}>
              <CaseTerms caseId="a-coachs-dilemma" text="Appendix C starts the fourth quarter with 4 personal fouls, and a player fouls out on the 6th. Fouls remaining is the difference. The backup rating adds Appendix D’s stated points-per-100 adjustment to the points per possession, after the unit change. This step does not print either result." />
            </p>
            <div className={styles.fields}>
              <label>
                Fouls remaining
                <input value={fields.d4room ?? ""} onChange={(event) => setField("d4room", event.target.value)} />
                <span>{marks.d4room ?? ""}</span>
              </label>
              <label>
                <CaseTerms caseId="a-coachs-dilemma" text="Points per possession with the backup center" />
                <input value={fields.d4backup ?? ""} onChange={(event) => setField("d4backup", event.target.value)} />
                <span>{marks.d4backup ?? ""}</span>
              </label>
              <button type="button" className={styles.btn} onClick={checkD4}>
                Check step 4
              </button>
            </div>
          </div>
          <div className={styles.stepbox}>
            <h4>Step 5 — Your visual</h4>
            <p className={styles.goal}>
              <CaseTerms caseId="a-coachs-dilemma" text="The bars use the numbers you typed for the two-shot gut check, play-it-straight, the corrected total, and the backup rating. Empty fields stay at zero. This is not an answer key." />
            </p>
            <BarChart
              yLabel="Your entries"
              note={<CaseTerms caseId="a-coachs-dilemma" text="Your notebook entries. The case does not draw the official answer." />}
              items={[
                { label: "Two shots", value: Number(fields.d2a) || 0 },
                { label: "Straight", value: Number(fields.d2b) || 0 },
                { label: "Corrected", value: Number(fields.d3total) || 0 },
                { label: "Backup", value: Number(fields.d4backup) || 0 },
              ]}
            />
          </div>
        </section>
        </>
      )}

      {tab === "twist" && (
        <section className={styles.section}>
          <h2>Twist</h2>
          <p className={styles.toolnote}>Ask your facilitator before revealing this. In a live discussion the twist drops at a set moment.</p>
          {!twistOpen ? (
            <button type="button" className={styles.btnGold} onClick={() => setTwistOpen(true)}>
              I've been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="a-coachs-dilemma-twist"
              film="coach-twist"
              clip="twist"
              audioBase="/audio/a-coachs-dilemma"
              paragraphs={COACH_TWIST}
              label="The twist, illustrated"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}

      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="a-coachs-dilemma"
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
