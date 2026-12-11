import { useUser } from "@clerk/react";
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "../../lib/api";
import { logEvent as writeEvent } from "../../lib/events";
import { getProgress, markOpened, markSubmitted } from "../../lib/storage";
import { syncProgress } from "../../lib/syncProgress";
import { CaseWarmup } from "../../components/CaseWarmup";
import { CoachDrawer } from "../../components/CoachDrawer";
import { StoryVideo } from "../../components/StoryVideo";
import { NAVIGATION_CASE_STEPS } from "../../data/navigationCoach";
import {
  NAV_DECISION_QUESTION,
  NAV_DESIGN_QUESTION,
  NAV_ENFORCEMENT_CONTEXT,
  NAV_NOT_DECIDING,
  NAV_OPTION_A_INSIGHT,
  NAV_OPTION_B_INSIGHT,
  NAV_RACHEL_CONTEXT,
  NAV_STAKES_MATH,
} from "../../data/navigationDilemma";
import { NAVIGATION_STORY, NAVIGATION_TWIST } from "../../data/navigationStory";
import { NavigationData } from "./NavigationData";
import { NavigationNotebook } from "./NavigationNotebook";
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

/** Phase 2 port. Not assignable until Wave 5 ops gate pass. */
export function NavigationWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("navigation");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [twistOpen, setTwistOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(progress.receiptId ?? null);
  const step = NAVIGATION_CASE_STEPS[tab === "overview" ? "overview" : tab];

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
    markOpened("navigation");
    logEvent({ learner: learnerName, caseId: "navigation", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("navigation", { read: true });
    }
    if (id === "notebook") void syncProgress("navigation", { notebook: true });
    if (id === "overview") void syncProgress("navigation", { story: true });
    if (id === "warmup") void syncProgress("navigation", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick Clean Run or Hot Run on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "navigation", pick, work },
      });
      markSubmitted("navigation", data.id);
      void syncProgress("navigation", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "navigation", type: "submit", payload: { id: data.id, pick } });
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
        caseId="navigation"
        caseTitle="Navigation"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}>MS · Linear Algebra branch · Tier T2 · Port in progress</p>
          <h1>Case Study: Navigation</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>Filberto · Modus City cab</span>
            <span className={styles.pill}>{pick ? `Studio lean: ${pick}` : "No lean yet"}</span>
          </div>
        </div>
      </header>
      {!review && (
        <div className={styles.portBanner} role="status">
          <div className={styles.portBannerInner}>
            <strong>Not assignable — Wave 5 ops gate not cleared.</strong>
            <span>
              {" "}
              Story film, warm-up, data, notebook, twist narration, and Submit (Neon in dev) are on this rebuild.
              shippedCases and library P7 wait on principal sign-off — not faked here.
            </span>
          </div>
        </div>
      )}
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
          <p className={styles.lede}>Play the story — Sunday hospital run before segment arithmetic.</p>
          <StoryVideo
            seed="navigation"
            film="navigation"
            clip="overview"
            audioBase="/audio/navigation"
            paragraphs={NAVIGATION_STORY}
            label="Navigation story"
            playLabel="Play the story"
          />
        </section>
      )}
      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <p className={styles.lede}>Conversion, elapsed time, and segment addition — not Appendix C grand totals.</p>
          <CaseWarmup
            caseId="navigation"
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
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}>{NAV_RACHEL_CONTEXT}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}>{NAV_ENFORCEMENT_CONTEXT}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}>{NAV_NOT_DECIDING}</p>
            <p className={styles.lede}>{NAV_DECISION_QUESTION}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}>{NAV_DESIGN_QUESTION}</p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}>{NAV_STAKES_MATH}</p>
          </div>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Clean Run</h4>
                <p>{NAV_OPTION_A_INSIGHT}</p>
              </button>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Hot Run</h4>
                <p>{NAV_OPTION_B_INSIGHT}</p>
              </button>
            </article>
          </div>
        </section>
      )}
      {tab === "data" && <NavigationData />}
      {tab === "notebook" && (
        <NavigationNotebook fields={fields} marks={marks} onField={onField} onMark={markField} />
      )}
      {tab === "twist" && (
        <section className={styles.section}>
          <h2>Twist</h2>
          <p className={styles.lede}>Ask your guide before revealing — Route 9 closure after base D2.</p>
          {!twistOpen ? (
            <button type="button" className={styles.btn} onClick={() => setTwistOpen(true)}>
              I&apos;ve been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="navigation-twist"
              film="navigation-twist"
              clip="twist"
              audioBase="/audio/navigation"
              paragraphs={NAVIGATION_TWIST}
              label="Route 9 closure"
              playLabel="Play the twist"
            />
          )}
        </section>
      )}
      {tab === "submit" && (
        <section className={styles.section}>
          <h2>Submit</h2>
          <p className={styles.lede}>
            {review
              ? "Desk review mode does not submit student work."
              : receipt
                ? `Submitted. Receipt #${receipt}. Your guide will confirm the outcome.`
                : "Submit your pick and notebook work. Provisional feedback stays guide-only until calibration (PRD R3). Assignments stay blocked until Wave 5 ship."}
          </p>
          {err && <p className={styles.err}>{err}</p>}
          {!review && !receipt && (
            <button type="button" className={styles.btn} disabled={busy} onClick={() => void submitWork()}>
              {busy ? "Sending…" : "Submit to guide"}
            </button>
          )}
        </section>
      )}
    </div>
  );
}