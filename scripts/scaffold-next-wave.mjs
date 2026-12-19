/**
 * Wave 0–2 shells for the curriculum-balance next wave.
 * Does not add cases to shippedCases.
 * Run: node scripts/scaffold-next-wave.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const CASES = [
  {
    id: "payroll-2-0",
    pascal: "Payroll20",
    camel: "payroll20",
    title: "Payroll 2.0",
    meta: "MS-stretch · Tier T3",
    pill: "Heroes Academy · Grampoline payroll shortfall",
    context:
      "Francesca Molianari must close a remaining-2019 payroll shortfall at Grampoline LLC. Full Stop ends one role; Even Keel cuts every remaining paycheck by the same percentage.",
    primaryMetric:
      "Dollars removed from the $25,000 remaining-2019-payroll shortfall target.",
    notDeciding:
      "You are not choosing who stays employed yet — you are naming what the metric measures and what each payroll path optimizes.",
    decisionQuestion:
      "Which payroll path should Francesca take when dollars removed from the remaining-2019 shortfall is the governing metric?",
    designQuestion:
      "What remaining-pay figures would you need per employee so Full Stop versus Even Keel comparisons are fair?",
    optionA: {
      label: "Full Stop",
      insight:
        "Let one employee go, closing the $25,000 shortfall in a single cut — commits to one remaining-pay total before comparing a shared percentage cut.",
    },
    optionB: {
      label: "Even Keel",
      insight:
        "Cut every remaining employee's pay by the same percentage, closing the same $25,000 shortfall — commits to a shared rate before comparing a single-role cut.",
    },
    stakes:
      "Corpus margin ≈ 5.8% — job-cut versus shared-pay-cut totals move with remaining 2019 pay, so the comparison must stay fair.",
    constPrefix: "PAYROLL_2_0",
  },
  {
    id: "nuclear-waste",
    pascal: "NuclearWaste",
    camel: "nuclearWaste",
    title: "Nuclear Waste",
    meta: "MS-stretch · HS-entry · Tier T3",
    pill: "Heroes Academy · Region Three storage award",
    context:
      "The Nuclear Regulatory Commissioners must award long-term storage for spent fuel rods. Safety rating is the commission's core public-safety mandate.",
    primaryMetric: "Safety rating (out of 5) — the commission's core public-safety mandate.",
    notDeciding:
      "You are not designing a storage site yet — you are naming what the metric measures and what each bid optimizes.",
    decisionQuestion:
      "Which storage bid should the commission award when safety rating is the governing metric?",
    designQuestion:
      "What capacity and shielding measurements would you need so Isolation International versus NuStorage comparisons are fair?",
    optionA: {
      label: "Isolation International",
      insight:
        "Award the contract to Isolation International — commits to above-ground cylindrical barrels and that firm's stated safety rating.",
    },
    optionB: {
      label: "NuStorage, LLC",
      insight:
        "Award the contract to NuStorage, LLC — commits to below-ground stacked crates and that firm's stated safety rating.",
    },
    stakes:
      "Corpus margin ≈ 6.67% — a modest safety-rating gap still has to be defended against cost, so the comparison must stay fair.",
    constPrefix: "NUCLEAR_WASTE",
  },
  {
    id: "house-plans",
    pascal: "HousePlans",
    camel: "housePlans",
    title: "House Plans",
    meta: "MS · Tier T2",
    pill: "Heroes Academy · Davidson family build",
    context:
      "The Davidson family must choose between the Country Farmhouse and the Ranch Estate under a lender ceiling on total project cost.",
    primaryMetric:
      "Total project cost as a percentage of the true $550,000 spending ceiling, at each floor plan's most upgraded affordable tier with an optimized amenity package.",
    notDeciding:
      "You are not signing a construction contract yet — you are naming what the metric measures and what each floor plan optimizes.",
    decisionQuestion:
      "Which floor plan should the Davidsons build when total project cost as a percentage of the spending ceiling is the governing metric?",
    designQuestion:
      "What square-footage and finish-tier costs would you need so Farmhouse versus Ranch Estate comparisons are fair?",
    optionA: {
      label: "Country Farmhouse",
      insight:
        "Build the Country Farmhouse — commits to the smaller heated-area plan before comparing Ranch Estate finish tiers.",
    },
    optionB: {
      label: "Ranch Estate",
      insight:
        "Build the Ranch Estate — commits to the larger heated-area plan before comparing Farmhouse finish tiers.",
    },
    stakes:
      "Corpus margin ≈ 0.11% — finish tier and amenity packages move cost against the lender ceiling, so the comparison must stay fair.",
    constPrefix: "HOUSE_PLANS",
  },
  {
    id: "travel-planner",
    pascal: "TravelPlanner",
    camel: "travelPlanner",
    title: "Travel Planner",
    meta: "MS · Tier T2",
    pill: "Heroes Academy · Betteridge California trip",
    context:
      "Gina Nesbit must book one sealed Southern California itinerary for the Betteridge family against a fixed trip budget.",
    primaryMetric:
      "Total booked trip cost (theme-park tickets after Gina's discount tier + Priceline-discounted hotel + Gina's 4% agency fee), in USD, checked against the family's fixed $3,950 budget cap.",
    notDeciding:
      "You are not rewriting the family's vacation dates yet — you are naming what the metric measures and what each itinerary optimizes.",
    decisionQuestion:
      "Which itinerary should Gina seal when total booked trip cost against the $3,950 cap is the governing metric?",
    designQuestion:
      "What ticket, hotel, and fee lines would you need so the Wizarding World Plan versus the Disney Classic Plan comparisons are fair?",
    optionA: {
      label: "Wizarding World Plan",
      insight:
        "Book 3 days at Universal Studios Hollywood, 1 day at San Diego Zoo, 1 beach day, and a more modest hotel farther from the park.",
    },
    optionB: {
      label: "Disney Classic Plan",
      insight:
        "Book 2 days at Disneyland, 1 day at LEGOLAND California, 1 beach day, and a divided executive suite near the park.",
    },
    stakes:
      "Corpus margin ≈ 8.29% — discount tiers and hotel distance move the booked total against the budget cap, so the comparison must stay fair.",
    constPrefix: "TRAVEL_PLANNER",
  },
  {
    id: "cinema",
    pascal: "Cinema",
    camel: "cinema",
    title: "Cinema",
    meta: "MS-stretch · HS-entry · Tier T3",
    pill: "Heroes Academy · Majesty Cinemas opening weekend",
    context:
      "Emily Carlin must assign Majesty Cinemas' single 150-seat theater for opening weekend while two major releases open together.",
    primaryMetric:
      "Opening-weekend (Thursday–Sunday) net profit — ticket revenue plus concession revenue, minus per-showing exhibition cost — for The Revengers and Lizzie And The Last Unicorn together.",
    notDeciding:
      "You are not changing theater seat counts yet — you are naming what the metric measures and what each house assignment optimizes.",
    decisionQuestion:
      "Which house assignment should Emily publish when opening-weekend net profit is the governing metric?",
    designQuestion:
      "What attendance and exhibition-cost figures would you need so Unicorn House versus Revengers House comparisons are fair?",
    optionA: {
      label: "The Unicorn House",
      insight:
        "Schedule the large 150-seat theater for only Lizzie And The Last Unicorn; The Revengers runs only in the 85-seat theaters.",
    },
    optionB: {
      label: "The Revengers House",
      insight:
        "Schedule the large 150-seat theater for only The Revengers; Lizzie And The Last Unicorn runs only in the 85-seat theaters.",
    },
    stakes:
      "Corpus margin ≈ 2.86% — seat mix and per-showing cost move opening-weekend profit, so the comparison must stay fair.",
    constPrefix: "CINEMA",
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
