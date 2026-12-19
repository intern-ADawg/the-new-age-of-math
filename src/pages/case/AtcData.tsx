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
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

function glossary(label: string) {
  return ATC_GLOSSARY.find((term) => term.label === label);
}

export function AtcData() {
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="air-traffic-controller" text="The flight record, the tables, and the sources. Hover a term for the definition. The fuel remaining at touchdown is notebook work. It is not drawn here." /></p>
      {ATC_BACKGROUND.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>
          <CaseTerms caseId="air-traffic-controller" text={paragraph} />
        </p>
      ))}
      {ATC_IMAGES.slice(0, 3).map((image) => (
        <figure key={image.src} className={styles.figure}>
          <img src={image.src} alt={image.alt} />
          <figcaption>
            <CaseTerms caseId="air-traffic-controller" text={image.caption} />
          </figcaption>
        </figure>
      ))}

      <details className={styles.details} open>
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix A — Flight path and position"} /></summary>
        <div className={styles.inner}>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th><CaseTerms caseId="air-traffic-controller" text={"Leg"} /></th>
                  <th><CaseTerms caseId="air-traffic-controller" text={"Distance (mi)"} /></th>
                </tr>
              </thead>
              <tbody>
                {ATC_LEGS.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <CaseTerms caseId="air-traffic-controller" text={row[0]} />
                    </td>
                    <td className={styles.num}>{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p><CaseTerms caseId="air-traffic-controller" text={"The SFO distance uses the great-circle method and sources S1–S3. The track below is the planned OGG to SEA route, not the diversion."} /></p>
          <figure className={styles.figure}>
            <img src={ATC_IMAGES[3].src} alt={ATC_IMAGES[3].alt} />
            <figcaption>
              <CaseTerms caseId="air-traffic-controller" text={ATC_IMAGES[3].caption} />
            </figcaption>
          </figure>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix B — Suggested research"} /></summary>
        <div className={styles.inner}>
          <ul>
            {ATC_RESEARCH.map((line) => (
              <li key={line}>
                <CaseTerms caseId="air-traffic-controller" text={line} />
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix C — Long-range cruise, rows near this weight"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="air-traffic-controller" text={"FF/ENG is fuel flow per engine, in kilograms per hour. It is a different unit from Appendix E. These cell values could not be matched against a public Boeing 737-800 flight-manual excerpt. They are consistent with publicly reported ranges of roughly Mach .6–.8 and 220–320 KIAS. Source S5."} /></p>
          {ATC_CRUISE.map((block) => (
            <div key={block.weight} className={styles.scroll}>
              <table className={styles.table}>
                <caption className={styles.caption}><CaseTerms caseId="air-traffic-controller" text={`Weight ${block.weight} (1,000 kg). Columns are pressure altitude in 1,000 ft.`} /></caption>
                <thead>
                  <tr>
                    <th><CaseTerms caseId="air-traffic-controller" text={"Setting"} /></th>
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
                          <CaseTerms caseId="air-traffic-controller" text={String(cell)} />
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
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix D — Weather"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="air-traffic-controller" text={"Current wind report: headwind, west-southwest, 7.6 meters per second."} /></p>
          <p><CaseTerms caseId="air-traffic-controller" text={"Typhoon Ignacio has stalled northeast of Hawaii, on the return toward OGG. Between the aircraft and SFO, weather is clear the whole way."} /></p>
          <figure className={styles.figure}>
            <img src={ATC_IMAGES[4].src} alt={ATC_IMAGES[4].alt} />
            <figcaption>
              <CaseTerms caseId="air-traffic-controller" text={ATC_IMAGES[4].caption} />
            </figcaption>
          </figure>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix E — Instrument readings since the engine failure"} /></summary>
        <div className={styles.inner}>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th><CaseTerms caseId="air-traffic-controller" text={"Time since engine failure"} /></th>
                  <th><CaseTerms caseId="air-traffic-controller" text={"Fuel flow (gal/mi)"} /></th>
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
          <p><CaseTerms caseId="air-traffic-controller" text={"The highlighted rows have plateaued. Step 1 asks you to average those four. The average is not printed here."} /></p>
          <BarChart
            yLabel="gal/mi"
            note={<CaseTerms caseId="air-traffic-controller" text="Raw instrument readings. The average is notebook work, not drawn here." />}
            items={ATC_READINGS.map((row) => ({ label: row[0], value: Number(row[1]) }))}
          />
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix F — Aircraft, fuel, and modeling assumptions"} /></summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <tbody>
              {ATC_AIRCRAFT.map((row) => (
                <tr key={row[0]}>
                  <th>
                    <CaseTerms caseId="air-traffic-controller" text={row[0]} />
                  </th>
                  <td>
                    <CaseTerms caseId="air-traffic-controller" text={String(row[1])} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>
            {ATC_ASSUMPTIONS.map((row) => (
              <li key={row[0]}>
                <strong>{row[0]}.</strong> <CaseTerms caseId="air-traffic-controller" text={row[1]} />
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix G — Learn more"} /></summary>
        <div className={styles.inner}>
          <ul>
            {ATC_FURTHER.map((item) => (
              <li key={item.href}>
                <CaseSourceLink caseId="air-traffic-controller" text={item.label} href={item.href} />
                {" — "}
                <CaseTerms caseId="air-traffic-controller" text={item.note} />
              </li>
            ))}
          </ul>
        </div>
      </details>

      <details className={styles.details} id="appendix-h">
        <summary><CaseTerms caseId="air-traffic-controller" text={"Appendix H — Vocabulary and how-to questions"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="air-traffic-controller" text={"Hover any term for the plain-language definition. Follow the link for the lesson. Links were verified on 2026-08-17."} /></p>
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
        <summary><CaseTerms caseId="air-traffic-controller" text={"Sources"} /></summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <tbody>
              {ATC_SOURCES.map((source) => (
                <tr key={source.id}>
                  <th>{source.id}</th>
                  <td>
                    <CaseSourceLink
                      caseId="air-traffic-controller"
                      text={source.text}
                      href={source.href}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
          <CaseTermGlossary caseId="air-traffic-controller" />
    </section>
  );
}
