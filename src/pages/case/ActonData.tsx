import { stratifiedCampusRows } from "../../cases/acton-survey/model";
import { BarChart } from "../../components/Charts";
import { Term } from "../../components/Term";
import {
  ACTON_BACKGROUND,
  ACTON_GLOSSARY,
  ACTON_HOWTO,
  ACTON_IMAGES,
  ACTON_SAMPLE_N,
  ACTON_SOURCES,
} from "../../data/actonCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

function glossary(label: string) {
  return ACTON_GLOSSARY.find((t) => t.label === label);
}

/** Five largest campuses — short labels so the bar chart does not crowd. */
function campusScaleChart() {
  const short: Record<string, string> = {
    "Acton Academy (Main Campus) — Austin, Texas": "Austin main",
    "Heroes Academy — Boise, Idaho": "Boise",
    "The Humanist Academy (Dallas/Fort Worth Area) — Irving, Texas": "Irving",
    "Acton Academy West Austin — Austin, Texas": "West Austin",
    "Wonder — Wichita, Kansas": "Wichita",
  };
  return stratifiedCampusRows()
    .slice()
    .sort((a, b) => b.n - a.n)
    .slice(0, 5)
    .map((c) => ({
      label: short[c.name] ?? c.name.slice(0, 14),
      value: c.n,
    }));
}

export function ActonData() {
  const rows = stratifiedCampusRows();
  const chartItems = campusScaleChart();

  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="acton-survey" text="Jeff&apos;s roster, rules, and sources. Use this tab to decide what insight the mascot survey needs — then pick a sampling method on the dilemma tab." /></p>

      <h3><CaseTerms caseId="acton-survey" text="Background" /></h3>
      {ACTON_BACKGROUND.map((p) => (
        <p key={p.slice(0, 48)}>
          <CaseTerms caseId="acton-survey" text={p} />
        </p>
      ))}

      <div className={styles.chartBlock}>
        <h3><CaseTerms caseId="acton-survey" text="Why campus size matters" /></h3>
        <p className={styles.lede}><CaseTerms caseId="acton-survey" text={'Fifty campuses range from about a dozen learners to 168. That spread is why "every learner equally likely" and "every campus proportionally heard" are different designs.'} /></p>
        <BarChart
          items={chartItems}
          yLabel="Learners (Nᵢ)"
          note={<CaseTerms caseId="acton-survey" text="Five largest campuses. Appendix B lists all 50." />}
          color="#1a3a5c"
        />
      </div>

      <details className={styles.details}>
        <summary><CaseTerms caseId="acton-survey" text={"Campus photographs (optional context)"} /></summary>
        <div className={styles.inner}>
          <p className={styles.goal}><CaseTerms caseId="acton-survey" text={"Photos are geography only — not sample weights."} /></p>
          <div className={styles.photoGrid}>
            {ACTON_IMAGES.map((img) => (
              <figure key={img.src} className={styles.figure}>
                <img src={img.src} alt={img.alt} loading="lazy" />
                <figcaption>
                  <CaseTerms caseId="acton-survey" text={img.caption} />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix A — The survey rules"} /></summary>
        <div className={styles.inner}>
          <ul>
            <li><CaseTerms caseId="acton-survey" text={"Every call runs 15–20 minutes."} /></li>
            <li>
              <strong>1,420 learners</strong> across <strong>50</strong> eligible campuses [S1].
            </li>
            <li>
              <CaseTerms caseId="acton-survey" text="Target sample: " />
              <strong>{ACTON_SAMPLE_N} learners (10%)</strong> — enough to speak for the network, not
              every learner.
            </li>
            <li><CaseTerms caseId="acton-survey" text={"Jeff makes every call himself — nothing is parallelized across a team."} /></li>
            <li>Deadline: <strong>3 months</strong> from today.</li>
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix B — Campus roster (all 50 campuses)"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="acton-survey" text={"Source: 2021 Journey Tracker export [S1]. Stratified allocation nᵢ uses Hamilton's method [S3]."} /></p>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th><CaseTerms caseId="acton-survey" text={"Campus"} /></th>
                  <th><CaseTerms caseId="acton-survey" text={"Nᵢ"} /></th>
                  <th><CaseTerms caseId="acton-survey" text={"% pop"} /></th>
                  <th><CaseTerms caseId="acton-survey" text={"nᵢ"} /></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c, i) => (
                  <tr key={c.name}>
                    <td>{i + 1}</td>
                    <td>
                      <CaseTerms caseId="acton-survey" text={c.name} />
                    </td>
                    <td>{c.n}</td>
                    <td>{c.pct}%</td>
                    <td>{c.ni}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.goal}><CaseTerms caseId="acton-survey" text={"Sum check: 50 campuses total 1,420 learners; nᵢ values total exactly 142."} /></p>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix C — Computing each method"} /></summary>
        <div className={styles.inner}>
          <p>
            <CaseTerms caseId="acton-survey" text="Simple random sampling shutout probability" /> uses the{" "}
            <Term
              id="Hypergeometric"
              entry={{
                label: "Hypergeometric",
                def: "A probability model for drawing without replacement. The shutout formula uses combinations.",
                href: "https://openstax.org/books/introductory-statistics-2e/pages/5-3-the-hypergeometric-distribution",
                kind: "math",
              }}
            >
              hypergeometric
            </Term>{" "}
            formula P(zero from campus i) = C(N−Nᵢ, n) / C(N, n) [S2].
          </p>
          <p><CaseTerms caseId="acton-survey" text={"Stratified allocation: nᵢ = round(142 × Nᵢ / 1,420), reconciled with Hamilton's method [S3]."} /></p>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix D — Jeff's call-time budget"} /></summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th><CaseTerms caseId="acton-survey" text={"Call type"} /></th>
                <th><CaseTerms caseId="acton-survey" text={"Length"} /></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><CaseTerms caseId="acton-survey" text={"Learner interview"} /></td>
                <td><CaseTerms caseId="acton-survey" text={"15–20 min (this case uses 17.5 min midpoint — MA2)"} /></td>
              </tr>
              <tr>
                <td><CaseTerms caseId="acton-survey" text={"Guide coordination"} /></td>
                <td><CaseTerms caseId="acton-survey" text={"15 min baseline (MA1); twist uses 20 min"} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix E — Modeling assumptions"} /></summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th><CaseTerms caseId="acton-survey" text={"Assumption"} /></th>
                <th><CaseTerms caseId="acton-survey" text={"Value"} /></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><CaseTerms caseId="acton-survey" text={"MA1"} /></td>
                <td><CaseTerms caseId="acton-survey" text={"Guide-coordination call"} /></td>
                <td><CaseTerms caseId="acton-survey" text={"15 min (sensitive; twist moves to 20)"} /></td>
              </tr>
              <tr>
                <td><CaseTerms caseId="acton-survey" text={"MA2"} /></td>
                <td><CaseTerms caseId="acton-survey" text={"Learner interview"} /></td>
                <td><CaseTerms caseId="acton-survey" text={"17.5 min midpoint of 15–20 range"} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix F — Sources"} /></summary>
        <div className={styles.inner}>
          <ul>
            {ACTON_SOURCES.map((s) => (
              <li key={s.id}>
                [{s.id}] <CaseTerms caseId="acton-survey" text={s.claim} /> —{" "}
                <CaseSourceLink caseId="acton-survey" text={s.detail} href={s.href} />
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="acton-survey" text={"Appendix G — Vocabulary and how-to research"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="acton-survey" text={"Hover terms for definitions; links open allowlisted lessons in a new tab."} /></p>
          <div className={styles.glossary}>
            {ACTON_GLOSSARY.map((entry) => (
              <Term key={entry.label} id={entry.label} entry={entry}>
                {entry.label}
              </Term>
            ))}
          </div>
          <h4><CaseTerms caseId="acton-survey" text={"How to…"} /></h4>
          <ul>
            {ACTON_HOWTO.map((row) => {
              const entry = glossary(row.term);
              return (
                <li key={row.phrase}>
                  {entry ? (
                    <Term id={entry.label} entry={entry}>
                      {row.phrase}
                    </Term>
                  ) : (
                    row.phrase
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </details>
          <CaseTermGlossary caseId="acton-survey" />
    </section>
  );
}