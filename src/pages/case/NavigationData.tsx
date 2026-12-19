import { NAVIGATION_CONVENTIONS, NAVIGATION_GLOSSARY, NAVIGATION_IMAGES, NAVIGATION_SEGMENTS, NAVIGATION_SOURCES } from "../../data/navigationCase";
import { BarChart } from "../../components/Charts";
import { Term } from "../../components/Term";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

function glossary(label: string) {
  return NAVIGATION_GLOSSARY.find((t) => t.label === label);
}

export function NavigationData() {
  const chartItems = NAVIGATION_SEGMENTS.map((row) => ({
    label: `Seg ${row.seg}`,
    value: Math.round(row.distMi * 100),
  }));
  const clean = glossary("Clean Run");
  const hot = glossary("Hot Run");
  const stop = glossary("Stop-sign delay");

  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="navigation" text="Appendix A–D segment log, map reference (Portfolio13_Modus03), and modeling assumptions — no winning seconds or run pick on this tab." /></p>

      <h3><CaseTerms caseId="navigation" text="Appendix C — Trip segment log" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="navigation" text={"Segment"} /></th>
              <th><CaseTerms caseId="navigation" text={"Street"} /></th>
              <th><CaseTerms caseId="navigation" text={"Type"} /></th>
              <th><CaseTerms caseId="navigation" text={"Distance (mi)"} /></th>
              <th><CaseTerms caseId="navigation" text={"Limit (mph)"} /></th>
              <th><CaseTerms caseId="navigation" text={"Stop signs"} /></th>
            </tr>
          </thead>
          <tbody>
            {NAVIGATION_SEGMENTS.map((row) => (
              <tr key={row.seg}>
                <td>{row.seg}</td>
                <td>{row.street}</td>
                <td>
                  <CaseTerms caseId="navigation" text={row.type} />
                </td>
                <td>{row.distMi}</td>
                <td>{row.limitMph}</td>
                <td>{row.stops}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        {stop && <Term entry={stop} />} — apply Appendix B turn rules per stop; Route 9 has zero stop signs until the twist
        closure.
      </p>

      <h3><CaseTerms caseId="navigation" text="Appendix A map reference" /></h3>
      <p className={styles.lede}><CaseTerms caseId="navigation" text="Portfolio13_Modus03 layout — stand the segment table over the published map graphic; this rebuild lists segments here for desk D-038 (pictures, tables, term hovers, sources)." /></p>

      <div className={styles.chartBlock}>
        <h3><CaseTerms caseId="navigation" text="Segment distances (BarGraph)" /></h3>
        <p className={styles.lede}>
          {clean && <Term entry={clean} />} vs {hot && <Term entry={hot} />} share these distances; speed differs.
        </p>
        <BarChart items={chartItems} yLabel="Distance ×100 mi" note={<CaseTerms caseId="navigation" text="Segment distances from Appendix C." />} color="#1d4ed8" />
      </div>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="navigation" text={"Appendix D — Modeling assumptions"} /></summary>
        <ul>
          {NAVIGATION_CONVENTIONS.map((c) => (
            <li key={c.id}>
              <strong>
                <CaseTerms caseId="navigation" text={c.name} />:
              </strong>{" "}
              <CaseTerms caseId="navigation" text={c.value} />
            </li>
          ))}
        </ul>
      </details>

      <h3><CaseTerms caseId="navigation" text="Context photographs" /></h3>
      <div className={styles.grid2}>
        {NAVIGATION_IMAGES.map((img) => (
          <figure key={img.src}>
            <img src={img.src} alt={img.alt} style={{ width: "100%", borderRadius: 8 }} />
            <figcaption style={{ fontSize: "0.85rem", color: "var(--sub)" }}><CaseTerms caseId="navigation" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>

      <h3><CaseTerms caseId="navigation" text="Sources" /></h3>
      <ul>
        {NAVIGATION_SOURCES.map((s) => (
          <li key={s.id}>
            <CaseSourceLink caseId="navigation" text={`${s.id} — ${s.label}`} href={s.href} />{" "}
            <span style={{ color: "var(--sub)" }}>
              <CaseTerms caseId="navigation" text={s.note} />
            </span>
          </li>
        ))}
      </ul>
          <CaseTermGlossary caseId="navigation" />
    </section>
  );
}