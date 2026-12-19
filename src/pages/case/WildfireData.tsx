import { WILDFIRE_PARAMS } from "../../cases/wildfire/model";
import { WILDFIRE_IMAGES, WILDFIRE_SOURCES } from "../../data/wildfireCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

export function WildfireData() {
  const p = WILDFIRE_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="wildfire" text="Appendix A weather, Appendix C distances, populations, Agua Dulce density, and unit conversions, plus Appendix D spread rates. No deployment winner is printed." /></p>
      <h3><CaseTerms caseId="wildfire" text="Appendix A — October 17 weather forecast" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="wildfire" text={"Time of day"} /></th>
              <th>05:00–11:00</th>
              <th>11:00–21:00</th>
              <th>21:00–24:00</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Dry bulb temp (low–high, mean)"} /></td>
              <td>74°–79°, 76°</td>
              <td>79°–93°, 89°</td>
              <td>71°–86°, 81°</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Wet bulb temp (low–high, mean)"} /></td>
              <td>54°–59°, 56°</td>
              <td>59°–65°, 63°</td>
              <td>60°–63°, 61°</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Wind (direction, mean velocity, probability)"} /></td>
              <td><CaseTerms caseId="wildfire" text={"W 14 mph 82% / SW 18 mph 18%"} /></td>
              <td><CaseTerms caseId="wildfire" text={"S 28 mph 59% / SW 33 mph 41%"} /></td>
              <td><CaseTerms caseId="wildfire" text={"W 19 mph 54% / SW 25 mph 36%"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Precipitation"} /></td>
              <td>0%</td>
              <td>0%</td>
              <td>0%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="wildfire" text="The original psychrometric chart is retained in the source packet; this dry/wet-bulb table carries the same information used by the challenges. The forecast is not folded into D1–D4&apos;s math (MA5)." /></p>
      <h3><CaseTerms caseId="wildfire" text="Appendix B — Fire perimeter and population context" /></h3>
      <p className={styles.lede}><CaseTerms caseId="wildfire" text="The Soledad Canyon Fire sits between Agua Dulce (already struck) and San Fernando to the south and Santa Clarita to the southwest. Distance calculations model the fire&apos;s current position at Agua Dulce (MA3). Terrain is canyon, ridge, and rural/exurban development, with Soledad Canyon Road and San Fernando Road as the main corridors." /></p>
      <h3><CaseTerms caseId="wildfire" text="Field reports at 05:00" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="wildfire" text={"Team"} /></th>
              <th><CaseTerms caseId="wildfire" text={"Rate of spread"} /></th>
              <th><CaseTerms caseId="wildfire" text={"Slope"} /></th>
              <th><CaseTerms caseId="wildfire" text={"Wind"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Southern head (smokejumpers)"} /></td>
              <td>
                <CaseTerms caseId="wildfire" text={`${p.ros_head_ch_per_hr} chains per hour rate of spread`} />
              </td>
              <td>9%</td>
              <td><CaseTerms caseId="wildfire" text={"10 mph"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Southwestern flank (east of Solemint)"} /></td>
              <td>
                {p.ros_flank_ch_per_hr} <CaseTerms caseId="wildfire" text="chains per hour" />
              </td>
              <td>4%</td>
              <td><CaseTerms caseId="wildfire" text={"8 mph"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        D1 uses the higher of the two reported rates over the hours from 05:00 to 23:59, in a {p.sector_deg}°{" "}
        <CaseTerms caseId="wildfire" text="sector" />.
      </p>
      <h3><CaseTerms caseId="wildfire" text="Appendix C — Distance, population, and structure data" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="wildfire" text={"Route"} /></th>
              <th><CaseTerms caseId="wildfire" text={"Distance"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Agua Dulce → Santa Clarita (via Sierra Hwy/Soledad Canyon Rd)"} /></td>
              <td>{p.dist_to_santa_clarita_mi} miles</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Agua Dulce → San Fernando (via CA-14 S)"} /></td>
              <td>{p.dist_to_san_fernando_mi} miles</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th><CaseTerms caseId="wildfire" text={"Santa Clarita"} /></th>
              <th><CaseTerms caseId="wildfire" text={"San Fernando"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Population"} /></td>
              <td>228,673</td>
              <td>23,946</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Land area"} /></td>
              <td><CaseTerms caseId="wildfire" text={"70.75 sq mi"} /></td>
              <td><CaseTerms caseId="wildfire" text={"2.37 sq mi"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Average household size"} /></td>
              <td>2.94</td>
              <td>3.94</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="wildfire" text="Agua Dulce CDP density proxy" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="wildfire" text={"Figure"} /></th>
              <th><CaseTerms caseId="wildfire" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Housing units"} /></td>
              <td>{p.agua_dulce_units.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Land area"} /></td>
              <td>{p.agua_dulce_sqmi} <CaseTerms caseId="wildfire" text="sq mi" /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Occupied housing rate"} /></td>
              <td>{p.agua_dulce_occupied_pct.toFixed(1)}%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="wildfire" text={"Average household size"} /></td>
              <td>{p.agua_dulce_household_size}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="wildfire" text="Agua Dulce&apos;s density is the proxy used in D2, because the newly threatened ground tonight is the same rural/exurban corridor Agua Dulce sits in." /></p>
      <h3><CaseTerms caseId="wildfire" text="Unit conversions" /></h3>
      <ul>
        <li><CaseTerms caseId="wildfire" text={"1 chain = 66 feet"} /></li>
        <li><CaseTerms caseId="wildfire" text={"10 square chains = 1 acre"} /></li>
        <li><CaseTerms caseId="wildfire" text={"1 mile = 5,280 feet"} /></li>
      </ul>
      <h3><CaseTerms caseId="wildfire" text="Appendix D — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="wildfire" text={"MA1 — D1 acreage is a 45° sector grown at 35 ch/hr from 05:00 to 23:59."} /></li>
        <li><CaseTerms caseId="wildfire" text={"MA2 — D2 applies Agua Dulce housing density, occupancy, and household size to D1 acreage."} /></li>
        <li><CaseTerms caseId="wildfire" text={"MA3 — Fire position for distance is modeled at Agua Dulce."} /></li>
        <li><CaseTerms caseId="wildfire" text={"MA4 — Driving-route mileage is the distance the fire would cover to each town."} /></li>
        <li><CaseTerms caseId="wildfire" text={"MA5 — Each flank's 05:00 ROS is held constant for D1–D4."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        {WILDFIRE_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="wildfire" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="wildfire" text="Appendix E — Sources" /></h3>
      <ul>
        {WILDFIRE_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="wildfire" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="wildfire" text={source.note} />
          </li>
        ))}
        <li><CaseTerms caseId="wildfire" text={"[S1] U.S. Census figures for Santa Clarita (via Wikipedia summary)."} /></li>
        <li><CaseTerms caseId="wildfire" text={"[S2] U.S. Census figures for San Fernando (via Wikipedia summary)."} /></li>
        <li><CaseTerms caseId="wildfire" text={"[S3] Agua Dulce CDP housing figures, 2020 Census (via Wikipedia summary)."} /></li>
        <li><CaseTerms caseId="wildfire" text={"[S4] NWCG Firefighter Math, Table 2.1 conversion table."} /></li>
        <li><CaseTerms caseId="wildfire" text={"[S5]/[S5b] Google Maps driving distances from Agua Dulce."} /></li>
      </ul>
      <h3><CaseTerms caseId="wildfire" text="Appendix F — Fire and terrain reference" /></h3>
      <ul>
        <li>
          <a
            href="https://www.nwcg.gov/course/ffm/fire-behavior/firefighter-math-83-rate-of-spread"
            target="_blank"
            rel="noreferrer"
          >
            NWCG — 8.3 Rate of Spread
          </a>
        </li>
        <li>
          <a
            href="https://www.nwcg.gov/course/ffm/fire-behavior/firefighter-math-85-map-spread"
            target="_blank"
            rel="noreferrer"
          >
            NWCG — 8.5 Map Spread
          </a>
        </li>
      </ul>
          <CaseTermGlossary caseId="wildfire" />
    </section>
  );
}
