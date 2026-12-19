import {
  AIRPLANE_PARAMS,
  airplaneWorkbench,
  evaluateAirplaneTwist,
  nearAirplane,
} from "../../cases/airplane-manufacturer/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function AirplaneManufacturerNotebook({ fields, marks, onField, onMark }: Props) {
  const w = airplaneWorkbench();
  const tw = evaluateAirplaneTwist();
  const d8Gap = (100 * Math.abs(w.disk.minPerM2 - w.oring.minPerM2)) / Math.min(w.disk.minPerM2, w.oring.minPerM2);

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkD1() {
    onMark(
      "d1",
      nearAirplane(n("d1_od"), AIRPLANE_PARAMS.oring_outer_d_in, 0.01) &&
        nearAirplane(n("d1_id"), AIRPLANE_PARAMS.oring_inner_d_in, 0.01) &&
        nearAirplane(n("d1_side"), AIRPLANE_PARAMS.disk_square_side_in, 0.01) &&
        nearAirplane(n("d1_h"), AIRPLANE_PARAMS.disk_overall_h_in, 0.01) &&
        nearAirplane(n("d1_hole"), AIRPLANE_PARAMS.disk_hole_d_in, 0.01),
    );
  }
  function checkD2() {
    onMark("d2", nearAirplane(n("d2_disk"), w.disk.cutPath, 0.05) && nearAirplane(n("d2_ring"), w.oring.cutPath, 0.05));
  }
  function checkD3() {
    onMark("d3", nearAirplane(n("d3_disk"), w.disk.cutTime, 0.05) && nearAirplane(n("d3_ring"), w.oring.cutTime, 0.05));
  }
  function checkD4() {
    onMark(
      "d4",
      nearAirplane(n("d4_disk"), w.disk.netArea, 0.02) &&
        nearAirplane(n("d4_ring"), w.oring.netArea, 0.02) &&
        nearAirplane(n("d4_disk_pct"), w.disk.sheetPct, 0.05) &&
        nearAirplane(n("d4_ring_pct"), w.oring.sheetPct, 0.05),
    );
  }
  function checkNest() {
    onMark(
      "nest",
      nearAirplane(n("nest_disk"), w.disk.perSheet, 0.1) && nearAirplane(n("nest_ring"), w.oring.perSheet, 0.1),
    );
  }
  function checkD5() {
    onMark(
      "d5",
      nearAirplane(n("d5_disk"), w.disk.partsPerWeek, 1) && nearAirplane(n("d5_ring"), w.oring.partsPerWeek, 1),
    );
  }
  function checkD6() {
    onMark(
      "d6",
      nearAirplane(n("d6_disk_cost"), w.disk.totalCost, 1) &&
        nearAirplane(n("d6_ring_cost"), w.oring.totalCost, 1) &&
        nearAirplane(n("d6_disk_profit"), w.disk.profit, 1) &&
        nearAirplane(n("d6_ring_profit"), w.oring.profit, 1) &&
        nearAirplane(n("d6_disk_margin"), w.disk.marginPct, 0.2) &&
        nearAirplane(n("d6_ring_margin"), w.oring.marginPct, 0.2) &&
        nearAirplane(n("d6_disk_be"), w.disk.breakevenWeeks, 0.02) &&
        nearAirplane(n("d6_ring_be"), w.oring.breakevenWeeks, 0.02),
    );
  }
  function checkD8() {
    onMark(
      "d8",
      nearAirplane(n("d8_a"), w.disk.minPerM2, 0.03) &&
        nearAirplane(n("d8_b"), w.oring.minPerM2, 0.03) &&
        nearAirplane(n("d8_pct"), d8Gap, 0.4),
    );
  }
  function checkTwistUnits() {
    onMark("twist_units", nearAirplane(n("twist_units_a"), tw.A, 5) && nearAirplane(n("twist_units_b"), tw.B, 5));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="airplane-manufacturer" />
      <p className={styles.lede}><CaseTerms caseId="airplane-manufacturer" text="Walk D1–D8 from the published deliverables. Checks mark ✓ or try again and do not name a part." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="airplane-manufacturer" text="D1 — Dimensioned net measurements (in)" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> outer diameter{" "}
            <input value={fields.d1_od ?? ""} onChange={(e) => onField("d1_od", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> inner diameter{" "}
            <input value={fields.d1_id ?? ""} onChange={(e) => onField("d1_id", e.target.value)} />
          </label>
          <label>
            Disk square side <input value={fields.d1_side ?? ""} onChange={(e) => onField("d1_side", e.target.value)} />
          </label>
          <label>
            Disk overall height <input value={fields.d1_h ?? ""} onChange={(e) => onField("d1_h", e.target.value)} />
          </label>
          <label>
            Disk hole diameter <input value={fields.d1_hole ?? ""} onChange={(e) => onField("d1_hole", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="D2 — Cut-path length (m)" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk <input value={fields.d2_disk ?? ""} onChange={(e) => onField("d2_disk", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> <input value={fields.d2_ring ?? ""} onChange={(e) => onField("d2_ring", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD2}>
          Check D2
        </button>
        {marks.d2 && <p>{marks.d2}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="D3 — Cut time for one part (min)" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk <input value={fields.d3_disk ?? ""} onChange={(e) => onField("d3_disk", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> <input value={fields.d3_ring ?? ""} onChange={(e) => onField("d3_ring", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD3}>
          Check D3
        </button>
        {marks.d3 && <p>{marks.d3}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="D4 — Net area (m²) and percent of one sheet" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk area <input value={fields.d4_disk ?? ""} onChange={(e) => onField("d4_disk", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> area <input value={fields.d4_ring ?? ""} onChange={(e) => onField("d4_ring", e.target.value)} />
          </label>
          <label>
            Disk % of sheet{" "}
            <input value={fields.d4_disk_pct ?? ""} onChange={(e) => onField("d4_disk_pct", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> % of sheet{" "}
            <input value={fields.d4_ring_pct ?? ""} onChange={(e) => onField("d4_ring_pct", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="Parts per sheet" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk <input value={fields.nest_disk ?? ""} onChange={(e) => onField("nest_disk", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> <input value={fields.nest_ring ?? ""} onChange={(e) => onField("nest_ring", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkNest}>
          Check parts per sheet
        </button>
        {marks.nest && <p>{marks.nest}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="D5 — Maximum weekly production (units)" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk <input value={fields.d5_disk ?? ""} onChange={(e) => onField("d5_disk", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> <input value={fields.d5_ring ?? ""} onChange={(e) => onField("d5_ring", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD5}>
          Check D5
        </button>
        {marks.d5 && <p>{marks.d5}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="D6 — Cost, profit, margin, and weeks to break even" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk cost ($) <input value={fields.d6_disk_cost ?? ""} onChange={(e) => onField("d6_disk_cost", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> cost ($){" "}
            <input value={fields.d6_ring_cost ?? ""} onChange={(e) => onField("d6_ring_cost", e.target.value)} />
          </label>
          <label>
            Disk profit ($){" "}
            <input value={fields.d6_disk_profit ?? ""} onChange={(e) => onField("d6_disk_profit", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> profit ($){" "}
            <input value={fields.d6_ring_profit ?? ""} onChange={(e) => onField("d6_ring_profit", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="Disk margin" /> (%){" "}
            <input value={fields.d6_disk_margin ?? ""} onChange={(e) => onField("d6_disk_margin", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> <CaseTerms caseId="airplane-manufacturer" text="margin" /> (%){" "}
            <input value={fields.d6_ring_margin ?? ""} onChange={(e) => onField("d6_ring_margin", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="Disk break-even" /> (weeks){" "}
            <input value={fields.d6_disk_be ?? ""} onChange={(e) => onField("d6_disk_be", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> <CaseTerms caseId="airplane-manufacturer" text="break-even" /> (weeks){" "}
            <input value={fields.d6_ring_be ?? ""} onChange={(e) => onField("d6_ring_be", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD6}>
          Check D6
        </button>
        {marks.d6 && <p>{marks.d6}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="D8 — Cutting efficiency (minutes of laser time per m² of finished part)" /></h3>
        <p className={styles.lede}><CaseTerms caseId="airplane-manufacturer" text="Published D8 divides D3 cut time by D4 net area. Enter both components, then the percent difference between them." /></p>
        <div className={styles.grid2}>
          <label>
            Disk (min/m²) <input value={fields.d8_a ?? ""} onChange={(e) => onField("d8_a", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> (min/m²) <input value={fields.d8_b ?? ""} onChange={(e) => onField("d8_b", e.target.value)} />
          </label>
          <label>
            Percent difference{" "}
            <input value={fields.d8_pct ?? ""} onChange={(e) => onField("d8_pct", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD8}>
          Check D8
        </button>
        {marks.d8 && <p>{marks.d8}</p>}

        <h3><CaseTerms caseId="airplane-manufacturer" text="Twist — 10-day units" /></h3>
        <div className={styles.grid2}>
          <label>
            Disk units <input value={fields.twist_units_a ?? ""} onChange={(e) => onField("twist_units_a", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> units{" "}
            <input value={fields.twist_units_b ?? ""} onChange={(e) => onField("twist_units_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwistUnits}>
          Check twist units
        </button>
        {marks.twist_units && <p>{marks.twist_units}</p>}
      </article>
    </section>
  );
}
