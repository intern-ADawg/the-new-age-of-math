import {
  GERRYMANDERING_BASELINE,
  gerrymanderingBaselineEgParts,
  gerrymanderingCountyDepth,
  gerrymanderingDeviations,
  gerrymanderingDistrictPops,
  gerrymanderingIdealPop,
  gerrymanderingTreasureValleyUnder18,
  nearGerrymandering,
} from "../../cases/gerrymandering/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function GerrymanderingNotebook({ fields, marks, onField, onMark }: Props) {
  const popsA = gerrymanderingDistrictPops("A");
  const popsB = gerrymanderingDistrictPops("B");
  const devA = gerrymanderingDeviations("A");
  const devB = gerrymanderingDeviations("B");
  const depthA = gerrymanderingCountyDepth("A");
  const depthB = gerrymanderingCountyDepth("B");
  const eg = gerrymanderingBaselineEgParts();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkIdeal() {
    onMark("ideal", nearGerrymandering(n("ideal"), gerrymanderingIdealPop(), 1));
  }
  function checkPops() {
    onMark(
      "pops",
      nearGerrymandering(n("a1"), popsA[0], 2) &&
        nearGerrymandering(n("a2"), popsA[1], 2) &&
        nearGerrymandering(n("a3"), popsA[2], 2) &&
        nearGerrymandering(n("b1"), popsB[0], 2) &&
        nearGerrymandering(n("b2"), popsB[1], 2) &&
        nearGerrymandering(n("b3"), popsB[2], 2),
    );
  }
  function checkD1() {
    onMark(
      "d1",
      nearGerrymandering(n("dev_a1"), devA[0], 0.05) &&
        nearGerrymandering(n("dev_a2"), devA[1], 0.05) &&
        nearGerrymandering(n("dev_a3"), devA[2], 0.05) &&
        nearGerrymandering(n("dev_b1"), devB[0], 0.05) &&
        nearGerrymandering(n("dev_b2"), devB[1], 0.05) &&
        nearGerrymandering(n("dev_b3"), devB[2], 0.05) &&
        nearGerrymandering(n("worst_a"), GERRYMANDERING_BASELINE.A.worst_dev_pct) &&
        nearGerrymandering(n("worst_b"), GERRYMANDERING_BASELINE.B.worst_dev_pct) &&
        nearGerrymandering(n("div_a"), GERRYMANDERING_BASELINE.A.counties_divided, 0.1) &&
        nearGerrymandering(n("div_b"), GERRYMANDERING_BASELINE.B.counties_divided, 0.1),
    );
  }
  function checkDepth() {
    onMark(
      "depth",
      nearGerrymandering(n("depth_a_ada"), depthA.ada, 0.2) &&
        nearGerrymandering(n("depth_a_canyon"), depthA.canyon, 0.3) &&
        nearGerrymandering(n("depth_b_ada"), depthB.ada, 0.3) &&
        nearGerrymandering(n("depth_b_canyon"), depthB.canyon, 0.3),
    );
  }
  function checkCompact() {
    const pTv = n("perim_tv");
    const pNw = n("perim_nw");
    const wantTv = pTv > 0 ? (4 * Math.PI * 1639) / (pTv * pTv) : NaN;
    const wantNw = pNw > 0 ? (4 * Math.PI * 45732) / (pNw * pNw) : NaN;
    onMark(
      "compact",
      nearGerrymandering(n("area_tv"), 1639, 1) &&
        nearGerrymandering(n("area_nw"), 45732, 1) &&
        pTv > 0 &&
        pNw > 0 &&
        nearGerrymandering(n("pp_tv"), wantTv, 0.02) &&
        nearGerrymandering(n("pp_nw"), wantNw, 0.02),
    );
  }
  function checkEgWork() {
    onMark(
      "egwork",
      nearGerrymandering(n("t1"), eg.rows[0].twoParty, 1) &&
        nearGerrymandering(n("t2"), eg.rows[1].twoParty, 1) &&
        nearGerrymandering(n("need1"), eg.rows[0].need, 1) &&
        nearGerrymandering(n("need2"), eg.rows[1].need, 1) &&
        nearGerrymandering(n("wd1"), eg.rows[0].wastedD, 1) &&
        nearGerrymandering(n("wr1"), eg.rows[0].wastedR, 1) &&
        nearGerrymandering(n("wd2"), eg.rows[1].wastedD, 1) &&
        nearGerrymandering(n("wr2"), eg.rows[1].wastedR, 1) &&
        nearGerrymandering(n("wd"), eg.dWasted, 1) &&
        nearGerrymandering(n("wr"), eg.rWasted, 1) &&
        nearGerrymandering(n("eg_base"), eg.egPct, 0.05),
    );
  }
  function checkEg() {
    onMark(
      "eg",
      nearGerrymandering(n("eg_a"), GERRYMANDERING_BASELINE.A.projected_eg_pct, 0.1) &&
        nearGerrymandering(n("eg_b"), GERRYMANDERING_BASELINE.B.projected_eg_pct, 0.1),
    );
  }
  function checkD4() {
    const tv = gerrymanderingTreasureValleyUnder18();
    const d3a = (494967 * 23.53 + (231105 - Math.round(726072 * 0.056) - Math.round(726072 * 0.091)) * 27.98) / popsA[2];
    onMark(
      "d4",
      nearGerrymandering(n("ada_u18"), 23.53, 0.05) &&
        nearGerrymandering(n("canyon_u18"), 27.98, 0.05) &&
        nearGerrymandering(n("state_u18"), 25.16, 0.05) &&
        nearGerrymandering(n("tv_u18"), tv, 0.05) &&
        nearGerrymandering(n("d3a_u18"), d3a, 0.08) &&
        nearGerrymandering(n("d3b_u18"), tv, 0.08),
    );
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="gerrymandering" />
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="Walk D1–D4 from the published tables and maps. Checks mark ✓ or try again and do not pick a map." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="gerrymandering" text="D1 — Ideal district population" /></h3>
        <label>
          Ideal (mean) <input value={fields.ideal ?? ""} onChange={(e) => onField("ideal", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkIdeal}>
          Check ideal
        </button>
        {marks.ideal && <p>{marks.ideal}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D1 — District populations" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A District 1 <input value={fields.a1 ?? ""} onChange={(e) => onField("a1", e.target.value)} />
          </label>
          <label>
            Plan A District 2 <input value={fields.a2 ?? ""} onChange={(e) => onField("a2", e.target.value)} />
          </label>
          <label>
            Plan A District 3 <input value={fields.a3 ?? ""} onChange={(e) => onField("a3", e.target.value)} />
          </label>
          <label>
            Plan B District 1 <input value={fields.b1 ?? ""} onChange={(e) => onField("b1", e.target.value)} />
          </label>
          <label>
            Plan B District 2 <input value={fields.b2 ?? ""} onChange={(e) => onField("b2", e.target.value)} />
          </label>
          <label>
            Plan B District 3 <input value={fields.b3 ?? ""} onChange={(e) => onField("b3", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkPops}>
          Check populations
        </button>
        {marks.pops && <p>{marks.pops}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D1 — Percent deviation, worst deviation, counties divided" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A D1 <CaseTerms caseId="gerrymandering" text="deviation" /> % <input value={fields.dev_a1 ?? ""} onChange={(e) => onField("dev_a1", e.target.value)} />
          </label>
          <label>
            Plan A D2 <CaseTerms caseId="gerrymandering" text="deviation" /> % <input value={fields.dev_a2 ?? ""} onChange={(e) => onField("dev_a2", e.target.value)} />
          </label>
          <label>
            Plan A D3 <CaseTerms caseId="gerrymandering" text="deviation" /> % <input value={fields.dev_a3 ?? ""} onChange={(e) => onField("dev_a3", e.target.value)} />
          </label>
          <label>
            Plan B D1 <CaseTerms caseId="gerrymandering" text="deviation" /> % <input value={fields.dev_b1 ?? ""} onChange={(e) => onField("dev_b1", e.target.value)} />
          </label>
          <label>
            Plan B D2 <CaseTerms caseId="gerrymandering" text="deviation" /> % <input value={fields.dev_b2 ?? ""} onChange={(e) => onField("dev_b2", e.target.value)} />
          </label>
          <label>
            Plan B D3 <CaseTerms caseId="gerrymandering" text="deviation" /> % <input value={fields.dev_b3 ?? ""} onChange={(e) => onField("dev_b3", e.target.value)} />
          </label>
          <label>
            Plan A worst |<CaseTerms caseId="gerrymandering" text="deviation" />| %{" "}
            <input value={fields.worst_a ?? ""} onChange={(e) => onField("worst_a", e.target.value)} />
          </label>
          <label>
            Plan B worst |<CaseTerms caseId="gerrymandering" text="deviation" />| %{" "}
            <input value={fields.worst_b ?? ""} onChange={(e) => onField("worst_b", e.target.value)} />
          </label>
          <label>
            Plan A counties divided <input value={fields.div_a ?? ""} onChange={(e) => onField("div_a", e.target.value)} />
          </label>
          <label>
            Plan B counties divided <input value={fields.div_b ?? ""} onChange={(e) => onField("div_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D1 — Depth of the county cut (%)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A Ada <input value={fields.depth_a_ada ?? ""} onChange={(e) => onField("depth_a_ada", e.target.value)} />
          </label>
          <label>
            Plan A Canyon{" "}
            <input value={fields.depth_a_canyon ?? ""} onChange={(e) => onField("depth_a_canyon", e.target.value)} />
          </label>
          <label>
            Plan B Ada <input value={fields.depth_b_ada ?? ""} onChange={(e) => onField("depth_b_ada", e.target.value)} />
          </label>
          <label>
            Plan B Canyon{" "}
            <input value={fields.depth_b_canyon ?? ""} onChange={(e) => onField("depth_b_canyon", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkDepth}>
          Check depth
        </button>
        {marks.depth && <p>{marks.depth}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D2 — Measured perimeters (miles) and Polsby-Popper scores" /></h3>
        <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="Enter the perimeters you measured on Figures F-1 and F-2, then each score as area ÷ area of a circle with the same perimeter." /></p>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="gerrymandering" text="Treasure Valley land area (sq mi)" />{" "}
            <input value={fields.area_tv ?? ""} onChange={(e) => onField("area_tv", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="gerrymandering" text="North & West-Central land area (sq mi)" />{" "}
            <input value={fields.area_nw ?? ""} onChange={(e) => onField("area_nw", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="gerrymandering" text="Treasure Valley perimeter" />{" "}
            <input value={fields.perim_tv ?? ""} onChange={(e) => onField("perim_tv", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="gerrymandering" text="North & West-Central perimeter" />{" "}
            <input value={fields.perim_nw ?? ""} onChange={(e) => onField("perim_nw", e.target.value)} />
          </label>
          <label>
            Treasure Valley score <input value={fields.pp_tv ?? ""} onChange={(e) => onField("pp_tv", e.target.value)} />
          </label>
          <label>
            North &amp; West-Central score{" "}
            <input value={fields.pp_nw ?? ""} onChange={(e) => onField("pp_nw", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkCompact}>
          Check compactness
        </button>
        {marks.compact && <p>{marks.compact}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D3 — Efficiency-gap working for the current two-district map" /></h3>
        <div className={styles.grid2}>
          <label>
            District 1 <CaseTerms caseId="gerrymandering" text="two-party" /> total <input value={fields.t1 ?? ""} onChange={(e) => onField("t1", e.target.value)} />
          </label>
          <label>
            District 2 <CaseTerms caseId="gerrymandering" text="two-party" /> total <input value={fields.t2 ?? ""} onChange={(e) => onField("t2", e.target.value)} />
          </label>
          <label>
            District 1 votes needed <input value={fields.need1 ?? ""} onChange={(e) => onField("need1", e.target.value)} />
          </label>
          <label>
            District 2 votes needed <input value={fields.need2 ?? ""} onChange={(e) => onField("need2", e.target.value)} />
          </label>
          <label>
            District 1 wasted Democratic{" "}
            <input value={fields.wd1 ?? ""} onChange={(e) => onField("wd1", e.target.value)} />
          </label>
          <label>
            District 1 wasted Republican{" "}
            <input value={fields.wr1 ?? ""} onChange={(e) => onField("wr1", e.target.value)} />
          </label>
          <label>
            District 2 wasted Democratic{" "}
            <input value={fields.wd2 ?? ""} onChange={(e) => onField("wd2", e.target.value)} />
          </label>
          <label>
            District 2 wasted Republican{" "}
            <input value={fields.wr2 ?? ""} onChange={(e) => onField("wr2", e.target.value)} />
          </label>
          <label>
            Statewide wasted Democratic <input value={fields.wd ?? ""} onChange={(e) => onField("wd", e.target.value)} />
          </label>
          <label>
            Statewide wasted Republican <input value={fields.wr ?? ""} onChange={(e) => onField("wr", e.target.value)} />
          </label>
          <label>
            Baseline <CaseTerms caseId="gerrymandering" text="efficiency gap" /> %{" "}
            <input value={fields.eg_base ?? ""} onChange={(e) => onField("eg_base", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkEgWork}>
          Check EG working
        </button>
        {marks.egwork && <p>{marks.egwork}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D3 — Projected efficiency gap (%)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A <input value={fields.eg_a ?? ""} onChange={(e) => onField("eg_a", e.target.value)} />
          </label>
          <label>
            Plan B <input value={fields.eg_b ?? ""} onChange={(e) => onField("eg_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkEg}>
          Check EG
        </button>
        {marks.eg && <p>{marks.eg}</p>}

        <h3><CaseTerms caseId="gerrymandering" text="D4 — Percent under 18" /></h3>
        <div className={styles.grid2}>
          <label>
            Ada % under 18 <input value={fields.ada_u18 ?? ""} onChange={(e) => onField("ada_u18", e.target.value)} />
          </label>
          <label>
            Canyon % under 18{" "}
            <input value={fields.canyon_u18 ?? ""} onChange={(e) => onField("canyon_u18", e.target.value)} />
          </label>
          <label>
            Statewide % under 18{" "}
            <input value={fields.state_u18 ?? ""} onChange={(e) => onField("state_u18", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="gerrymandering" text="Treasure Valley weighted %" />{" "}
            <input value={fields.tv_u18 ?? ""} onChange={(e) => onField("tv_u18", e.target.value)} />
          </label>
          <label>
            Plan A District 3 %{" "}
            <input value={fields.d3a_u18 ?? ""} onChange={(e) => onField("d3a_u18", e.target.value)} />
          </label>
          <label>
            Plan B District 3 %{" "}
            <input value={fields.d3b_u18 ?? ""} onChange={(e) => onField("d3b_u18", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}
      </article>
    </section>
  );
}
