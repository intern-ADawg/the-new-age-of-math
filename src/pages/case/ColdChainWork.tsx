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
import { COLD_CHAIN_CASE_STEPS } from "../../data/coldChainCoach";
import {
  COLD_CHAIN_ADAEZE_CONTEXT,
  COLD_CHAIN_DECISION_QUESTION,
  COLD_CHAIN_DESIGN_QUESTION,
  COLD_CHAIN_NOT_DECIDING,
  COLD_CHAIN_OPTION_A_INSIGHT,
  COLD_CHAIN_OPTION_B_INSIGHT,
  COLD_CHAIN_PHYSICS_CONTEXT,
  COLD_CHAIN_STAKES_MATH,
} from "../../data/coldChainDilemma";
import { COLD_CHAIN_STORY, COLD_CHAIN_TWIST } from "../../data/coldChainStory";
import { ColdChainData } from "./ColdChainData";
import { ColdChainNotebook } from "./ColdChainNotebook";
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

/** Phase 2 port. Not assignable until Wave 5 desk intake + ops gate pass. */
export function ColdChainWork({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("cold-chain");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [twistOpen, setTwistOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(progress.receiptId ?? null);
  const step = COLD_CHAIN_CASE_STEPS[tab === "overview" ? "overview" : tab];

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
    markOpened("cold-chain");
    logEvent({ learner: learnerName, caseId: "cold-chain", type: "case_opened", payload: { tab: id } });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("cold-chain", { read: true });
    }
    if (id === "notebook") void syncProgress("cold-chain", { notebook: true });
    if (id === "overview") void syncProgress("cold-chain", { story: true });
    if (id === "warmup") void syncProgress("cold-chain", { skill: true });
  }

  async function submitWork() {
    setErr("");
    if (review) {
      setErr("This review does not submit student work.");
      return;
    }
    if (!pick) {
      setErr("Pick Light fleet or Heavy pair on the Dilemma tab before submitting.");
      setTab("dilemma");
      return;
    }
    setBusy(true);
    try {
      const work = { pick, fields, marks, twistRevealed: twistOpen };
      const data = await api<{ id: string }>("/api/submit", {
        method: "POST",
        json: { case_id: "cold-chain", pick, work },
      });
      markSubmitted("cold-chain", data.id);
      void syncProgress("cold-chain", { submitted: true, decision: true, pick });
      logEvent({ learner: learnerName, caseId: "cold-chain", type: "submit", payload: { id: data.id, pick } });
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
        caseId="cold-chain"
        caseTitle="Cold Chain"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}>HS · Calculus branch · Tier T3 · Port in progress</p>
          <h1>Case Study: Cold Chain</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>Adaeze Okonkwo · Gomba District</span>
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
              Story film, warm-up, twist narration, data, notebook, and Submit (Neon in dev) are on this rebuild.
              Verified classroom run and shippedCases wait on principal sign-off — not faked here.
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
          <p className={styles.lede}>Play the story — generator failure, rain, and two stamped orders before the truck leaves.</p>
          <StoryVideo
            seed="cold-chain"
            film="cold-chain"
            clip="overview"
            audioBase="/audio/cold-chain"
            paragraphs={COLD_CHAIN_STORY}
            label="Cold chain story"
            playLabel="Play the story"
          />
        </section>
      )}
      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <p className={styles.lede}>Surface area, volume, and percent — without Appendix C arrival hours or a winning order.</p>
          <CaseWarmup
            caseId="cold-chain"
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
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}>{COLD_CHAIN_ADAEZE_CONTEXT}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}>{COLD_CHAIN_PHYSICS_CONTEXT}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}>{COLD_CHAIN_NOT_DECIDING}</p>
            <p className={styles.lede}>{COLD_CHAIN_DECISION_QUESTION}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}>{COLD_CHAIN_DESIGN_QUESTION}</p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}>{COLD_CHAIN_STAKES_MATH}</p>
          </div>
          <div className={styles.grid2}>
            <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — Light fleet (four boxes)</h4>
                <p>{COLD_CHAIN_OPTION_A_INSIGHT}</p>
              </button>
            </article>
            <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — Heavy pair</h4>
                <p>{COLD_CHAIN_OPTION_B_INSIGHT}</p>
              </button>
            </article>
          </div>
        </section>
      )}
      {tab === "data" && <ColdChainData />}
      {tab === "notebook" && (
        <ColdChainNotebook fields={fields} marks={marks} onField={onField} onMark={markField} />
      )}
      {tab === "twist" && (
        <section className={styles.section}>
          <h2>Twist</h2>
          <p className={styles.lede}>Ask your guide before revealing — bridge detour after D2 is filed.</p>
          {!twistOpen ? (
            <button type="button" className={styles.btn} onClick={() => setTwistOpen(true)}>
              I&apos;ve been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="cold-chain-twist"
              film="cold-chain-twist"
              clip="twist"
              audioBase="/audio/cold-chain"
              paragraphs={COLD_CHAIN_TWIST}
              label="Bridge detour twist"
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