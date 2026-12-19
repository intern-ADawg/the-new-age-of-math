import { ROBOTICS_PARAMS } from "../../cases/robotics-engineer/model";
import {
  ROBOTICS_ENGINEER_IMAGES,
  ROBOTICS_ENGINEER_SOURCES,
} from "../../data/roboticsEngineerCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

function CoordinatePlot() {
  const sites = [
    { id: "A", x: ROBOTICS_PARAMS.site_A_x, y: ROBOTICS_PARAMS.site_A_y },
    { id: "B", x: ROBOTICS_PARAMS.site_B_x, y: ROBOTICS_PARAMS.site_B_y },
    { id: "C", x: ROBOTICS_PARAMS.site_C_x, y: ROBOTICS_PARAMS.site_C_y },
  ];
  const left = 36;
  const bottom = 196;
  const scale = 4.4;
  const px = (x: number) => left + x * scale;
  const py = (y: number) => bottom - y * scale;
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 220 220" role="img" aria-label="Coordinate plane for Recovery Sites A, B, and C">
        <rect x="0" y="0" width="220" height="220" fill="#f8fafc" />
        {Array.from({ length: 9 }, (_, i) => i * 5).map((n) => (
          <g key={n}>
            <line x1={px(n)} y1={py(0)} x2={px(n)} y2={py(40)} stroke="#e2e8f0" />
            <line x1={px(0)} y1={py(n)} x2={px(40)} y2={py(n)} stroke="#e2e8f0" />
            <text x={px(n)} y={bottom + 14} textAnchor="middle" fontSize="8" fill="#475569">
              {n}
            </text>
            <text x={left - 8} y={py(n) + 3} textAnchor="end" fontSize="8" fill="#475569">
              {n}
            </text>
          </g>
        ))}
        <line x1={px(0)} y1={py(0)} x2={px(40)} y2={py(0)} stroke="#334155" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(40)} stroke="#334155" />
        {sites.map((s) => (
          <g key={s.id}>
            <circle cx={px(s.x)} cy={py(s.y)} r="4.5" fill="#4338ca" />
            <text x={px(s.x) + 7} y={py(s.y) - 6} fontSize="11" fill="#1e1b4b">
              {s.id} ({s.x}, {s.y})
            </text>
          </g>
        ))}
        <text x="110" y="216" textAnchor="middle" fontSize="9" fill="#475569">
          x (m)
        </text>
      </svg>
      <figcaption><CaseTerms caseId="robotics-engineer" text={"Appendix A drone-survey coordinates on a 1 grid unit = 1 meter plane. Distances are not drawn — D2 asks you to compute them."} /></figcaption>
    </figure>
  );
}

export function RoboticsEngineerData() {
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="robotics-engineer" text="Appendix A site coordinates, Appendix B container readings, and Appendix C modeling rules. This tab does not name a route order." /></p>
      <h3><CaseTerms caseId="robotics-engineer" text="Appendix A — Crash-site map" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="robotics-engineer"
          text="Positions read from the drone-reconnaissance map (1 grid unit = 1 meter), measured from an arbitrary origin at the corner of the debris field. Lengths use distance between the coordinates."
        />
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="robotics-engineer" text={"Site"} /></th>
              <th><CaseTerms caseId="robotics-engineer" text={"Coordinates (m)"} /></th>
              <th><CaseTerms caseId="robotics-engineer" text={"x (m)"} /></th>
              <th><CaseTerms caseId="robotics-engineer" text={"y (m)"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="robotics-engineer" text={"Recovery Site A"} /></td>
              <td>
                ({ROBOTICS_PARAMS.site_A_x}, {ROBOTICS_PARAMS.site_A_y})
              </td>
              <td>{ROBOTICS_PARAMS.site_A_x}</td>
              <td>{ROBOTICS_PARAMS.site_A_y}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="robotics-engineer" text={"Recovery Site B"} /></td>
              <td>
                ({ROBOTICS_PARAMS.site_B_x}, {ROBOTICS_PARAMS.site_B_y})
              </td>
              <td>{ROBOTICS_PARAMS.site_B_x}</td>
              <td>{ROBOTICS_PARAMS.site_B_y}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="robotics-engineer" text={"Recovery Site C"} /></td>
              <td>
                ({ROBOTICS_PARAMS.site_C_x}, {ROBOTICS_PARAMS.site_C_y}) — already recovered
              </td>
              <td>{ROBOTICS_PARAMS.site_C_x}</td>
              <td>{ROBOTICS_PARAMS.site_C_y}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <CoordinatePlot />
      <p className={styles.lede}><CaseTerms caseId="robotics-engineer" text="The entire mapped area is scattered debris and counts as rough terrain. Debris under 4 feet tall is climbable, at 0.2 feet of height per minute; debris 4 feet or taller, and the derailed train cars (6+ feet), are not passable and must be routed around." /></p>
      <h3><CaseTerms caseId="robotics-engineer" text="Appendix B — DOD container data" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th><CaseTerms caseId="robotics-engineer" text={"Container A"} /></th>
              <th><CaseTerms caseId="robotics-engineer" text={"Container B"} /></th>
              <th><CaseTerms caseId="robotics-engineer" text={"Container C"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="robotics-engineer" text={"Contents"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"Classified"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"Classified"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"Classified"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="robotics-engineer" text={"Size"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"5-gallon barrel"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"5-gallon barrel"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"5-gallon barrel"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="robotics-engineer" text={"Structural integrity"} /></td>
              <td><CaseTerms caseId="robotics-engineer" text={"No data (feed lost)"} /></td>
              <td>
                {ROBOTICS_PARAMS.container_B_integrity_pct}%, falling{" "}
                {ROBOTICS_PARAMS.container_B_decay_pct_per_hr}% per hour
              </td>
              <td><CaseTerms caseId="robotics-engineer" text={"32%, falling 0.3% per hour — already recovered"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        <CaseTerms
          caseId="robotics-engineer"
          text={`Structural integrity is how sealed the casing remains; 0% means the casing has failed. Rough-terrain speed is ${ROBOTICS_PARAMS.rough_terrain_speed_mph} mph. Clear-terrain speed is 0.64 mph.`}
        />
      </p>
      <h3><CaseTerms caseId="robotics-engineer" text="Appendix C — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="robotics-engineer" text={"Assumption 1 — Uniform rough terrain. Every leg uses Ultron's stated 0.06 mph rate. Appendix A's map is for plotting coordinates and distances, not for hand-routing around individual debris shapes."} /></li>
        <li><CaseTerms caseId="robotics-engineer" text={"Assumption 2 — Straight-line travel. Each leg (C-to-A, C-to-B, A-to-B) is a straight line at the rough-terrain rate. Ultron does not pause to climb under this assumption."} /></li>
        <li><CaseTerms caseId="robotics-engineer" text={"Assumption 3 — Container A's integrity is not computable. D4 asks only for Container B's integrity on arrival."} /></li>
      </ul>
      <h3><CaseTerms caseId="robotics-engineer" text="Appendix E — Vocabulary" /></h3>
      <p className={styles.lede}><CaseTerms caseId="robotics-engineer" text="Coordinate Plane · Coordinate Pair · Right Triangle · Hypotenuse · Pythagorean Theorem · Triangle Inequality Theorem · Unit · Percent" /></p>
      <div className={styles.photoGrid}>
        <figure className={styles.figure}>
          <img
            src="/images/robotics-engineer/momaro-published.jpg"
            alt="Momaro, a humanoid mobile-manipulation robot, at the DARPA Robotics Challenge Testbed"
          />
          <figcaption><CaseTerms caseId="robotics-engineer" text={"Momaro, a humanoid disaster-response robot, at the DARPA Robotics Challenge Testbed (2015). Photo: Sven Behnke, Wikimedia Commons, CC BY-SA 4.0. Context — not a route order."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img
            src="/images/robotics-engineer/chimp-published.png"
            alt="CHIMP robot performing a manipulation task at the 2013 DARPA Robotics Challenge Trials"
          />
          <figcaption><CaseTerms caseId="robotics-engineer" text={"Tartan Rescue's CHIMP robot cuts a shape out of wallboard at the 2013 DARPA Robotics Challenge Trials. Photo: National Robotics Engineering Center, Wikimedia Commons, CC BY-SA 3.0. Context — not a route order."} /></figcaption>
        </figure>
        {ROBOTICS_ENGINEER_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="robotics-engineer" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="robotics-engineer" text="Appendix D — Sources" /></h3>
      <ul>
        {ROBOTICS_ENGINEER_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="robotics-engineer" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="robotics-engineer" text={source.note} />
          </li>
        ))}
        <li>
          <CaseSourceLink caseId="robotics-engineer" text="DARPA Robotics Challenge (Wikipedia)" href="https://en.wikipedia.org/wiki/DARPA_Robotics_Challenge" />{" "}
          — humanoid disaster-recovery robots.
        </li>
        <li>
          <CaseSourceLink caseId="robotics-engineer" text="Robonaut (Wikipedia)" href="https://en.wikipedia.org/wiki/Robonaut" />{" "}
          — <CaseTerms caseId="robotics-engineer" text="NASA dexterous humanoid robot." />
        </li>
        <li>
          <CaseSourceLink caseId="robotics-engineer" text="Atlas (Boston Dynamics)" href="https://bostondynamics.com/atlas/" />{" "}
          — humanoid material-handling robot.
        </li>
        <li>
          <CaseSourceLink caseId="robotics-engineer" text="National Transportation Safety Board" href="https://www.ntsb.gov/" />{" "}
          — investigates train derailments.
        </li>
        <li>
          <CaseSourceLink caseId="robotics-engineer" text="National Robotics Engineering Center" href="https://www.nrec.ri.cmu.edu/" />{" "}
          — <CaseTerms caseId="robotics-engineer" text="built CHIMP, a disaster-response robot." />
        </li>
      </ul>
          <CaseTermGlossary caseId="robotics-engineer" />
    </section>
  );
}
