import { COLD_CHAIN_CIRCUIT, COLD_CHAIN_CONVENTIONS, COLD_CHAIN_GLOSSARY, COLD_CHAIN_IMAGES, COLD_CHAIN_SOURCES, COLD_CHAIN_WHO_CONTAINERS } from "../../data/coldChainCase";
import { BarChart } from "../../components/Charts";
import { Term } from "../../components/Term";
import styles from "./CaseWork.module.css";

function glossary(label: string) {
  return COLD_CHAIN_GLOSSARY.find((t) => t.label === label);
}

export function ColdChainData() {
  const chartItems = COLD_CHAIN_CIRCUIT.map((row) => ({ label: row.facility.split(" ")[0], value: row.doses }));
  const opening = glossary("Opening cost");
  const sav = glossary("SA:V ratio");
  const who = glossary("WHO PQS");

  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}>
        Appendix A–F tables for D1–D8. WHO containers, circuit demand, and modeling conventions — this tab does not print
        which order wins.
      </p>

      <h3>Appendix A — WHO PQS passive containers</h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Container</th>
              <th>Capacity (L)</th>
              <th>Cold life (h)</th>
              <th>Loaded (kg)</th>
              <th>Price (USD)</th>
            </tr>
          </thead>
          <tbody>
            {COLD_CHAIN_WHO_CONTAINERS.map((row) => (
              <tr key={row.name}>
                <td>
                  {row.name}
                  {"order" in row ? ` · Order ${row.order}` : ""}
                </td>
                <td>{row.capacityL}</td>
                <td>{row.coldLifeH}</td>
                <td>{row.loadedKg}</td>
                <td>{row.priceUsd}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        {who && <Term entry={who} />} — ratings at +43 °C with lid closed; field openings use{" "}
        {opening && <Term entry={opening} />}.
      </p>

      <h3>Appendix C — Outreach circuit</h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Stop</th>
              <th>Facility</th>
              <th>Doses</th>
              <th>Access</th>
              <th>Hours from depot</th>
            </tr>
          </thead>
          <tbody>
            {COLD_CHAIN_CIRCUIT.map((row) => (
              <tr key={row.stop}>
                <td>{row.stop}</td>
                <td>{row.facility}</td>
                <td>{row.doses.toLocaleString()}</td>
                <td>{row.access}</td>
                <td>{row.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.chartBlock}>
        <h3>Facility demand (BarGraph)</h3>
        <BarChart items={chartItems} yLabel="Doses needed" note="Bulera and Nyamirama are motorcycle / footpath only." color="#0f766e" />
      </div>

      <details className={styles.details} open>
        <summary>Appendix F — Modeling conventions</summary>
        <ul>
          {COLD_CHAIN_CONVENTIONS.map((c) => (
            <li key={c.id}>
              <strong>{c.name}:</strong> {c.value}
            </li>
          ))}
          <li>
            <strong>In-spec time:</strong> {sav && <Term entry={sav} />} feeds D2 — compare insulation story to opening-cost story.
          </li>
        </ul>
      </details>

      <h3>Context photographs</h3>
      <div className={styles.grid2}>
        {COLD_CHAIN_IMAGES.map((img) => (
          <figure key={img.src}>
            <img src={img.src} alt={img.alt} style={{ width: "100%", borderRadius: 8 }} />
            <figcaption style={{ fontSize: "0.85rem", color: "var(--sub)" }}>{img.caption}</figcaption>
          </figure>
        ))}
      </div>

      <h3>Sources</h3>
      <ul>
        {COLD_CHAIN_SOURCES.map((s) => (
          <li key={s.id}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.id} — {s.label}
            </a>{" "}
            <span style={{ color: "var(--sub)" }}>{s.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}