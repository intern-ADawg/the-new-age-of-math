import {
  containerBIntegrity,
  evaluateRobotics,
  evaluateRoboticsTwist,
  nearRobotics,
  roboticsDistances,
  roboticsRouteLengths,
  roboticsSpeedMPerHr,
  roboticsTriangleSums,
  ROBOTICS_PARAMS,
} from "../../cases/robotics-engineer/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function RoboticsEngineerNotebook({ fields, marks, onField, onMark }: Props) {
  const d = roboticsDistances();
  const speed = roboticsSpeedMPerHr();
  const lengths = roboticsRouteLengths();
  const tri = roboticsTriangleSums();
  const base = evaluateRobotics();
  const twist = evaluateRoboticsTwist();
  const integrityA = containerBIntegrity((d.ca + d.ab) / speed);
  const integrityB = containerBIntegrity(d.cb / speed);

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkD1() {
    onMark(
      "d1",
      nearRobotics(n("d1_ax"), ROBOTICS_PARAMS.site_A_x, 0.01) &&
        nearRobotics(n("d1_ay"), ROBOTICS_PARAMS.site_A_y, 0.01) &&
        nearRobotics(n("d1_bx"), ROBOTICS_PARAMS.site_B_x, 0.01) &&
        nearRobotics(n("d1_by"), ROBOTICS_PARAMS.site_B_y, 0.01) &&
        nearRobotics(n("d1_cx"), ROBOTICS_PARAMS.site_C_x, 0.01) &&
        nearRobotics(n("d1_cy"), ROBOTICS_PARAMS.site_C_y, 0.01),
    );
  }
  function checkD2() {
    onMark(
      "d2",
      nearRobotics(n("d2_ca"), d.ca, 0.05) &&
        nearRobotics(n("d2_cb"), d.cb, 0.05) &&
        nearRobotics(n("d2_ab"), d.ab, 0.05),
    );
  }
  function checkSpeed() {
    onMark("speed", nearRobotics(n("speed_mhr"), speed, 0.05));
  }
  function checkLengths() {
    onMark("len", nearRobotics(n("len_cab"), lengths.cab, 0.08) && nearRobotics(n("len_cba"), lengths.cba, 0.08));
  }
  function checkD3() {
    onMark("d3", nearRobotics(n("d3_a"), base.minutesA) && nearRobotics(n("d3_b"), base.minutesB));
  }
  function checkD4() {
    onMark("d4", nearRobotics(n("d4_a"), integrityA, 0.05) && nearRobotics(n("d4_b"), integrityB, 0.05));
  }
  function checkD6() {
    onMark(
      "d6",
      nearRobotics(n("d6_cacb"), tri.caCb, 0.08) &&
        nearRobotics(n("d6_caab"), tri.caAb, 0.08) &&
        nearRobotics(n("d6_cbab"), tri.cbAb, 0.08) &&
        nearRobotics(n("d6_ok"), 1, 0.01),
    );
  }
  function checkTwist() {
    onMark("twist", nearRobotics(n("twist_a"), twist.minutesA) && nearRobotics(n("twist_b"), twist.minutesB));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="robotics-engineer" />
      <p className={styles.lede}><CaseTerms caseId="robotics-engineer" text="Walk the published deliverables in order. Checks mark ✓ or try again and do not name a route order." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="robotics-engineer" text="D1 — Transcribe plotted coordinates (m)" /></h3>
        <div className={styles.grid2}>
          <label>
            A x <input value={fields.d1_ax ?? ""} onChange={(e) => onField("d1_ax", e.target.value)} />
          </label>
          <label>
            A y <input value={fields.d1_ay ?? ""} onChange={(e) => onField("d1_ay", e.target.value)} />
          </label>
          <label>
            B x <input value={fields.d1_bx ?? ""} onChange={(e) => onField("d1_bx", e.target.value)} />
          </label>
          <label>
            B y <input value={fields.d1_by ?? ""} onChange={(e) => onField("d1_by", e.target.value)} />
          </label>
          <label>
            C x <input value={fields.d1_cx ?? ""} onChange={(e) => onField("d1_cx", e.target.value)} />
          </label>
          <label>
            C y <input value={fields.d1_cy ?? ""} onChange={(e) => onField("d1_cy", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="D2 — Pairwise distances (m)" /></h3>
        <div className={styles.grid2}>
          <label>
            C to A <input value={fields.d2_ca ?? ""} onChange={(e) => onField("d2_ca", e.target.value)} />
          </label>
          <label>
            C to B <input value={fields.d2_cb ?? ""} onChange={(e) => onField("d2_cb", e.target.value)} />
          </label>
          <label>
            A to B <input value={fields.d2_ab ?? ""} onChange={(e) => onField("d2_ab", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD2}>
          Check D2
        </button>
        {marks.d2 && <p>{marks.d2}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="Speed conversion — rough-terrain speed (m/hr)" /></h3>
        <label>
          Meters per hour <input value={fields.speed_mhr ?? ""} onChange={(e) => onField("speed_mhr", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkSpeed}>
          Check speed
        </button>
        {marks.speed && <p>{marks.speed}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="Route lengths (m)" /></h3>
        <div className={styles.grid2}>
          <label>
            C→A→B <input value={fields.len_cab ?? ""} onChange={(e) => onField("len_cab", e.target.value)} />
          </label>
          <label>
            C→B→A <input value={fields.len_cba ?? ""} onChange={(e) => onField("len_cba", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkLengths}>
          Check lengths
        </button>
        {marks.len && <p>{marks.len}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="D3 — Route times (minutes)" /></h3>
        <div className={styles.grid2}>
          <label>
            C→A→B <input value={fields.d3_a ?? ""} onChange={(e) => onField("d3_a", e.target.value)} />
          </label>
          <label>
            C→B→A <input value={fields.d3_b ?? ""} onChange={(e) => onField("d3_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD3}>
          Check D3
        </button>
        {marks.d3 && <p>{marks.d3}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="D4 — Container B integrity remaining on arrival (%)" /></h3>
        <div className={styles.grid2}>
          <label>
            Via A first <input value={fields.d4_a ?? ""} onChange={(e) => onField("d4_a", e.target.value)} />
          </label>
          <label>
            Via B first <input value={fields.d4_b ?? ""} onChange={(e) => onField("d4_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="D6 — Triangle inequality sums (m); enter 1 if the three sides form a triangle" /></h3>
        <div className={styles.grid2}>
          <label>
            CA + CB <input value={fields.d6_cacb ?? ""} onChange={(e) => onField("d6_cacb", e.target.value)} />
          </label>
          <label>
            CA + AB <input value={fields.d6_caab ?? ""} onChange={(e) => onField("d6_caab", e.target.value)} />
          </label>
          <label>
            CB + AB <input value={fields.d6_cbab ?? ""} onChange={(e) => onField("d6_cbab", e.target.value)} />
          </label>
          <label>
            Valid triangle (1 or 0) <input value={fields.d6_ok ?? ""} onChange={(e) => onField("d6_ok", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD6}>
          Check D6
        </button>
        {marks.d6 && <p>{marks.d6}</p>}

        <h3><CaseTerms caseId="robotics-engineer" text="Twist — C→B detour (minutes)" /></h3>
        <div className={styles.grid2}>
          <label>
            C→A→B <input value={fields.twist_a ?? ""} onChange={(e) => onField("twist_a", e.target.value)} />
          </label>
          <label>
            C→B→A <input value={fields.twist_b ?? ""} onChange={(e) => onField("twist_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwist}>
          Check twist
        </button>
        {marks.twist && <p>{marks.twist}</p>}
      </article>
    </section>
  );
}
