/**
 * One-off generator: Wave 0–2 port shells for queued Phase 3 cases.
 * Run: node scripts/scaffold-port-cases.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const CASES = [
  {
    id: "airplane-manufacturer",
    pascal: "AirplaneManufacturer",
    camel: "airplaneManufacturer",
    title: "Airplane Manufacturer",
    meta: "MS-stretch · HS-entry · Tier T3",
    pill: "Heroes Academy · turbine vs O-ring pitch",
    context:
      "A contract shop must pitch one part family to an airplane manufacturer. Laser cutting minutes per square meter of finished part is the efficiency metric.",
    primaryMetric:
      "Cutting efficiency: minutes of laser cutting time per square meter of finished part (lower is better).",
    notDeciding:
      "You are not picking raw feedstock yet — you are naming what the metric measures and what each pitch optimizes.",
    decisionQuestion:
      "Which pitch should the shop lead with when cutting efficiency per finished square meter is the governing metric?",
    designQuestion:
      "What would you need to measure on each part so the disk versus O-ring comparison is fair?",
    optionA: { label: "Turbine disks", insight: "Pitch to produce turbine disks — commits to disk geometry and kerf patterns before comparing O-ring layouts." },
    optionB: { label: "Inlet O-rings", insight: "Pitch to produce inlet O-rings — commits to ring perimeter cuts before comparing disk plate areas." },
    stakes: "Corpus margin ≈ 19.4% — efficiency gaps between pitches are large enough to matter in the bid.",
    constPrefix: "AIRPLANE_MANUFACTURER",
  },
  {
    id: "electoral-college",
    pascal: "ElectoralCollege",
    camel: "electoralCollege",
    title: "Electoral College",
    meta: "MS-stretch · HS-entry · Tier T3",
    pill: "Adventure · swing-state travel budget",
    context:
      "A campaign has a fixed remaining travel budget before Election Day. Advisors must recommend how to allocate stops across swing states.",
    primaryMetric:
      "Total projected electoral votes secured within the remaining travel budget (higher is better; viable plans must clear 270).",
    notDeciding:
      "You are not forecasting turnout yet — you are naming what the metric measures and what each strategy optimizes.",
    decisionQuestion:
      "Which travel strategy should the campaign adopt when projected electoral votes within budget is the governing metric?",
    designQuestion:
      "What would you need to estimate per state so big-prize versus margin strategies compare fairly?",
    optionA: {
      label: "Big-Prize Strategy",
      insight:
        "Concentrate budget in the highest-electoral-vote swing states (e.g. Florida, Pennsylvania) — puts the largest vote blocks in play.",
    },
    optionB: {
      label: "Margin Strategy",
      insight:
        "Concentrate budget in the narrowest-margin swing states regardless of size — spreads the bet across several close races.",
    },
    stakes: "Corpus margin ≈ 13.4% — vote projections shift with how travel time is modeled.",
    constPrefix: "ELECTORAL_COLLEGE",
  },
  {
    id: "gerrymandering",
    pascal: "Gerrymandering",
    camel: "gerrymandering",
    title: "Gerrymandering",
    meta: "MS-stretch · HS-entry · Tier T3",
    pill: "Adventure · Idaho redistricting",
    context:
      "Analysts must recommend one of two three-district maps for a growing state. Fairness is judged by wasted-votes efficiency gap on 2020 congressional results.",
    primaryMetric:
      "Absolute value of the statewide efficiency gap (%) from the proposed map — lower absolute value is more balanced.",
    notDeciding:
      "You are not drawing lines yet — you are naming what the metric measures and what each plan optimizes.",
    decisionQuestion:
      "Which map should analysts recommend when absolute efficiency gap is the governing fairness metric?",
    designQuestion:
      "What vote totals would you need per district so Whole Valley versus Balanced Split comparisons are fair?",
    optionA: {
      label: "Whole Valley Plan",
      insight:
        "Keep Ada+Canyon (Treasure Valley) intact in District 3 — preserves a compact urban core at the cost of rural balance elsewhere.",
    },
    optionB: {
      label: "Balanced Split Plan",
      insight:
        "Split Ada and Canyon population across two districts — balances rural/urban weight statewide at the cost of splitting the urban core.",
    },
    stakes: "Corpus margin ≈ 0% — plans can tie on efficiency gap; tie-breakers depend on wasted-vote math.",
    constPrefix: "GERRYMANDERING",
  },
  {
    id: "family-trip",
    pascal: "FamilyTrip",
    camel: "familyTrip",
    title: "Family Trip",
    meta: "MS-core · Tier T2",
    pill: "Adventure · Boise to Gilbert",
    context:
      "A family compares flying Allegiant from Boise to Phoenix-Mesa Gateway versus driving the Odyssey to Gilbert for Thanksgiving.",
    primaryMetric:
      "Total fully-loaded transportation cost (USD) — fly priced at Allegiant fare plus fees; drive priced at IRS standard mileage rate.",
    notDeciding:
      "You are not booking tickets yet — you are naming what the metric measures and what each option optimizes.",
    decisionQuestion:
      "Which transportation option should the family plan around when fully-loaded cost is the governing metric?",
    designQuestion:
      "What costs must be in the numerator so fly versus drive comparisons use the same accounting rules?",
    optionA: {
      label: "Fly Allegiant",
      insight:
        "Boise → Phoenix-Mesa Gateway on Allegiant — commits to advertised round-trip fare plus federal fees as the cost basis.",
    },
    optionB: {
      label: "Drive the Odyssey",
      insight:
        "Boise → Gilbert in the minivan — commits to IRS standard mileage rate on total miles as the cost basis.",
    },
    stakes: "Corpus margin ≈ 10.6% — fee and mileage assumptions move which option looks cheaper.",
    constPrefix: "FAMILY_TRIP",
  },
  {
    id: "wildfire",
    pascal: "Wildfire",
    camel: "wildfire",
    title: "Wildfire",
    meta: "MS-stretch · Tier T3",
    pill: "Heroes Academy · Soledad Canyon Fire",
    context:
      "Incident command must recommend where to deploy a National Guard rapid response force as the Soledad Canyon Fire spreads toward towns.",
    primaryMetric:
      "Hours of lead time before the fire, at its reported flank spread rate, reaches each town's outskirts.",
    notDeciding:
      "You are not ordering evacuations yet — you are naming what the metric measures and what each deployment optimizes.",
    decisionQuestion:
      "Where should the rapid response force deploy when lead time to town outskirts is the governing metric?",
    designQuestion:
      "What spread rate and distance measurements would you need so San Fernando versus Santa Clarita comparisons are fair?",
    optionA: {
      label: "Deploy to San Fernando",
      insight: "Recommend deployment to San Fernando — commits resources to defending that town's perimeter first.",
    },
    optionB: {
      label: "Deploy to Santa Clarita",
      insight: "Recommend deployment to Santa Clarita — commits resources to defending that town's perimeter first.",
    },
    stakes: "Corpus margin ≈ 1.1% — small differences in spread assumptions flip which town has more lead time.",
    constPrefix: "WILDFIRE",
  },
];

function write(rel, content) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log("wrote", rel);
}

for (const c of CASES) {
  const U = c.constPrefix;
  write(
    `src/data/${c.camel}Coach.ts`,
    `/** Written coach rules for ${c.title} (Wave 0–2 scaffold). */

export const ${U}_CASE_STEPS = {
  overview: {
    title: "Story",
    goal: "Set ${c.title} stakes from the corpus. No route arithmetic yet.",
  },
  warmup: {
    title: "Warm-up",
    goal: "Practice skills from the case domain — not appendix totals.",
  },
  dilemma: {
    title: "Dilemma",
    goal: "Clarify the primary metric. Do not say which option wins.",
  },
  data: {
    title: "Data",
    goal: "Help them read appendix tables and units. Do not give winning totals.",
  },
  notebook: {
    title: "Notebook",
    goal: "Ask what deliverable they are on. Do not reveal the winning option.",
  },
  twist: {
    title: "Twist",
    goal: "After guide discussion — constraint not in the base model.",
  },
  submit: {
    title: "Submit",
    goal: "Check pick readiness. Submit stays off until Wave 5 ship.",
  },
} as const;
`,
  );

  write(
    `src/data/${c.camel}Dilemma.ts`,
    `/** Dilemma copy — corpus options A/B (readmodel ${c.id}). */

export const ${U}_PRIMARY_METRIC = ${JSON.stringify(c.primaryMetric)};

export const ${U}_CONTEXT = ${JSON.stringify(c.context)};

export const ${U}_NOT_DECIDING = ${JSON.stringify(c.notDeciding)};

export const ${U}_DECISION_QUESTION = ${JSON.stringify(c.decisionQuestion)};

export const ${U}_DESIGN_QUESTION = ${JSON.stringify(c.designQuestion)};

export const ${U}_OPTION_A_INSIGHT = ${JSON.stringify(c.optionA.insight)};

export const ${U}_OPTION_B_INSIGHT = ${JSON.stringify(c.optionB.insight)};

export const ${U}_STAKES_MATH = ${JSON.stringify(c.stakes)};
`,
  );

  write(
    `src/desk/${c.camel}Chapters.ts`,
    `/**
 * Chapter grades for ${c.title} — Wave 0–2 scaffold (honest gaps on story/media).
 */

import { ${U}_CASE_STEPS } from "../data/${c.camel}Coach";
import { CHAPTER_RUBRIC, type ChapterGrade, type ChapterId } from "./chapterRubric";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return { id, label: spec.label, rule: spec.rule, status, detail };
}

export const ${U}_SURFACE = {
  dilemmaCards: true,
  dataTables: false,
  notebookSteps: false,
  warmupDrills: false,
  twistFilm: false,
};

export function ${c.camel}ChapterChecks(evidence: {
  clipNames: string[];
  animated: boolean;
}): ChapterGrade[] {
  const hasAudio = evidence.clipNames.length > 0;
  const animated = evidence.animated;
  return [
    row(
      "story",
      animated && hasAudio ? "pass" : "gap",
      animated && hasAudio
        ? \`Narration present (\${evidence.clipNames.length} clips).\`
        : "Wave 0–2 scaffold — no story mp3s or film wired yet.",
    ),
    row("warmup", "gap", \`\${${U}_CASE_STEPS.warmup.goal} (not built).\`),
    row("dilemma", "pass", "Dilemma tab wired with corpus A/B cards."),
    row("data", "gap", "Data tab stub only."),
    row("notebook", "gap", "Notebook tab stub only."),
    row("twist", "gap", "Twist film not wired."),
    row("coaching", "pass", "CoachDrawer steps filed per tab."),
    row("math", "gap", "Notebook/math deliverable not built."),
  ];
}
`,
  );

  const impCoach = c.camel.replace(/([A-Z])/g, (m, _, i) => (i ? m : m));
  write(
    `src/pages/case/${c.pascal}Work.tsx`,
    `import { useUser } from "@clerk/react";
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { logEvent as writeEvent } from "../../lib/events";
import { getProgress, markOpened } from "../../lib/storage";
import { syncProgress } from "../../lib/syncProgress";
import { CoachDrawer } from "../../components/CoachDrawer";
import { ${U}_CASE_STEPS } from "../../data/${c.camel}Coach";
import {
  ${U}_CONTEXT,
  ${U}_DECISION_QUESTION,
  ${U}_DESIGN_QUESTION,
  ${U}_NOT_DECIDING,
  ${U}_OPTION_A_INSIGHT,
  ${U}_OPTION_B_INSIGHT,
  ${U}_PRIMARY_METRIC,
  ${U}_STAKES_MATH,
} from "../../data/${c.camel}Dilemma";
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

export function ${c.pascal}Work({ review = false }: { review?: boolean }) {
  const { user, isLoaded } = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? { receiptId: null } : getProgress("${c.id}");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const step = ${U}_CASE_STEPS[tab === "overview" ? "overview" : tab];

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
    markOpened("${c.id}");
    logEvent({
      learner: learnerName,
      caseId: "${c.id}",
      type: "case_opened",
      payload: { tab: id },
    });
    if (id === "dilemma" || id === "data" || id === "notebook") {
      void syncProgress("${c.id}", { read: true });
    }
    if (id === "overview") void syncProgress("${c.id}", { story: true });
    if (id === "warmup") void syncProgress("${c.id}", { skill: true });
  }

  return (
    <div className={styles.page}>
      <CoachDrawer
        caseId="${c.id}"
        caseTitle="${c.title}"
        learnerName={review ? "Review" : learnerName}
        quiet={review}
        step={{ title: step.title, goal: step.goal, inputs: { chapter: tab, pick } }}
      />
      {!review && (
        <div className={styles.portBanner}>
          <div className={styles.portBannerInner}>
            <strong>Port in progress (MB2-12).</strong> This student URL is for scaffold and desk UAT only — not assignable
            in Hero until machine intake is green, principal desk sign-off, and listing in{" "}
            <code>shippedCases</code> (off <code>PORT_IN_PROGRESS</code>).
          </div>
        </div>
      )}
      <header className={styles.top}>
        <div className={styles.wrap}>
          <Link className={styles.back} to={review ? "/desk" : "/home"}>
            ← {review ? "Case desk" : "Home"}
          </Link>
          <p className={styles.meta}>{${JSON.stringify(c.meta)}}</p>
          <h1>Case Study: ${c.title}</h1>
          <div className={styles.pillbar}>
            <span className={styles.pill}>{${JSON.stringify(c.pill)}}</span>
            <span className={styles.pill}>{pick ? \`Studio lean: \${pick}\` : "No lean yet"}</span>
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
          <p className={styles.waveBanner}>
            Wave 0–2 scaffold: story film, narration, and photo beats are not wired yet (see{" "}
            <code>PROGRESS_WAVES.md</code>).
          </p>
          <p className={styles.lede}>
            Corpus case is published; this shell is the Hero rebuild path for branch coverage.
          </p>
        </section>
      )}

      {tab === "warmup" && (
        <section className={styles.section}>
          <h2>Skill warm-up</h2>
          <p className={styles.waveBanner}>Warm-up drills arrive in Wave 3+.</p>
          <p className={styles.lede}>Domain skills from the corpus — not built in this scaffold.</p>
        </section>
      )}

      {tab === "dilemma" && (
        <section className={styles.section}>
          <h2>The dilemma</h2>
          <div className={styles.card}>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem" }}>{${U}_CONTEXT}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}>{${U}_PRIMARY_METRIC}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}>{${U}_NOT_DECIDING}</p>
            <p className={styles.lede}>{${U}_DECISION_QUESTION}</p>
            <p style={{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}>{${U}_DESIGN_QUESTION}</p>
            <p style={{ margin: 0, fontSize: "0.88rem" }}>{${U}_STAKES_MATH}</p>
          </div>
          <div className={styles.grid2}>
            <article className={\`\${styles.option} \${pick === "A" ? styles.picked : ""}\`}>
              <button type="button" className={styles.choose} onClick={() => setPick("A")}>
                <h4>A — ${c.optionA.label}</h4>
                <p>{${U}_OPTION_A_INSIGHT}</p>
              </button>
            </article>
            <article className={\`\${styles.option} \${pick === "B" ? styles.picked : ""}\`}>
              <button type="button" className={styles.choose} onClick={() => setPick("B")}>
                <h4>B — ${c.optionB.label}</h4>
                <p>{${U}_OPTION_B_INSIGHT}</p>
              </button>
            </article>
          </div>
        </section>
      )}

      {tab === "data" && (
        <section className={styles.section}>
          <h2>Data</h2>
          <p className={styles.waveBanner}>Appendix tables and presentation bar — Wave 3+.</p>
        </section>
      )}

      {tab === "notebook" && (
        <section className={styles.section}>
          <h2>Notebook</h2>
          <p className={styles.waveBanner}>Notebook steps and math checks — Wave 3+.</p>
        </section>
      )}

      {tab === "twist" && (
        <section className={styles.section}>
          <h2>Twist</h2>
          <p className={styles.waveBanner}>Twist film and narration — Wave 4+.</p>
        </section>
      )}

      {tab === "submit" && (
        <section className={styles.section}>
          <h2>Submit</h2>
          <p className={styles.lede}>
            {review
              ? "Desk review mode does not submit student work."
              : progress.receiptId
                ? \`Receipt on file (#\${progress.receiptId}).\`
                : "Submit stays disabled until Wave 5 ship — case is on PORT_IN_PROGRESS (MB2-12)."}
          </p>
        </section>
      )}
    </div>
  );
}
`,
  );
}

console.log("Done.", CASES.length, "cases");