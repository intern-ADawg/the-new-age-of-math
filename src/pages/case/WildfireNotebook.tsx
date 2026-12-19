import {
  evaluateWildfire,
  evaluateWildfireD1D2,
  evaluateWildfireTwist,
  nearWildfire,
  wildfireMarginPct,
  wildfireMph,
  WILDFIRE_PARAMS,
} from "../../cases/wildfire/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function WildfireNotebook({ fields, marks, onField, onMark }: Props) {
  const d12 = evaluateWildfireD1D2();
  const base = evaluateWildfire();
  const twist = evaluateWildfireTwist();
  const radius = WILDFIRE_PARAMS.ros_head_ch_per_hr * WILDFIRE_PARAMS.elapsed_hours;

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkElapsed() {
    onMark("elapsed", nearWildfire(n("elapsed"), WILDFIRE_PARAMS.elapsed_hours, 0.02));
  }
  function checkMph() {
    onMark(
      "mph",
      nearWildfire(n("mph_head"), wildfireMph(WILDFIRE_PARAMS.ros_head_ch_per_hr), 0.005) &&
        nearWildfire(n("mph_flank"), wildfireMph(WILDFIRE_PARAMS.ros_flank_ch_per_hr), 0.005),
    );
  }
  function checkD1() {
    onMark("d1", nearWildfire(n("radius"), radius, 1) && nearWildfire(n("acres"), d12.acres, 5));
  }
  function checkDensity() {
    const density = WILDFIRE_PARAMS.agua_dulce_units / WILDFIRE_PARAMS.agua_dulce_sqmi / 640;
    onMark("density", nearWildfire(n("density"), density, 0.002));
  }
  function checkD2() {
    onMark("d2", nearWildfire(n("units"), d12.units, 2) && nearWildfire(n("people"), d12.people, 5));
  }
  function checkLead() {
    onMark("lead", nearWildfire(n("lead_a"), base.A) && nearWildfire(n("lead_b"), base.B));
  }
  function checkMargin() {
    onMark("margin", nearWildfire(n("margin"), wildfireMarginPct(), 0.05));
  }
  function checkTwistLead() {
    onMark("twist_lead", nearWildfire(n("twist_lead_a"), twist.A) && nearWildfire(n("twist_lead_b"), twist.B));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="wildfire" />
      <p className={styles.lede}><CaseTerms caseId="wildfire" text="Walk D1–D5 intermediates. Checks mark ✓ or try again and do not name a deployment." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="wildfire" text="Elapsed hours from 05:00 to 23:59" /></h3>
        <label>
          Hours <input value={fields.elapsed ?? ""} onChange={(e) => onField("elapsed", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkElapsed}>
          Check elapsed
        </button>
        {marks.elapsed && <p>{marks.elapsed}</p>}

        <h3><CaseTerms caseId="wildfire" text="Chains-to-mph conversion" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="wildfire" text="Head" /> (mph) <input value={fields.mph_head ?? ""} onChange={(e) => onField("mph_head", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="wildfire" text="Flank" /> (mph) <input value={fields.mph_flank ?? ""} onChange={(e) => onField("mph_flank", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkMph}>
          Check conversion
        </button>
        {marks.mph && <p>{marks.mph}</p>}

        <h3><CaseTerms caseId="wildfire" text="D1 — Radius (chains) and acres in the 45° sector" /></h3>
        <div className={styles.grid2}>
          <label>
            Radius <input value={fields.radius ?? ""} onChange={(e) => onField("radius", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="wildfire" text="Acres" /> <input value={fields.acres ?? ""} onChange={(e) => onField("acres", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="wildfire" text="Agua Dulce density (housing units per acre)" /></h3>
        <label>
          <CaseTerms caseId="wildfire" text="Units per acre" /> <input value={fields.density ?? ""} onChange={(e) => onField("density", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkDensity}>
          Check density
        </button>
        {marks.density && <p>{marks.density}</p>}

        <h3><CaseTerms caseId="wildfire" text="D2 — Housing units and people displaced" /></h3>
        <div className={styles.grid2}>
          <label>
            New units at risk <input value={fields.units ?? ""} onChange={(e) => onField("units", e.target.value)} />
          </label>
          <label>
            People <input value={fields.people ?? ""} onChange={(e) => onField("people", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD2}>
          Check D2
        </button>
        {marks.d2 && <p>{marks.d2}</p>}

        <h3><CaseTerms caseId="wildfire" text="D3 / D4 — Lead time (hours)" /></h3>
        <div className={styles.grid2}>
          <label>
            San Fernando <input value={fields.lead_a ?? ""} onChange={(e) => onField("lead_a", e.target.value)} />
          </label>
          <label>
            Santa Clarita <input value={fields.lead_b ?? ""} onChange={(e) => onField("lead_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkLead}>
          Check lead times
        </button>
        {marks.lead && <p>{marks.lead}</p>}

        <h3><CaseTerms caseId="wildfire" text="Lead-time margin (%)" /></h3>
        <label>
          Margin percent <input value={fields.margin ?? ""} onChange={(e) => onField("margin", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkMargin}>
          Check margin
        </button>
        {marks.margin && <p>{marks.margin}</p>}

        <h3><CaseTerms caseId="wildfire" text="Twist — wind acceleration" /></h3>
        <div className={styles.grid2}>
          <label>
            San Fernando{" "}
            <input value={fields.twist_lead_a ?? ""} onChange={(e) => onField("twist_lead_a", e.target.value)} />
          </label>
          <label>
            Santa Clarita{" "}
            <input value={fields.twist_lead_b ?? ""} onChange={(e) => onField("twist_lead_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwistLead}>
          Check twist lead
        </button>
        {marks.twist_lead && <p>{marks.twist_lead}</p>}
      </article>
    </section>
  );
}
