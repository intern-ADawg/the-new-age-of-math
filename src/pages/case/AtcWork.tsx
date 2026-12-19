import { useUser } from "@clerk/react";
import { useCallback, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "../../lib/api";
import { logEvent as writeEvent } from "../../lib/events";
import { markOpened, markSubmitted, getProgress } from "../../lib/storage";
import { syncProgress } from "../../lib/syncProgress";
import { evaluateAtc, nearAtc } from "../../cases/air-traffic-controller/model";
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
import { ATC_CASE_STEPS } from "../../data/atcCoach";
import { ATC_STORY, ATC_TWIST } from "../../data/atcStory";
import { AtcData } from "./AtcData";
import styles from "./CaseWork.module.css";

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

export function AtcWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("air-traffic-controller");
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
  const { saveState, savedAt } = useNotebookDraft("air-traffic-controller", notebookDraft, {
    enabled: !review,
    onHydrate,
  });
  const checkSummary = useMemo(() => summarizeNotebookMarks(marks), [marks]);

  const model = evaluateAtc();
  const step = ATC_CASE_STEPS[tab];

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
    markOpened("air-traffic-controller");
    logEvent({ learner: learnerName, caseId: "air-traffic-controller", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("air-traffic-controller", { read: true });
    }
    if (id === "notebook") void syncProgress("air-traffic-controller", { notebook: true });
    if (id === "overview") void syncProgress("air-traffic-controller", { story: true });
    if (id === "warmup") void syncProgress("air-traffic-controller", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick return or divert on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "air-traffic-controller", pick, work },
      });
      markSubmitted("air-traffic-controller", data.id);
      void syncProgress("air-traffic-controller", { submitted: true, decision: true, pick });
      logEvent({
        learner: learnerName,
        caseId: "air-traffic-controller",
        type: "submit",
        payload: { id: data.id, pick },
      });
      logEvent({
        learner: learnerName,
        caseId: "air-traffic-controller",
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

  function setField(id: string, value: string) {
    setFields((current) => ({ ...current, [id]: value }));
  }

  function mark(id: string, ok: boolean) {
    setMarks((current) => ({ ...current, [id]: ok ? "✓" : "try again" }));
  }

  function num(id: string): number {
    return Number(fields[id]);
  }

  return (
    <div className={styles.page}>
      <CoachDrawer
        caseId="air-traffic-controller"
        caseTitle="Air Traffic Controller"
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
            <CaseTerms caseId="air-traffic-controller" text="MS · Math · Case Study · Mean · Rounding · Units" />
          </p>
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
          <h2>Story</h2>
          <StoryVideo
            seed="air-traffic-controller"
            film="atc"
            clip="overview"
            audioBase="/audio/air-traffic-controller"
            paragraphs={ATC_STORY}
            label="The call, illustrated"
            playLabel="Play the story"
          />
        </section>
      )}

      {tab === "warmup" && (
        <CaseWarmup
          caseId="air-traffic-controller"
          learnerName={review ? "Review" : learnerName}
          quiet={review}
          onDone={() => go("dilemma")}
        />
      )}

      {tab === "dilemma" && (
        <section className={styles.section}>
          <h2>The dilemma</h2>
          <p className={styles.lede}>
            <CaseTerms
              caseId="air-traffic-controller"
              text="You are Air Traffic Controller Desirae Underwood. Taking a side does not grade anything. Neither card says which airport is the better one."
            />
          </p>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Operation Kahului Return</h4>
                <p>
                  <CaseTerms
                    caseId="air-traffic-controller"
                    text="Order the plane to return to OGG, Kahului Airport, Maui — back through the storm it just flew out of."
                  />
                </p>
              </button>
              <ul className={styles.implications}>
                <li>
                  <CaseTerms caseId="air-traffic-controller" text="The return distance is the 1,200 miles in Appendix A." />
                </li>
                <li>
                  <CaseTerms caseId="air-traffic-controller" text="Typhoon Ignacio sits on that path. Appendix D." />
                </li>
                <li>This card does not say the tank lasts longer on the shorter leg.</li>
              </ul>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Operation Golden Gate Divert</h4>
                <p>Divert the plane to SFO — farther, but clear weather the whole way.</p>
              </button>
              <ul className={styles.implications}>
                <li>
                  <CaseTerms caseId="air-traffic-controller" text="The divert distance is the 1,214 miles in Appendix A." />
                </li>
                <li>
                  <CaseTerms caseId="air-traffic-controller" text="That distance uses the great-circle method and sources S1–S3." />
                </li>
                <li>This card does not say the clear-air route has more fuel left.</li>
              </ul>
            </article>
          </div>
        </section>
      )}

      {tab === "data" && <AtcData />}

      {tab === "notebook" && (
        <>
          <NotebookWorkflowBar
            caseId="air-traffic-controller"
            saveState={saveState}
            savedAt={savedAt}
            checks={checkSummary}
            pick={pick}
          />
        <section className={styles.section}>
          <h2>Notebook</h2>
          <CaseTermGlossary caseId="air-traffic-controller" />
          <p className={styles.lede}>Type your own numbers, then check. A mark does not show the answer, and it does not pick the airport.</p>
          <div className={styles.stepbox}>
            <h4>
              <CaseTerms caseId="air-traffic-controller" text="Step 1 — Steady-state fuel-flow rate (D1)" />
            </h4>
            <p className={styles.goal}><CaseTerms caseId="air-traffic-controller" text="Average Appendix E's plateaued readings from 5 m 05 s onward, then round to one decimal place." /></p>
          </div>
          <div className={styles.fields}>
            <label>
              <CaseTerms caseId="air-traffic-controller" text="Your steady-state rate (gal/mi)" />
              <input value={fields.s1 ?? ""} onChange={(event) => setField("s1", event.target.value)} />
              <span>{marks.s1 ?? ""}</span>
            </label>
            <button type="button" className={styles.btn} onClick={() => mark("s1", nearAtc(num("s1"), model.rate, 0.05))}>
              Check step 1
            </button>
            <div className={styles.stepbox}>
              <h4>
              <CaseTerms caseId="air-traffic-controller" text="Step 2 — Fuel remaining, return to OGG (D2)" />
            </h4>
              <p className={styles.goal}>
                <CaseTerms caseId="air-traffic-controller" text="Pre-failure burn from Appendix F, plus your Step 1 rate times 1,200 miles, subtracted from the 6,875-gallon tank." />
              </p>
            </div>
            <label>
              Total fuel burned, Option A (gal)
              <input value={fields.s2burn ?? ""} onChange={(event) => setField("s2burn", event.target.value)} />
              <span>{marks.s2burn ?? ""}</span>
            </label>
            <label>
              Fuel remaining at touchdown, Option A (gal)
              <input value={fields.s2rem ?? ""} onChange={(event) => setField("s2rem", event.target.value)} />
              <span>{marks.s2rem ?? ""}</span>
            </label>
            <button
              type="button"
              className={styles.btn}
              onClick={() => {
                mark("s2burn", nearAtc(num("s2burn"), model.burnA, 5));
                mark("s2rem", nearAtc(num("s2rem"), model.remA, 5));
              }}
            >
              Check step 2
            </button>
            <div className={styles.stepbox}>
              <h4>
                <CaseTerms caseId="air-traffic-controller" text="Step 3 — Fuel remaining, divert to SFO (D3)" />
              </h4>
              <p className={styles.goal}>
                <CaseTerms caseId="air-traffic-controller" text="The same calculation, using the 1,214-mile distance to SFO." />
              </p>
            </div>
            <label>
              Total fuel burned, Option B (gal)
              <input value={fields.s3burn ?? ""} onChange={(event) => setField("s3burn", event.target.value)} />
              <span>{marks.s3burn ?? ""}</span>
            </label>
            <label>
              Fuel remaining at touchdown, Option B (gal)
              <input value={fields.s3rem ?? ""} onChange={(event) => setField("s3rem", event.target.value)} />
              <span>{marks.s3rem ?? ""}</span>
            </label>
            <button
              type="button"
              className={styles.btn}
              onClick={() => {
                mark("s3burn", nearAtc(num("s3burn"), model.burnB, 5));
                mark("s3rem", nearAtc(num("s3rem"), model.remB, 5));
              }}
            >
              Check step 3
            </button>
            <div className={styles.stepbox}>
              <h4>
                <CaseTerms caseId="air-traffic-controller" text="Step 4 — Gallons and liters (D4)" />
              </h4>
              <p className={styles.goal}>
                <CaseTerms caseId="air-traffic-controller" text="Convert both remaining-fuel figures to liters. 1 US gal = 3.785 L." />
              </p>
            </div>
            <label>
              Option A remaining, liters
              <input value={fields.s4a ?? ""} onChange={(event) => setField("s4a", event.target.value)} />
              <span>{marks.s4a ?? ""}</span>
            </label>
            <label>
              Option B remaining, liters
              <input value={fields.s4b ?? ""} onChange={(event) => setField("s4b", event.target.value)} />
              <span>{marks.s4b ?? ""}</span>
            </label>
            <button
              type="button"
              className={styles.btn}
              onClick={() => {
                mark("s4a", nearAtc(num("s4a"), model.litersA, 20));
                mark("s4b", nearAtc(num("s4b"), model.litersB, 20));
              }}
            >
              Check step 4
            </button>
            <div className={styles.stepbox}>
              <h4>
                <CaseTerms caseId="air-traffic-controller" text="Step 5 — Cruise lookup (D5)" />
              </h4>
              <p className={styles.goal}>
                <CaseTerms
                  caseId="air-traffic-controller"
                  text="Convert the pre-failure burn to kilograms using Appendix F, subtract it from the 66,500 kg takeoff weight, then look up the nearest Appendix C weight bracket at or below that result, at 25,000 ft."
                />
              </p>
            </div>
            <label>
              Current aircraft weight (1,000 kg)
              <input value={fields.s5w ?? ""} onChange={(event) => setField("s5w", event.target.value)} />
              <span>{marks.s5w ?? ""}</span>
            </label>
            <label>
              <CaseTerms caseId="air-traffic-controller" text="Appendix C recommended KIAS at your bracket, 25,000 ft" />
              <input value={fields.s5k ?? ""} onChange={(event) => setField("s5k", event.target.value)} />
              <span>{marks.s5k ?? ""}</span>
            </label>
            <button
              type="button"
              className={styles.btn}
              onClick={() => {
                mark("s5w", nearAtc(num("s5w"), model.weight1000Kg, 0.3));
                mark("s5k", nearAtc(num("s5k"), model.kias, 2));
              }}
            >
              Check step 5
            </button>
          </div>
          <div className={styles.stepbox}>
            <h4>Your visual</h4>
            <p className={styles.goal}>The bars use the remaining gallons you typed. Empty fields stay at zero. This is not an answer key.</p>
            <BarChart
              yLabel="Your entries"
              note={<CaseTerms caseId="air-traffic-controller" text="Your notebook entries. The case does not draw the official answer." />}
              items={[
                { label: "Return", value: Number(fields.s2rem) || 0 },
                { label: "Divert", value: Number(fields.s3rem) || 0 },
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
              seed="air-traffic-controller-twist"
              film="atc-twist"
              clip="twist"
              audioBase="/audio/air-traffic-controller"
              paragraphs={ATC_TWIST}
              label="The twist, illustrated"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}

      {tab === "submit" && (
        <CaseSubmitPanel
          caseId="air-traffic-controller"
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
