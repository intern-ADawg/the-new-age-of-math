import { HOUSE_PLANS_PARAMS } from "../../cases/house-plans/model";
import { HOUSE_PLANS_IMAGES, HOUSE_PLANS_SOURCES } from "../../data/housePlansCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

export function HousePlansData() {
  const p = HOUSE_PLANS_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="house-plans" text="Appendix A/B heated area, Appendix C ceiling rule, and Appendix D tiers and amenities. Ranch total heated area is left for you to add. This tab does not name a floor plan." /></p>
      <h3><CaseTerms caseId="house-plans" text="Appendix A — Country Farmhouse floor plan" /></h3>
      <figure className={styles.figure}>
        <img
          src="/images/house-plans/farmhouse-published.jpg"
          alt="A single-story American farmhouse-style home exterior, similar in spirit to the Country Farmhouse floor plan."
        />
        <figcaption><CaseTerms caseId="house-plans" text={"Farmhouse-style exterior, similar in spirit to the Country Farmhouse floor plan. Context — not a plan pick and not a heated-area total."} /></figcaption>
      </figure>
      <p className={styles.lede}>
        <CaseTerms caseId="house-plans" text="Total heated living area" />: {p.farmhouse_sqft.toLocaleString("en-US")}{" "}
        <CaseTerms caseId="house-plans" text="sq. ft." /> (single story). Unheated areas —
        front porch, rear porch, and two-car garage — do not count toward{" "}
        <CaseTerms caseId="house-plans" text="square footage" />.
      </p>
      <h3><CaseTerms caseId="house-plans" text="Appendix B — Ranch Estate floor plan" /></h3>
      <figure className={styles.figure}>
        <img
          src="/images/house-plans/ranch-published.jpg"
          alt="A one-story ranch-style house exterior with a long, low roofline, similar in spirit to the Ranch Estate floor plan."
        />
        <figcaption><CaseTerms caseId="house-plans" text={"Ranch-style exterior, similar in spirit to the Ranch Estate floor plan. Context — not a plan pick. Add the two floors for the Ranch heated total."} /></figcaption>
      </figure>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="house-plans" text={"Floor"} /></th>
              <th><CaseTerms caseId="house-plans" text={"Heated area"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"1st floor"} /></td>
              <td><CaseTerms caseId="house-plans" text={"3,722 sq. ft."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"2nd floor"} /></td>
              <td><CaseTerms caseId="house-plans" text={"772 sq. ft."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Total heated"} /></td>
              <td><CaseTerms caseId="house-plans" text={"Add the two floors"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="house-plans" text="Unheated areas — front porch, covered veranda, and attic — do not count." /></p>
      <h3><CaseTerms caseId="house-plans" text="Appendix C — Modeling assumptions" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="house-plans"
          text={`The lender approved a $${p.loan_amount.toLocaleString("en-US")} loan that covers no more than 90% of total project cost. The true spending ceiling is the whole that loan is 90% of — find it before comparing tiers. Build and amenities share that ceiling.`}
        />
      </p>
      <h3><CaseTerms caseId="house-plans" text="Appendix D — Finish tiers" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="house-plans" text={"Finish tiers"} /></th>
              <th><CaseTerms caseId="house-plans" text={"Price / sq. ft."} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Standard"} /></td>
              <td>${p.tier_standard.toFixed(2)}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Plus"} /></td>
              <td>${p.tier_plus.toFixed(2)}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Luxury"} /></td>
              <td>${p.tier_luxury.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="house-plans" text="Appendix D — Amenities" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="house-plans" text={"Amenity"} /></th>
              <th><CaseTerms caseId="house-plans" text={"Cost"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Pool"} /></td>
              <td>${p.amenity_pool.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Home Theater"} /></td>
              <td>${p.amenity_home_theater.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Landscaping"} /></td>
              <td>${p.amenity_landscaping.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Detached Shop"} /></td>
              <td>${p.amenity_detached_shop.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Putting Green"} /></td>
              <td>${p.amenity_putting_green.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Sport Court"} /></td>
              <td>${p.amenity_sport_court.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Custom Driveway Gate"} /></td>
              <td>${p.amenity_custom_gate.toLocaleString("en-US")}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="house-plans" text={"Outdoor Kitchen"} /></td>
              <td>${p.amenity_outdoor_kitchen.toLocaleString("en-US")}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.photoGrid}>
        <figure className={styles.figure}>
          <img
            src="/images/house-plans/sears-published.jpg"
            alt="A 1908 Sears, Roebuck and Co. mail-order house catalog illustration, an early example of standardized house plans."
          />
          <figcaption><CaseTerms caseId="house-plans" text={"A 1908 Sears, Roebuck and Co. mail-order house catalog illustration, an early example of standardized house plans. Context — not a floor-plan pick."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img src="/images/house-plans/floor-plans.jpg" alt="House floor-plan drawings on paper" />
          <figcaption><CaseTerms caseId="house-plans" text={"Floor-plan drawings. Context for reading heated versus unheated rooms — not a plan pick."} /></figcaption>
        </figure>
        {HOUSE_PLANS_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="house-plans" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="house-plans" text="Appendix E — Sources" /></h3>
      <ul>
        {HOUSE_PLANS_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="house-plans" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="house-plans" text={source.note} />
          </li>
        ))}
        <li>
          <a
            href="https://www.nahb.org/news-and-economics/housing-economics-plus/special-studies/special-studies-pages/cost-of-constructing-a-home-in-2024"
            target="_blank"
            rel="noreferrer"
          >
            NAHB — Cost of constructing a home, 2024
          </a>
        </li>
        <li>
          <a
            href="https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-fractions-decimals/cc-7th-percent-word-problems/v/another-percent-word-problem"
            target="_blank"
            rel="noreferrer"
          >
            Khan Academy — Percent word problem
          </a>{" "}
          — finding a whole from a part and a <CaseTerms caseId="house-plans" text="percent" />.
        </li>
        <li>
          [S2]{" "}
          <a
            href="https://realestate.usnews.com/real-estate/articles/how-to-measure-the-square-footage-of-your-house"
            target="_blank"
            rel="noreferrer"
          >
            U.S. News — How to measure square footage
          </a>{" "}
          — heated versus unheated space. Not a <CaseTerms caseId="house-plans" text="floor-plan" /> pick.
        </li>
      </ul>
          <CaseTermGlossary caseId="house-plans" />
    </section>
  );
}
