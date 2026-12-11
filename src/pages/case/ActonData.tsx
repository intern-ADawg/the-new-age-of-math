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
      <p className={styles.lede}>
        Jeff&apos;s roster, rules, and sources. Use this tab to decide what insight the mascot survey needs — then pick a
        sampling method on the dilemma tab.
      </p>

      <h3>Background</h3>
      {ACTON_BACKGROUND.map((p) => (
        <p key={p.slice(0, 48)}>{p}</p>
      ))}

      <div className={styles.chartBlock}>
        <h3>Why campus size matters</h3>
        <p className={styles.lede}>
          Fifty campuses range from about a dozen learners to 168. That spread is why &ldquo;every learner equally
          likely&rdquo; and &ldquo;every campus proportionally heard&rdquo; are different designs.
        </p>
        <BarChart
          items={chartItems}
          yLabel="Learners (Nᵢ)"
          note="Five largest campuses. Appendix B lists all 50."
          color="#1a3a5c"
        />
      </div>

      <details className={styles.details}>
        <summary>Campus photographs (optional context)</summary>
        <div className={styles.inner}>
          <p className={styles.goal}>Photos are geography only — not sample weights.</p>
          <div className={styles.photoGrid}>
            {ACTON_IMAGES.map((img) => (
              <figure key={img.src} className={styles.figure}>
                <img src={img.src} alt={img.alt} loading="lazy" />
                <figcaption>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix A — The survey rules</summary>
        <div className={styles.inner}>
          <ul>
            <li>Every call runs 15–20 minutes.</li>
            <li>
              <strong>1,420 learners</strong> across <strong>50</strong> eligible campuses [S1].
            </li>
            <li>
              Target sample: <strong>{ACTON_SAMPLE_N} learners (10%)</strong> — enough to speak for the network, not
              every learner.
            </li>
            <li>Jeff makes every call himself — nothing is parallelized across a team.</li>
            <li>Deadline: <strong>3 months</strong> from today.</li>
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix B — Campus roster (all 50 campuses)</summary>
        <div className={styles.inner}>
          <p>Source: 2021 Journey Tracker export [S1]. Stratified allocation nᵢ uses Hamilton&apos;s method [S3].</p>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Campus</th>
                  <th>Nᵢ</th>
                  <th>% pop</th>
                  <th>nᵢ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c, i) => (
                  <tr key={c.name}>
                    <td>{i + 1}</td>
                    <td>{c.name}</td>
                    <td>{c.n}</td>
                    <td>{c.pct}%</td>
                    <td>{c.ni}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.goal}>Sum check: 50 campuses total 1,420 learners; nᵢ values total exactly 142.</p>
        </div>
      </details>

      <details className={styles.details}>
        <summary>Appendix C — Computing each method</summary>
        <div className={styles.inner}>
          <p>
            Simple random shutout probability uses the{" "}
            <Term id="Combination" entry={glossary("Combination")!}>
              hypergeometric
            </Term>{" "}
            formula P(zero from campus i) = C(N−Nᵢ, n) / C(N, n) [S2].
          </p>
          <p>Stratified allocation: nᵢ = round(142 × Nᵢ / 1,420), reconciled with Hamilton&apos;s method [S3].</p>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix D — Jeff&apos;s call-time budget</summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Call type</th>
                <th>Length</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Learner interview</td>
                <td>15–20 min (this case uses 17.5 min midpoint — MA2)</td>
              </tr>
              <tr>
                <td>Guide coordination</td>
                <td>15 min baseline (MA1); twist uses 20 min</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className={styles.details}>
        <summary>Appendix E — Modeling assumptions</summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Assumption</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>MA1</td>
                <td>Guide-coordination call</td>
                <td>15 min (sensitive; twist moves to 20)</td>
              </tr>
              <tr>
                <td>MA2</td>
                <td>Learner interview</td>
                <td>17.5 min midpoint of 15–20 range</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className={styles.details}>
        <summary>Appendix F — Sources</summary>
        <div className={styles.inner}>
          <ul>
            {ACTON_SOURCES.map((s) => (
              <li key={s.id}>
                [{s.id}] {s.claim} —{" "}
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.detail}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix G — Vocabulary and how-to research</summary>
        <div className={styles.inner}>
          <p>Hover terms for definitions; links open allowlisted lessons in a new tab.</p>
          <div className={styles.glossary}>
            {ACTON_GLOSSARY.map((entry) => (
              <Term key={entry.label} id={entry.label} entry={entry}>
                {entry.label}
              </Term>
            ))}
          </div>
          <h4>How to…</h4>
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
    </section>
  );
}