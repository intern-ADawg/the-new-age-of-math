import { BarChart } from "../../components/Charts";
import { Term } from "../../components/Term";
import {
  ATC_AIRCRAFT,
  ATC_ASSUMPTIONS,
  ATC_BACKGROUND,
  ATC_CRUISE,
  ATC_CRUISE_ALT,
  ATC_FURTHER,
  ATC_GLOSSARY,
  ATC_HOWTO,
  ATC_IMAGES,
  ATC_LEGS,
  ATC_READINGS,
  ATC_RESEARCH,
  ATC_SOURCES,
} from "../../data/atcCase";
import styles from "./CaseWork.module.css";

function glossary(label: string) {
  return ATC_GLOSSARY.find((term) => term.label === label);
}

export function AtcData() {
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}>
        The flight record, the tables, and the sources. Hover a term for the definition. The fuel remaining at touchdown is notebook work. It is not drawn here.
      </p>
      {ATC_BACKGROUND.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
      {ATC_IMAGES.slice(0, 3).map((image) => (
        <figure key={image.src} className={styles.figure}>
          <img src={image.src} alt={image.alt} />
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}

      <details className={styles.details} open>
        <summary>Appendix A — Flight path and position</summary>
        <div className={styles.inner}>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Leg</th>
                  <th>Distance (mi)</th>
                </tr>
              </thead>
              <tbody>
                {ATC_LEGS.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td className={styles.num}>{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>The SFO distance uses the great-circle method and sources S1–S3. The track below is the planned OGG to SEA route, not the diversion.</p>
          <figure className={styles.figure}>
            <img src={ATC_IMAGES[3].src} alt={ATC_IMAGES[3].alt} />
            <figcaption>{ATC_IMAGES[3].caption}</figcaption>
          </figure>
        </div>
      </details>

      <details className={styles.details}>
        <summary>Appendix B — Suggested research</summary>
        <div className={styles.inner}>
          <ul>
            {ATC_RESEARCH.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix C — Long-range cruise, rows near this weight</summary>
        <div className={styles.inner}>
          <p>
            FF/ENG is fuel flow per engine, in kilograms per hour. It is a different unit from Appendix E. These cell values could not be matched against a public Boeing 737-800 flight-manual excerpt. They are consistent with publicly reported ranges of roughly Mach .6–.8 and 220–320 KIAS. Source S5.
          </p>
          {ATC_CRUISE.map((block) => (
            <div key={block.weight} className={styles.scroll}>
              <table className={styles.table}>
                <caption className={styles.caption}>Weight {block.weight} (1,000 kg). Columns are pressure altitude in 1,000 ft.</caption>
                <thead>
                  <tr>
                    <th>Setting</th>
                    {ATC_CRUISE_ALT.map((alt) => (
                      <th key={alt} className={styles.num}>
                        {alt}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className={index === 0 ? undefined : styles.num}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </details>

      <details className={styles.details}>
        <summary>Appendix D — Weather</summary>
        <div className={styles.inner}>
          <p>Current wind report: headwind, west-southwest, 7.6 meters per second.</p>
          <p>Typhoon Ignacio has stalled northeast of Hawaii, on the return toward OGG. Between the aircraft and SFO, weather is clear the whole way.</p>
          <figure className={styles.figure}>
            <img src={ATC_IMAGES[4].src} alt={ATC_IMAGES[4].alt} />
            <figcaption>{ATC_IMAGES[4].caption}</figcaption>
          </figure>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix E — Instrument readings since the engine failure</summary>
        <div className={styles.inner}>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Time since engine failure</th>
                  <th>Fuel flow (gal/mi)</th>
                </tr>
              </thead>
              <tbody>
                {ATC_READINGS.map((row) => (
                  <tr key={row[0]} className={row[2] ? styles.plateau : undefined}>
                    <td>{row[0]}</td>
                    <td className={styles.num}>{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>The highlighted rows have plateaued. Step 1 asks you to average those four. The average is not printed here.</p>
          <BarChart
            yLabel="gal/mi"
            note="Raw instrument readings. The average is notebook work, not drawn here."
            items={ATC_READINGS.map((row) => ({ label: row[0], value: Number(row[1]) }))}
          />
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Appendix F — Aircraft, fuel, and modeling assumptions</summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <tbody>
              {ATC_AIRCRAFT.map((row) => (
                <tr key={row[0]}>
                  <th>{row[0]}</th>
                  <td>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>
            {ATC_ASSUMPTIONS.map((row) => (
              <li key={row[0]}>
                <strong>{row[0]}.</strong> {row[1]}
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details}>
        <summary>Appendix G — Learn more</summary>
        <div className={styles.inner}>
          <ul>
            {ATC_FURTHER.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
                {" — "}
                {item.note}
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details} id="appendix-h">
        <summary>Appendix H — Vocabulary and how-to questions</summary>
        <div className={styles.inner}>
          <p>Hover any term for the plain-language definition. Follow the link for the lesson. Links were verified on 2026-08-17.</p>
          <div className={styles.glossary}>
            {ATC_GLOSSARY.map((term) => (
              <Term
                key={term.label}
                id={term.label}
                entry={{ label: term.label, def: term.def, href: term.href, kind: "math" }}
              />
            ))}
          </div>
          <ul>
            {ATC_HOWTO.map((item) => {
              const term = glossary(item.term);
              return (
                <li key={item.phrase}>
                  {term ? (
                    <Term id={term.label} entry={{ label: term.label, def: term.def, href: term.href, kind: "math" }}>
                      {item.phrase}
                    </Term>
                  ) : (
                    item.phrase
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary>Sources</summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <tbody>
              {ATC_SOURCES.map((source) => (
                <tr key={source.id}>
                  <th>{source.id}</th>
                  <td>
                    <a href={source.href} target="_blank" rel="noopener noreferrer">
                      {source.text}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
