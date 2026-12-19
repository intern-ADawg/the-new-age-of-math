import { AIRPLANE_PARAMS } from "../../cases/airplane-manufacturer/model";
import {
  AIRPLANE_MANUFACTURER_IMAGES,
  AIRPLANE_MANUFACTURER_SOURCES,
} from "../../data/airplaneManufacturerCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

function OringNet() {
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 280 180" role="img" aria-label="Inlet O-ring 2-D net with labeled diameters">
        <rect width="280" height="180" fill="#f8fafc" />
        <circle cx="110" cy="90" r="70" fill="none" stroke="#4338ca" strokeWidth="2" />
        <circle cx="110" cy="90" r="52" fill="#f8fafc" stroke="#4338ca" strokeWidth="2" />
        <line x1="40" y1="90" x2="180" y2="90" stroke="#94a3b8" strokeDasharray="4 3" />
        <text x="188" y="70" fontSize="11" fill="#1e1b4b">
          Outer diameter {AIRPLANE_PARAMS.oring_outer_d_in} in
        </text>
        <text x="188" y="90" fontSize="11" fill="#1e1b4b">
          Inner diameter {AIRPLANE_PARAMS.oring_inner_d_in} in
        </text>
        <text x="188" y="112" fontSize="11" fill="#334155">
          Flat annulus, then bent
        </text>
      </svg>
      <figcaption><CaseTerms caseId="airplane-manufacturer" text={"Appendix B — inlet O-ring 2-D net (before bending). Dimensions are inputs, not cut-path length."} /></figcaption>
    </figure>
  );
}

function DiskNet() {
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 280 200" role="img" aria-label="Turbine disk net with labeled square, teeth, and hole">
        <rect width="280" height="200" fill="#f8fafc" />
        <rect x="70" y="50" width="90" height="90" fill="none" stroke="#4338ca" strokeWidth="2" />
        <polygon points="70,50 85,28 100,50" fill="none" stroke="#4338ca" />
        <polygon points="100,50 115,28 130,50" fill="none" stroke="#4338ca" />
        <polygon points="130,50 145,28 160,50" fill="none" stroke="#4338ca" />
        <polygon points="160,50 182,65 160,80" fill="none" stroke="#4338ca" />
        <polygon points="160,80 182,95 160,110" fill="none" stroke="#4338ca" />
        <polygon points="160,110 182,125 160,140" fill="none" stroke="#4338ca" />
        <polygon points="70,140 85,162 100,140" fill="none" stroke="#4338ca" />
        <polygon points="100,140 115,162 130,140" fill="none" stroke="#4338ca" />
        <polygon points="130,140 145,162 160,140" fill="none" stroke="#4338ca" />
        <polygon points="70,50 48,65 70,80" fill="none" stroke="#4338ca" />
        <polygon points="70,80 48,95 70,110" fill="none" stroke="#4338ca" />
        <polygon points="70,110 48,125 70,140" fill="none" stroke="#4338ca" />
        <circle cx="115" cy="95" r="14" fill="#f8fafc" stroke="#4338ca" />
        <text x="175" y="40" fontSize="11" fill="#1e1b4b">
          Square core {AIRPLANE_PARAMS.disk_square_side_in} in
        </text>
        <text x="175" y="58" fontSize="11" fill="#1e1b4b">
          Overall height {AIRPLANE_PARAMS.disk_overall_h_in} in
        </text>
        <text x="175" y="76" fontSize="11" fill="#1e1b4b">
          {AIRPLANE_PARAMS.disk_teeth_per_side * 4} teeth ({AIRPLANE_PARAMS.disk_teeth_per_side} per side)
        </text>
        <text x="175" y="94" fontSize="11" fill="#1e1b4b">
          Center hole {AIRPLANE_PARAMS.disk_hole_d_in} in (MA2)
        </text>
        <text x="175" y="114" fontSize="11" fill="#334155">
          Stays flat (2-D)
        </text>
      </svg>
      <figcaption><CaseTerms caseId="airplane-manufacturer" text={"Appendix C — turbine disk net. The source diagram is not to scale; labeled dimensions are the inputs."} /></figcaption>
    </figure>
  );
}

export function AirplaneManufacturerData() {
  const p = AIRPLANE_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="airplane-manufacturer" text="Appendix A machine specs, Appendix B O-ring dimensions, Appendix C disk dimensions, and sheet economics. No D8 winner is printed." /></p>
      <h3><CaseTerms caseId="airplane-manufacturer" text="Appendix A — CNC machine specifications" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Spec"} /></th>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Model"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"StyleCNC Multi-Purpose Sheet and Pipe Fiber Laser Cutter"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Cost"} /></td>
              <td>${p.machine_cost.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Laser power"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"8,000 W"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Laser type"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Raycus/IPG fiber laser"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Maximum cutting size"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"10 m × 10 m"} /></td>
            </tr>
            <tr>
              <td>
                <CaseTerms caseId="airplane-manufacturer" text="Cut speed (maximum)" />
              </td>
              <td>{p.cut_speed_m_per_min} m/minute</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Load time"} /></td>
              <td>{p.load_time_min} minutes</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Sheet size"} /></td>
              <td>
                {p.sheet_w_m} m × {p.sheet_h_m} m, <CaseTerms caseId="airplane-manufacturer" text="2024-T3 aluminum alloy" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        <CaseTerms
          caseId="airplane-manufacturer"
          text={`The machine runs at most ${p.hours_per_day} hours per day, ${p.days_per_week} days a week, with at least ${p.employees_running_machine} employees at $${p.wage_per_hr_per_employee.toFixed(2)} per hour. Aluminum costs $${p.aluminum_cost_per_m2.toFixed(2)} per square meter. Scrap resells at $${p.scrap_resale_per_m2.toFixed(2)} per square meter.`}
        />
      </p>
      <h3><CaseTerms caseId="airplane-manufacturer" text="Appendix B — Engine inlet O-ring" /></h3>
      <p className={styles.lede}>
        Cut from a <CaseTerms caseId="airplane-manufacturer" text="2-D" /> sheet, then bent into its final{" "}
        <CaseTerms caseId="airplane-manufacturer" text="3-D" /> ring. Bending costs ${p.oring_bend_cost.toLocaleString("en-US")}{" "}
        per <CaseTerms caseId="airplane-manufacturer" text="O-ring" />. Each{" "}
        <CaseTerms caseId="airplane-manufacturer" text="O-ring" /> sells for ${p.oring_sell_price.toLocaleString("en-US")}.
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Dimension"} /></th>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Outer diameter"} /></td>
              <td>{p.oring_outer_d_in} in</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Inner diameter"} /></td>
              <td>{p.oring_inner_d_in} in</td>
            </tr>
          </tbody>
        </table>
      </div>
      <OringNet />
      <h3><CaseTerms caseId="airplane-manufacturer" text="Appendix C — Turbine disk" /></h3>
      <p className={styles.lede}>
        A square with 12 teeth and a circular hole. The disk stays flat. Each disk sells for $
        {p.disk_sell_price.toLocaleString("en-US")}.
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Dimension"} /></th>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Square core, side length"} /></td>
              <td>{p.disk_square_side_in} in</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Overall height across top and bottom teeth"} /></td>
              <td>{p.disk_overall_h_in} in</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Number of teeth"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"12 (3 per side)"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Center hole diameter"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"See Modeling Assumption MA2"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <DiskNet />
      <h3><CaseTerms caseId="airplane-manufacturer" text="Modeling assumptions" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Assumption"} /></th>
              <th><CaseTerms caseId="airplane-manufacturer" text={"Value used"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"MA1"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Turbine disk tooth shape"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Each tooth is an isosceles triangle with base = 28 in ÷ 3 ≈ 9.33 in and height = 4 in, from (36 − 28) ÷ 2."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"MA2"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Turbine disk center hole diameter"} /></td>
              <td>{p.disk_hole_d_in} in (proprietary estimate)</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"MA3"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Sheet nesting"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Non-rotated rectangular grid of each part's square bounding box on the 7 m × 5 m sheet."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="airplane-manufacturer" text={"MA4"} /></td>
              <td><CaseTerms caseId="airplane-manufacturer" text={"Wage as machine-operating cost"} /></td>
              <td>${p.wage_per_hr_per_employee.toFixed(2)}/hour is treated as <CaseTerms caseId="airplane-manufacturer" text="fully loaded" />.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.photoGrid}>
        {AIRPLANE_MANUFACTURER_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="airplane-manufacturer" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="airplane-manufacturer" text="Appendix D — Sources" /></h3>
      <ul>
        {AIRPLANE_MANUFACTURER_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="airplane-manufacturer" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="airplane-manufacturer" text={source.note} />
          </li>
        ))}
        <li>
          [S1 published]{" "}
          <CaseSourceLink caseId="airplane-manufacturer" text="Jeesun CNC — 8kW Fiber Laser Cutting Machine" href="https://www.jeesuncnc.com/8kw-fiber-laser-cutting-machine/" />{" "}
          — listed $45,000–$80,000 for this machine class. Context, not Stout&apos;s invoice.
        </li>
        <li>
          [S2]{" "}
          <a
            href="https://www.stylecnclaser.com/fiber-laser-cutters/all-in-one-sheet-metal-tube-fiber-laser-cutter.html"
            target="_blank"
            rel="noreferrer"
          >
            StyleCNC — All-In-One Fiber Laser Cutter
          </a>{" "}
          — 8,000 W configuration exists in this machine class.
        </li>
        <li>
          [S3]{" "}
          <CaseSourceLink caseId="airplane-manufacturer" text="ZipRecruiter — CNC Machine Operator Salary" href="https://www.ziprecruiter.com/Salaries/Cnc-Machine-Operator-Salary" />{" "}
          — national average context for the $45.00 wage.
        </li>
        <li>
          [S6]{" "}
          <a
            href="https://amesweb.info/stress-concentration-factor-calculator/central-circular-hole-in-plate.aspx"
            target="_blank"
            rel="noreferrer"
          >
            Stress concentration, central circular hole in a plate
          </a>{" "}
          — public analogue used for MA2.
        </li>
      </ul>
          <CaseTermGlossary caseId="airplane-manufacturer" />
    </section>
  );
}
