import { NUCLEAR_WASTE_PARAMS } from "../../cases/nuclear-waste/model";
import { NUCLEAR_WASTE_IMAGES, NUCLEAR_WASTE_SOURCES } from "../../data/nuclearWasteCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

export function NuclearWasteData() {
  const p = NUCLEAR_WASTE_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="nuclear-waste" text="Appendix A/B storage specs, Appendix C rod dimensions, and Appendix D modeling rules. This tab does not name a winning bid and does not print barrels needed or maximum-capacity revenue." /></p>
      <h3><CaseTerms caseId="nuclear-waste" text="Appendix A — Isolation International storage" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="nuclear-waste" text={"Item"} /></th>
              <th><CaseTerms caseId="nuclear-waste" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Barrel size"} /></td>
              <td>
                <CaseTerms
                  caseId="nuclear-waste"
                  text={`${p.barrel_height_ft} ft tall, ${p.barrel_diameter_ft} ft diameter cylinder`}
                />
              </td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Storage layout"} /></td>
              <td><CaseTerms caseId="nuclear-waste" text={"Above ground, in rows, never stacked"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Site"} /></td>
              <td>37 acres, of which {p.isolation_usable_acres} acres can be used for barrel storage</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Transport"} /></td>
              <td>${p.isolation_transport_per_barrel.toFixed(2)} per barrel</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Storage"} /></td>
              <td>${p.isolation_storage_per_barrel_yr.toFixed(2)} per barrel per year</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Safety rating"} /></td>
              <td>{p.safety_rating_isolation} out of 5</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Lining"} /></td>
              <td>
                ${p.isolation_lining_rate_per_sqft.toFixed(2)} per <CaseTerms caseId="nuclear-waste" text="square foot" /> of interior surface (top, bottom, and
                curved side wall)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="nuclear-waste" text="Appendix B — NuStorage, LLC storage" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="nuclear-waste" text={"Item"} /></th>
              <th><CaseTerms caseId="nuclear-waste" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Crate size"} /></td>
              <td>{p.crate_side_ft} ft cube, stacked up to {p.nustorage_stack_factor} high</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Storage area"} /></td>
              <td>{p.nustorage_sqft.toLocaleString("en-US")} <CaseTerms caseId="nuclear-waste" text="sq ft" /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Transport"} /></td>
              <td>${p.nustorage_transport_per_crate.toFixed(2)} per crate</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Storage"} /></td>
              <td>${p.nustorage_storage_per_crate_yr.toFixed(2)} per crate per year</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="nuclear-waste" text={"Safety rating"} /></td>
              <td>{p.safety_rating_nustorage} out of 5</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="nuclear-waste" text="Appendix C — Fuel rod information" /></h3>
      <p className={styles.lede}>
        Each <CaseTerms caseId="nuclear-waste" text="spent fuel rod" /> is a metal{" "}
        <CaseTerms caseId="nuclear-waste" text="cylindrical" /> container measuring {p.rod_length_in} inches long and{" "}
        {p.rod_diameter_in} inches in diameter. The contract covers {p.rods_needed.toLocaleString("en-US")}{" "}
        <CaseTerms caseId="nuclear-waste" text="spent fuel rods" /> from 15 sites across{" "}
        <CaseTerms caseId="nuclear-waste" text="Region Three" />.
      </p>
      <h3><CaseTerms caseId="nuclear-waste" text="Appendix D — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="nuclear-waste" text={"Assumption 1 — Rods per container, by volume. Divide container volume by rod volume, rounded down to the nearest whole rod. No packing inefficiency is modeled."} /></li>
        <li><CaseTerms caseId="nuclear-waste" text={"Assumption 2 — Facility maximum capacity. Divide usable site area by one container's footprint (times the stacking factor for NuStorage), rounded down. The usable area is treated as filled edge-to-edge."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        <figure className={styles.figure}>
          <img
            src="/images/nuclear-waste/cask-published.jpg"
            alt="A dry storage cask holding spent nuclear fuel being lifted from a horizontal transporter onto a storage pad"
          />
          <figcaption><CaseTerms caseId="nuclear-waste" text={"A loaded dry storage cask being moved onto its storage pad. Photo: Nuclear Regulatory Commission / Sandia National Laboratories, Wikimedia Commons, CC BY 2.0. Context — not a bid winner."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img
            src="/images/nuclear-waste/fuel-rod-published.jpg"
            alt="A single nuclear fuel rod photographed by the Nuclear Regulatory Commission"
          />
          <figcaption><CaseTerms caseId="nuclear-waste" text={"A nuclear fuel rod, the kind of unit this contract counts by the hundred thousand. Photo: Nuclear Regulatory Commission, Wikimedia Commons, CC BY 2.0. Context — not a bid winner."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img
            src="/images/nuclear-waste/hanford-published.jpg"
            alt="Workers at the Hanford Site retrieving low-level radioactive waste drums from storage trenches"
          />
          <figcaption><CaseTerms caseId="nuclear-waste" text={"Retrieving radioactive waste drums at the Hanford Site, Washington. Photo: U.S. Department of Energy, Wikimedia Commons, public domain. Context — not a bid winner."} /></figcaption>
        </figure>
        {NUCLEAR_WASTE_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="nuclear-waste" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="nuclear-waste" text="Appendix E — Sources" /></h3>
      <ul>
        {NUCLEAR_WASTE_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="nuclear-waste" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="nuclear-waste" text={source.note} />
          </li>
        ))}
        <li>
          <CaseSourceLink caseId="nuclear-waste" text="Ohio State — How and where is nuclear waste stored in the U.S.?" href="https://news.osu.edu/how-and-where-is-nuclear-waste-stored-in-the-us/" />
        </li>
        <li>
          <CaseSourceLink caseId="nuclear-waste" text="Union of Concerned Scientists — Safer storage of spent nuclear fuel" href="https://www.ucs.org/resources/safer-storage-spent-nuclear-fuel" />
        </li>
        <li>
          [S2]{" "}
          <a
            href="https://world-nuclear.org/nuclear-essentials/what-is-nuclear-waste-and-what-do-we-do-with-it"
            target="_blank"
            rel="noreferrer"
          >
            World Nuclear Association — What happens to nuclear waste?
          </a>{" "}
          — storage and disposal overview. Not this award.
        </li>
      </ul>
          <CaseTermGlossary caseId="nuclear-waste" />
    </section>
  );
}
