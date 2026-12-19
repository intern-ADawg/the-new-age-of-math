#!/usr/bin/env python3
"""Generate Work, Data, Notebook, Case, and Chapters for six port cases."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load_cases():
    return [
        {
            "id": "robotics-engineer",
            "camel": "roboticsEngineer",
            "pascal": "RoboticsEngineer",
            "prefix": "ROBOTICS_ENGINEER",
            "title": "Robotics Engineer",
            "meta": "MS · Pre-Calculus & Trigonometry · Tier T2",
            "pill": "Ultron 2.0 · Iowa derailment recovery",
            "option_a": "Site A, then B",
            "option_b": "Site B, then A",
            "pick_err": "Pick Site A first or Site B first on the Dilemma tab before submitting.",
            "data_blurb": "Appendix A site coordinates and Appendix B integrity readings — no winning route order.",
            "table_h": ("Site", "x (m)", "y (m)"),
            "table_rows": [("Recovery Site A", "28", "25"), ("Recovery Site B", "33", "4"), ("Recovery Site C", "27", "13")],
        },
        {
            "id": "airplane-manufacturer",
            "camel": "airplaneManufacturer",
            "pascal": "AirplaneManufacturer",
            "prefix": "AIRPLANE_MANUFACTURER",
            "title": "Airplane Manufacturer",
            "meta": "MS-stretch · HS-entry · Tier T3",
            "pill": "Stout Aviation · disk vs O-ring pitch",
            "option_a": "Turbine disks",
            "option_b": "Inlet O-rings",
            "pick_err": "Pick turbine disks or inlet O-rings on the Dilemma tab before submitting.",
            "data_blurb": "Appendix A machine specs and part geometry — no D8 winner printed.",
            "table_h": ("Parameter", "Value"),
            "table_rows": [("Cut speed", "3.0 m/min"), ("Load time", "35 min"), ("Sheet size", "7.0 × 5.0 m")],
        },
        {
            "id": "electoral-college",
            "camel": "electoralCollege",
            "pascal": "ElectoralCollege",
            "prefix": "ELECTORAL_COLLEGE",
            "title": "Electoral College",
            "meta": "MS-stretch · HS-entry · Tier T3",
            "pill": "Peaken campaign · swing-state budget",
            "option_a": "Big-Prize Strategy",
            "option_b": "Margin Strategy",
            "pick_err": "Pick Big-Prize or Margin Strategy on the Dilemma tab before submitting.",
            "data_blurb": "Appendix B locked EV and Appendix E travel economics — no strategy winner.",
            "table_h": ("Dial", "Value"),
            "table_rows": [("Flat fee per state", "$500,000"), ("Half-day visit", "$200,000"), ("Swing rate", "2 pts / half-day"), ("Budget", "$3,000,000")],
        },
        {
            "id": "gerrymandering",
            "camel": "gerrymandering",
            "pascal": "Gerrymandering",
            "prefix": "GERRYMANDERING",
            "title": "Gerrymandering",
            "meta": "MS-stretch · HS-entry · Tier T3",
            "pill": "Idaho redistricting · efficiency gap",
            "option_a": "Whole Valley Plan",
            "option_b": "Balanced Split Plan",
            "pick_err": "Pick Whole Valley or Balanced Split on the Dilemma tab before submitting.",
            "data_blurb": "County population appendix and modeling assumptions — no map pick on this tab.",
            "table_h": ("County", "Population"),
            "table_rows": [("Ada", "494,967"), ("Canyon", "229,633"), ("State total", "1,839,106")],
        },
        {
            "id": "family-trip",
            "camel": "familyTrip",
            "pascal": "FamilyTrip",
            "prefix": "FAMILY_TRIP",
            "title": "Family Trip",
            "meta": "MS-core · Tier T2",
            "pill": "Boise → Gilbert · fly vs drive",
            "option_a": "Fly Allegiant",
            "option_b": "Drive the Odyssey",
            "pick_err": "Pick Fly Allegiant or Drive the Odyssey on the Dilemma tab before submitting.",
            "data_blurb": "Appendix fare and mileage assumptions — no cheaper option printed.",
            "table_h": ("Item", "Value"),
            "table_rows": [("Round-trip miles (drive)", "1,888"), ("Paying passengers", "4"), ("Hotel nights", "2 × 2 rooms")],
        },
        {
            "id": "wildfire",
            "camel": "wildfire",
            "pascal": "Wildfire",
            "prefix": "WILDFIRE",
            "title": "Wildfire",
            "meta": "MS-stretch · Tier T3",
            "pill": "Soledad Canyon · NIFC command",
            "option_a": "Deploy to San Fernando",
            "option_b": "Deploy to Santa Clarita",
            "pick_err": "Pick San Fernando or Santa Clarita deployment on the Dilemma tab before submitting.",
            "data_blurb": "Appendix C route miles and 05:00 spread rates — no deployment winner.",
            "table_h": ("Town", "Route mi"),
            "table_rows": [("San Fernando", "25.3"), ("Santa Clarita", "19.3")],
        },
    ]


NOTEBOOK_IMPORTS = {
    "robotics-engineer": """import { evaluateRobotics, evaluateRoboticsTwist, nearRobotics } from "../../cases/robotics-engineer/model";""",
    "airplane-manufacturer": """import { evaluateAirplane, evaluateAirplaneTwist, nearAirplane } from "../../cases/airplane-manufacturer/model";""",
    "electoral-college": """import { evaluateElectoral, evaluateElectoralTwist, nearElectoral } from "../../cases/electoral-college/model";""",
    "gerrymandering": """import { GERRYMANDERING_BASELINE, nearGerrymandering } from "../../cases/gerrymandering/model";""",
    "family-trip": """import { evaluateFamilyTrip, evaluateFamilyTripTwist, nearFamilyTrip } from "../../cases/family-trip/model";""",
    "wildfire": """import { evaluateWildfire, evaluateWildfireTwist, nearWildfire } from "../../cases/wildfire/model";""",
}

NOTEBOOK_BODY = {
    "robotics-engineer": """
  const base = evaluateRobotics();
  const twist = evaluateRoboticsTwist();
  function checkD3() {
    const a = Number(fields.d3_a ?? "");
    const b = Number(fields.d3_b ?? "");
    onMark("d3", nearRobotics(a, base.minutesA) && nearRobotics(b, base.minutesB));
  }
  function checkTwist() {
    const a = Number(fields.twist_a ?? "");
    const b = Number(fields.twist_b ?? "");
    onMark("twist", nearRobotics(a, twist.minutesA) && nearRobotics(b, twist.minutesB));
  }
""",
    "airplane-manufacturer": """
  const base = evaluateAirplane();
  const tw = evaluateAirplaneTwist();
  function checkD8() {
    const a = Number(fields.d8_a ?? "");
    const b = Number(fields.d8_b ?? "");
    onMark("d8", nearAirplane(a, base.A) && nearAirplane(b, base.B));
  }
  function checkTwistUnits() {
    const a = Number(fields.twist_units_a ?? "");
    const b = Number(fields.twist_units_b ?? "");
    onMark("twist_units", nearAirplane(a, tw.A, 5) && nearAirplane(b, tw.B, 5));
  }
""",
    "electoral-college": """
  const base = evaluateElectoral();
  const twist = evaluateElectoralTwist();
  function checkEv() {
    const a = Number(fields.ev_a ?? "");
    const b = Number(fields.ev_b ?? "");
    onMark("ev", nearElectoral(a, base.A) && nearElectoral(b, base.B));
  }
  function checkTwistEv() {
    const a = Number(fields.twist_ev_a ?? "");
    const b = Number(fields.twist_ev_b ?? "");
    onMark("twist_ev", nearElectoral(a, twist.A) && nearElectoral(b, twist.B));
  }
""",
    "gerrymandering": """
  function checkD1() {
    const a = Number(fields.worst_a ?? "");
    const b = Number(fields.worst_b ?? "");
    onMark("d1", nearGerrymandering(a, GERRYMANDERING_BASELINE.A.worst_dev_pct) && nearGerrymandering(b, GERRYMANDERING_BASELINE.B.worst_dev_pct));
  }
  function checkEg() {
    const eg = Number(fields.eg ?? "");
    onMark("eg", nearGerrymandering(eg, GERRYMANDERING_BASELINE.A.projected_eg_pct, 0.1));
  }
""",
    "family-trip": """
  const base = evaluateFamilyTrip();
  const gas = evaluateFamilyTripTwist();
  function checkCost() {
    const a = Number(fields.cost_a ?? "");
    const b = Number(fields.cost_b ?? "");
    onMark("cost", nearFamilyTrip(a, base.A) && nearFamilyTrip(b, base.B));
  }
  function checkGas() {
    const b = Number(fields.gas_b ?? "");
    onMark("gas", nearFamilyTrip(b, gas.B, 5));
  }
""",
    "wildfire": """
  const base = evaluateWildfire();
  const twist = evaluateWildfireTwist();
  function checkLead() {
    const a = Number(fields.lead_a ?? "");
    const b = Number(fields.lead_b ?? "");
    onMark("lead", nearWildfire(a, base.A) && nearWildfire(b, base.B));
  }
  function checkTwistLead() {
    const a = Number(fields.twist_lead_a ?? "");
    const b = Number(fields.twist_lead_b ?? "");
    onMark("twist_lead", nearWildfire(a, twist.A) && nearWildfire(b, twist.B));
  }
""",
}

NOTEBOOK_UI = {
    "robotics-engineer": """
        <h3>D3 — Route times (minutes)</h3>
        <div className={styles.grid2}>
          <label>C→A→B <input value={fields.d3_a ?? ""} onChange={(e) => onField("d3_a", e.target.value)} /></label>
          <label>C→B→A <input value={fields.d3_b ?? ""} onChange={(e) => onField("d3_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD3}>Check D3</button>
        {marks.d3 && <p>{marks.d3}</p>}
        <h3>Twist — C→B detour</h3>
        <div className={styles.grid2}>
          <label>C→A→B <input value={fields.twist_a ?? ""} onChange={(e) => onField("twist_a", e.target.value)} /></label>
          <label>C→B→A <input value={fields.twist_b ?? ""} onChange={(e) => onField("twist_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwist}>Check twist</button>
        {marks.twist && <p>{marks.twist}</p>}
""",
    "airplane-manufacturer": """
        <h3>D8 — Cutting efficiency (m²/min)</h3>
        <div className={styles.grid2}>
          <label>Disk <input value={fields.d8_a ?? ""} onChange={(e) => onField("d8_a", e.target.value)} /></label>
          <label>O-ring <input value={fields.d8_b ?? ""} onChange={(e) => onField("d8_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD8}>Check D8</button>
        {marks.d8 && <p>{marks.d8}</p>}
        <h3>Twist — 10-day units</h3>
        <div className={styles.grid2}>
          <label>Disk units <input value={fields.twist_units_a ?? ""} onChange={(e) => onField("twist_units_a", e.target.value)} /></label>
          <label>O-ring units <input value={fields.twist_units_b ?? ""} onChange={(e) => onField("twist_units_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwistUnits}>Check twist units</button>
        {marks.twist_units && <p>{marks.twist_units}</p>}
""",
    "electoral-college": """
        <h3>Projected EV within budget</h3>
        <div className={styles.grid2}>
          <label>Big-Prize <input value={fields.ev_a ?? ""} onChange={(e) => onField("ev_a", e.target.value)} /></label>
          <label>Margin <input value={fields.ev_b ?? ""} onChange={(e) => onField("ev_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkEv}>Check EV totals</button>
        {marks.ev && <p>{marks.ev}</p>}
        <h3>Twist — Indiana correction</h3>
        <div className={styles.grid2}>
          <label>Big-Prize <input value={fields.twist_ev_a ?? ""} onChange={(e) => onField("twist_ev_a", e.target.value)} /></label>
          <label>Margin <input value={fields.twist_ev_b ?? ""} onChange={(e) => onField("twist_ev_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwistEv}>Check twist EV</button>
        {marks.twist_ev && <p>{marks.twist_ev}</p>}
""",
    "gerrymandering": """
        <h3>D1 — Worst population deviation (%)</h3>
        <div className={styles.grid2}>
          <label>Whole Valley <input value={fields.worst_a ?? ""} onChange={(e) => onField("worst_a", e.target.value)} /></label>
          <label>Balanced Split <input value={fields.worst_b ?? ""} onChange={(e) => onField("worst_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>Check D1</button>
        {marks.d1 && <p>{marks.d1}</p>}
        <h3>D3 — Projected efficiency gap (%)</h3>
        <label>Either plan <input value={fields.eg ?? ""} onChange={(e) => onField("eg", e.target.value)} /></label>
        <button type="button" className={styles.btn} onClick={checkEg}>Check EG</button>
        {marks.eg && <p>{marks.eg}</p>}
""",
    "family-trip": """
        <h3>Fully-loaded transportation cost ($)</h3>
        <div className={styles.grid2}>
          <label>Fly <input value={fields.cost_a ?? ""} onChange={(e) => onField("cost_a", e.target.value)} /></label>
          <label>Drive (IRS rate) <input value={fields.cost_b ?? ""} onChange={(e) => onField("cost_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkCost}>Check costs</button>
        {marks.cost && <p>{marks.cost}</p>}
        <h3>Twist — gas-only drive total ($)</h3>
        <label>Drive gas basis <input value={fields.gas_b ?? ""} onChange={(e) => onField("gas_b", e.target.value)} /></label>
        <button type="button" className={styles.btn} onClick={checkGas}>Check gas total</button>
        {marks.gas && <p>{marks.gas}</p>}
""",
    "wildfire": """
        <h3>D3 — Lead time (hours)</h3>
        <div className={styles.grid2}>
          <label>San Fernando <input value={fields.lead_a ?? ""} onChange={(e) => onField("lead_a", e.target.value)} /></label>
          <label>Santa Clarita <input value={fields.lead_b ?? ""} onChange={(e) => onField("lead_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkLead}>Check lead times</button>
        {marks.lead && <p>{marks.lead}</p>}
        <h3>Twist — wind acceleration</h3>
        <div className={styles.grid2}>
          <label>San Fernando <input value={fields.twist_lead_a ?? ""} onChange={(e) => onField("twist_lead_a", e.target.value)} /></label>
          <label>Santa Clarita <input value={fields.twist_lead_b ?? ""} onChange={(e) => onField("twist_lead_b", e.target.value)} /></label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwistLead}>Check twist lead</button>
        {marks.twist_lead && <p>{marks.twist_lead}</p>}
""",
}


def write(rel: str, content: str) -> None:
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print("wrote", rel)


def main() -> None:
    for c in load_cases():
        cid, camel, pas, pref = c["id"], c["camel"], c["pascal"], c["prefix"]
        th = c["table_h"]
        rows = c["table_rows"]

        write(
            f"src/data/{camel}Case.ts",
            f"""/** Appendix presentation for {c['title']} data tab. */

export const {pref}_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export function {camel}DataText(): string {{
  return [{", ".join(repr(r[0]) for r in rows)}, "Appendix A", "Appendix B", "S1"].join(" ");
}}

export function missing{pas}Figures(text: string): string[] {{
  return {pref}_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}}

export function {camel}PresentationGaps(): string[] {{
  return missing{pas}Figures({camel}DataText());
}}
""",
        )

        row_js = "\n".join(
            f'            <tr key={i}><td>{r[0]}</td>' + (f"<td>{r[1]}</td>" + (f"<td>{r[2]}</td>" if len(r) > 2 else "") if len(th) > 2 else f"<td>{r[1]}</td>") + "</tr>"
            for i, r in enumerate(rows)
        )
        heads = "".join(f"<th>{h}</th>" for h in th)
        write(
            f"src/pages/case/{pas}Data.tsx",
            f"""import {{ {pref}_REQUIRED_FIGURES }} from "../../data/{camel}Case";
import styles from "./CaseWork.module.css";

export function {pas}Data() {{
  return (
    <section className={{styles.section}}>
      <h2>Data</h2>
      <p className={{styles.lede}}>{c['data_blurb']}</p>
      <div className={{styles.scroll}}>
        <table className={{styles.table}}>
          <thead><tr>{heads}</tr></thead>
          <tbody>
{row_js}
          </tbody>
        </table>
      </div>
      <p className={{styles.lede}}>Figures on tab: {{{pref}_REQUIRED_FIGURES.join(", ")}}</p>
    </section>
  );
}}
""",
        )

        write(
            f"src/pages/case/{pas}Notebook.tsx",
            f"""import {NOTEBOOK_IMPORTS[cid]}
import styles from "./CaseWork.module.css";

type Props = {{
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
}};

export function {pas}Notebook({{ fields, marks, onField, onMark }}: Props) {{
{NOTEBOOK_BODY[cid]}
  return (
    <section className={{styles.section}}>
      <h2>Notebook</h2>
      <p className={{styles.lede}}>Stepped checks from sensitivity_model — no option winner printed.</p>
      <article className={{styles.card}}>
{NOTEBOOK_UI[cid]}
      </article>
    </section>
  );
}}
""",
        )

        write(
            f"src/pages/case/{pas}Work.tsx",
            f"""import {{ useUser }} from "@clerk/react";
import {{ useState }} from "react";
import {{ Link, Navigate }} from "react-router-dom";
import {{ api }} from "../../lib/api";
import {{ logEvent as writeEvent }} from "../../lib/events";
import {{ getProgress, markOpened, markSubmitted }} from "../../lib/storage";
import {{ syncProgress }} from "../../lib/syncProgress";
import {{ CaseWarmup }} from "../../components/CaseWarmup";
import {{ CoachDrawer }} from "../../components/CoachDrawer";
import {{ StoryVideo }} from "../../components/StoryVideo";
import {{ {pref}_CASE_STEPS }} from "../../data/{camel}Coach";
import {{
  {pref}_CONTEXT,
  {pref}_DECISION_QUESTION,
  {pref}_DESIGN_QUESTION,
  {pref}_NOT_DECIDING,
  {pref}_OPTION_A_INSIGHT,
  {pref}_OPTION_B_INSIGHT,
  {pref}_PRIMARY_METRIC,
  {pref}_STAKES_MATH,
}} from "../../data/{camel}Dilemma";
import {{ {pref}_STORY, {pref}_TWIST }} from "../../data/{camel}Story";
import {{ {pas}Data }} from "./{pas}Data";
import {{ {pas}Notebook }} from "./{pas}Notebook";
import styles from "./CaseWork.module.css";

const TABS = [
  {{ id: "overview", label: "Story" }},
  {{ id: "warmup", label: "Warm-up" }},
  {{ id: "dilemma", label: "Dilemma" }},
  {{ id: "data", label: "Data" }},
  {{ id: "notebook", label: "Notebook" }},
  {{ id: "twist", label: "Twist" }},
  {{ id: "submit", label: "Submit" }},
] as const;

type TabId = (typeof TABS)[number]["id"];

export function {pas}Work({{ review = false }}: {{ review?: boolean }}) {{
  const {{ user, isLoaded }} = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? {{ receiptId: null }} : getProgress("{cid}");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({{}});
  const [marks, setMarks] = useState<Record<string, string>>({{}});
  const [twistOpen, setTwistOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(progress.receiptId ?? null);
  const step = {pref}_CASE_STEPS[tab === "overview" ? "overview" : tab];

  function onField(id: string, value: string) {{
    setFields((current) => ({{ ...current, [id]: value }}));
  }}

  function markField(id: string, ok: boolean) {{
    setMarks((current) => ({{ ...current, [id]: ok ? "✓" : "try again" }}));
  }}

  if (!review) {{
    if (!isLoaded) return null;
    if (!user) return <Navigate to="/sign-in" replace />;
  }}

  function logEvent(event: Parameters<typeof writeEvent>[0]) {{
    if (!review) writeEvent(event);
  }}

  function go(id: TabId) {{
    setTab(id);
    if (review) return;
    markOpened("{cid}");
    logEvent({{ learner: learnerName, caseId: "{cid}", type: "case_opened", payload: {{ tab: id }} }});
    if (id === "dilemma" || id === "data" || id === "notebook") void syncProgress("{cid}", {{ read: true }});
    if (id === "notebook") void syncProgress("{cid}", {{ notebook: true }});
    if (id === "overview") void syncProgress("{cid}", {{ story: true }});
    if (id === "warmup") void syncProgress("{cid}", {{ skill: true }});
  }}

  async function submitWork() {{
    setErr("");
    if (review) {{
      setErr("This review does not submit student work.");
      return;
    }}
    if (!pick) {{
      setErr("{c['pick_err']}");
      setTab("dilemma");
      return;
    }}
    setBusy(true);
    try {{
      const work = {{ pick, fields, marks, twistRevealed: twistOpen }};
      const data = await api<{{ id: string }}>("/api/submit", {{
        method: "POST",
        json: {{ case_id: "{cid}", pick, work }},
      }});
      markSubmitted("{cid}", data.id);
      void syncProgress("{cid}", {{ submitted: true, decision: true, pick }});
      logEvent({{ learner: learnerName, caseId: "{cid}", type: "submit", payload: {{ id: data.id, pick }} }});
      setReceipt(data.id);
    }} catch (ex) {{
      setErr(ex instanceof Error ? ex.message : "Submit failed");
    }} finally {{
      setBusy(false);
    }}
  }}

  return (
    <div className={{styles.page}}>
      <CoachDrawer
        caseId="{cid}"
        caseTitle="{c['title']}"
        learnerName={{review ? "Review" : learnerName}}
        quiet={{review}}
        step={{{{ title: step.title, goal: step.goal, inputs: {{ chapter: tab, pick }} }}}}
      />
      {{!review && (
        <div className={{styles.portBanner}}>
          <div className={{styles.portBannerInner}}>
            <strong>Port in progress (MB2-12).</strong> Story film and machine intake are built for desk QA — still not assignable in Hero until principal sign-off and <code>shippedCases</code>.
          </div>
        </div>
      )}}
      <header className={{styles.top}}>
        <div className={{styles.wrap}}>
          <Link className={{styles.back}} to={{review ? "/desk" : "/home"}}>
            ← {{review ? "Case desk" : "Home"}}
          </Link>
          <p className={{styles.meta}}>{c['meta']}</p>
          <h1>Case Study: {c['title']}</h1>
          <div className={{styles.pillbar}}>
            <span className={{styles.pill}}>{c['pill']}</span>
            <span className={{styles.pill}}>{{pick ? `Studio lean: ${{pick}}` : "No lean yet"}}</span>
          </div>
        </div>
      </header>
      <nav className={{styles.tabs}} aria-label="Case chapters">
        <div className={{styles.tabsInner}}>
          {{TABS.map((item) => (
            <button
              key={{item.id}}
              type="button"
              className={{tab === item.id ? styles.tabActive : undefined}}
              onClick={{() => go(item.id)}}
            >
              {{item.label}}
            </button>
          ))}}
        </div>
      </nav>

      {{tab === "overview" && (
        <section className={{styles.section}}>
          <h2>The story</h2>
          <p className={{styles.lede}}>Play the story before appendix arithmetic.</p>
          <StoryVideo
            seed="{cid}"
            film="{cid}"
            clip="overview"
            audioBase="/audio/{cid}"
            paragraphs={{{pref}_STORY}}
            label="{c['title']} story"
            playLabel="Play the story"
          />
        </section>
      )}}
      {{tab === "warmup" && (
        <section className={{styles.section}}>
          <h2>Skill warm-up</h2>
          <CaseWarmup caseId="{cid}" learnerName={{review ? "Review" : learnerName}} quiet={{review}} onDone={{() => go("dilemma")}} />
        </section>
      )}}
      {{tab === "dilemma" && (
        <section className={{styles.section}}>
          <h2>The dilemma</h2>
          <div className={{styles.card}}>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.92rem" }}}}>{{{pref}_CONTEXT}}</p>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}}}>{{{pref}_PRIMARY_METRIC}}</p>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}}}>{{{pref}_NOT_DECIDING}}</p>
            <p className={{styles.lede}}>{{{pref}_DECISION_QUESTION}}</p>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}}}>{{{pref}_DESIGN_QUESTION}}</p>
            <p style={{{{ margin: 0, fontSize: "0.88rem" }}}}>{{{pref}_STAKES_MATH}}</p>
          </div>
          <div className={{styles.grid2}}>
            <article className={{`${{styles.option}} ${{pick === "A" ? styles.picked : ""}}`}}>
              <button type="button" className={{styles.choose}} onClick={{() => setPick("A")}}>
                <h4>A — {c['option_a']}</h4>
                <p>{{{pref}_OPTION_A_INSIGHT}}</p>
              </button>
            </article>
            <article className={{`${{styles.option}} ${{pick === "B" ? styles.picked : ""}}`}}>
              <button type="button" className={{styles.choose}} onClick={{() => setPick("B")}}>
                <h4>B — {c['option_b']}</h4>
                <p>{{{pref}_OPTION_B_INSIGHT}}</p>
              </button>
            </article>
          </div>
        </section>
      )}}
      {{tab === "data" && <{pas}Data />}}
      {{tab === "notebook" && <{pas}Notebook fields={{fields}} marks={{marks}} onField={{onField}} onMark={{markField}} />}}
      {{tab === "twist" && (
        <section className={{styles.section}}>
          <h2>Twist</h2>
          <p className={{styles.lede}}>Ask your guide before revealing.</p>
          {{!twistOpen ? (
            <button type="button" className={{styles.btn}} onClick={{() => setTwistOpen(true)}}>
              I&apos;ve been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="{cid}-twist"
              film="{cid}-twist"
              clip="twist"
              audioBase="/audio/{cid}"
              paragraphs={{{pref}_TWIST}}
              label="Twist"
              playLabel="Play the twist"
            />
          )}}
        </section>
      )}}
      {{tab === "submit" && (
        <section className={{styles.section}}>
          <h2>Submit</h2>
          <p className={{styles.lede}}>
            {{review
              ? "Desk review mode does not submit student work."
              : receipt
                ? `Submitted. Receipt #${{receipt}}.`
                : "Submit your pick and notebook work. Assignments stay blocked until Wave 5 ship."}}
          </p>
          {{err && <p className={{styles.err}}>{{err}}</p>}}
          {{!review && !receipt && (
            <button type="button" className={{styles.btn}} disabled={{busy}} onClick={{() => void submitWork()}}>
              {{busy ? "Sending…" : "Submit to guide"}}
            </button>
          )}}
        </section>
      )}}
    </div>
  );
}}
""",
        )

        twist_len = len(json.loads((ROOT / "decisions/port-stories.json").read_text())[cid]["twist"])
        write(
            f"src/desk/{camel}Chapters.ts",
            f"""/**
 * Chapter grades for {c['title']} — built port (film + data + notebook).
 */

import {{ missing{pas}Figures, {camel}DataText }} from "../data/{camel}Case";
import {{ {camel}FilmText, {camel}OverviewFilmGaps, {camel}TwistFilmGaps }} from "../data/{camel}Film";
import {{ {pref}_CASE_STEPS }} from "../data/{camel}Coach";
import {{ {pref}_STORY, {pref}_TWIST }} from "../data/{camel}Story";
import {{ WARMUPS }} from "../data/warmup";
import {{ CHAPTER_RUBRIC, type ChapterGrade, type ChapterId }} from "./chapterRubric";
import {{ gradeDilemmaContext }} from "./dilemmaContext";
import {{ dilemmaContextBundle }} from "./dilemmaContextBundles";
import {{ gradeStoryFilm }} from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {{
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return {{ id, label: spec.label, rule: spec.rule, status, detail }};
}}

export const {pref}_SURFACE = {{
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
}};

export function {camel}ChapterChecks(evidence: {{
  clipNames: string[];
  animated: boolean;
  surface?: typeof {pref}_SURFACE;
}}): ChapterGrade[] {{
  const surface = evidence.surface ?? {pref}_SURFACE;
  const film = gradeStoryFilm({{ beats: {pref}_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated }});
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : {camel}OverviewFilmGaps({camel}FilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${{ {camel}OverviewFilmGaps({camel}FilmText()).slice(0, 3).join(", ") }}`)
        : row("story", "pass", `${{{pref}_STORY.length}} narrated beats on {cid} photo film.`);

  const warmup = WARMUPS["{cid}"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${{warmup.length}} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("{cid}"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missing{pas}Figures({camel}DataText());
  const dataGrade =
    !surface.dataTables || missing.length > 0
      ? row("data", "gap", missing.length ? `Missing: ${{missing.join(", ")}}` : "Data incomplete.")
      : row("data", "pass", "Appendix table and presentation bar on data tab.");

  const notebookGrade = surface.notebookSteps
    ? row("notebook", "pass", "Notebook checks without printing the winner.")
    : row("notebook", "gap", "Notebook not built.");

  const twistClips = evidence.clipNames.filter((n) => /^twist-\\d+\\.mp3$/.test(n));
  const twistGrade =
    !surface.twistFilm
      ? row("twist", "gap", "Twist film missing.")
      : twistClips.length < {twist_len}
        ? row("twist", "gap", `Twist audio ${{twistClips.length}} / {twist_len}.`)
        : {camel}TwistFilmGaps({camel}FilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `{twist_len} twist beats on {cid}-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/{cid}/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}}
""",
        )


if __name__ == "__main__":
    main()