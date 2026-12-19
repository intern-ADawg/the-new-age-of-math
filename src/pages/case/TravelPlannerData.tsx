import { TRAVEL_PLANNER_PARAMS } from "../../cases/travel-planner/model";
import {
  TRAVEL_PLANNER_IMAGES,
  TRAVEL_PLANNER_SOURCES,
} from "../../data/travelPlannerCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

export function TravelPlannerData() {
  const p = TRAVEL_PLANNER_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="travel-planner" text="Appendix A family notes, Appendix B itinerary skeletons, Appendix C ticket prices, and Appendix D hotel rates. Family list totals are left for you to build from the age prices. This tab does not name a cheaper itinerary." /></p>
      <h3><CaseTerms caseId="travel-planner" text="Appendix A — The Betteridge family" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="travel-planner" text={"Person"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Age"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"What matters for this trip"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"James"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"adult"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Loves adventure and travel; prefers minimal daily structure; visited Disneyland as a child and Universal Studios Hollywood once as an adult (2018)."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Elizabeth"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"adult"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Taken to Disneyland for her 16th birthday; prefers minimal daily structure; needs a quiet workspace for at most an hour a day."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Cassy"} /></td>
              <td>10</td>
              <td><CaseTerms caseId="travel-planner" text={"Has read the first 5 Harry Potter books with her mom; has talked about the Wizarding World for over 2 years; also loves Lego, Disney movies, and animals."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Maria"} /></td>
              <td>8</td>
              <td><CaseTerms caseId="travel-planner" text={"Loves Harry Potter (book 1), Lego and Ninjago, princess movies, and animals — the zoo is her favorite."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Jimmy Jr."} /></td>
              <td>6</td>
              <td><CaseTerms caseId="travel-planner" text={"Loves Lego, ninjas, pirates, and animals; gets nervous about new or scary things."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Henrietta"} /></td>
              <td>2</td>
              <td><CaseTerms caseId="travel-planner" text={"Naps daily from 2–4 pm; the family is bringing a stroller. Age 2 is free admission under the base plan."} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="travel-planner" text="The whole family has said they want a day at the beach during the trip." /></p>
      <h3><CaseTerms caseId="travel-planner" text="Appendix B — The two itinerary skeletons" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="travel-planner" text={"Day"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Plan A — Wizarding World (5 activity days)"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Plan B — Disney Classic (4 activity days)"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><CaseTerms caseId="travel-planner" text={"Universal Studios Hollywood (Wizarding World of Harry Potter)"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Disneyland"} /></td>
            </tr>
            <tr>
              <td>2</td>
              <td><CaseTerms caseId="travel-planner" text={"Universal Studios Hollywood"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Disneyland"} /></td>
            </tr>
            <tr>
              <td>3</td>
              <td><CaseTerms caseId="travel-planner" text={"Universal Studios Hollywood"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"LEGOLAND California"} /></td>
            </tr>
            <tr>
              <td>4</td>
              <td><CaseTerms caseId="travel-planner" text={"San Diego Zoo"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Beach day"} /></td>
            </tr>
            <tr>
              <td>5</td>
              <td><CaseTerms caseId="travel-planner" text={"Beach day"} /></td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="travel-planner" text="Both plans use the same single Southern California hotel base for every night of the stay. San Diego Zoo and LEGOLAND California are day trips from an Anaheim/LA-area hotel." /></p>
      <h3><CaseTerms caseId="travel-planner" text="Appendix C — Ticket prices and Gina&apos;s discount tiers" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="travel-planner"
          text="Discount tiers: 2% off any 1-day or 2-day pass; 6% off any pass covering 3 or more park-admission days. These are percents off list price."
        />
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="travel-planner" text={"Destination"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Adult (age 10+) list"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Child (age 3–9) list"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Pass length"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Discount tier"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Universal Studios Hollywood — 1-Day General Admission"} /></td>
              <td>$109.00</td>
              <td>$103.00</td>
              <td><CaseTerms caseId="travel-planner" text={"1 day each (×3 for Plan A)"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"6% (3+ cumulative admission days)"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"Disneyland — 2-Day, 1-Park ticket"} /></td>
              <td>$335.00</td>
              <td>$315.00</td>
              <td><CaseTerms caseId="travel-planner" text={"2 days"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"2% (2-day pass)"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"San Diego Zoo — 1-Day pass"} /></td>
              <td>$78.00</td>
              <td><CaseTerms caseId="travel-planner" text={"$68.00 (age 3–11)"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"1 day"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"2% (1-day pass)"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"LEGOLAND California — 1-Day ticket"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"$69.00 (age 3+, same price as adult)"} /></td>
              <td>$69.00</td>
              <td><CaseTerms caseId="travel-planner" text={"1 day"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"2% (1-day pass)"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        <CaseTerms
          caseId="travel-planner"
          text={`Children age 2 and under are admitted free at every destination. James, Elizabeth, and Cassy (10) price as adult at every destination; Maria (8) and Jimmy Jr. (6) price as child. Build each family list total from those age prices. The trip cap is $${p.budget_cap.toLocaleString("en-US")}.`}
        />
      </p>
      <h3><CaseTerms caseId="travel-planner" text="Appendix D — Hotel options" /></h3>
      <p className={styles.lede}>
        <CaseTerms caseId="travel-planner" text="Priceline" /> deal: {(p.hotel_discount * 100).toFixed(1)}% off the listed nightly rate.{" "}
        <CaseTerms caseId="travel-planner" text="Agency fee" />:{" "}
        {(p.agency_fee_pct * 100).toFixed(0)}% of the combined discounted hotel-and-ticket total.
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="travel-planner" text={"Plan"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Hotel"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Location"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Room"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Listed nightly rate"} /></th>
              <th><CaseTerms caseId="travel-planner" text={"Nights"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"A"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Hampton Inn & Suites Los Angeles/Burbank Airport"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Burbank, CA — about 20 minutes from Universal Studios Hollywood"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Standard room, 2 queen beds"} /></td>
              <td>${p.plan_a_hotel_rate.toFixed(2)}</td>
              <td>5</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="travel-planner" text={"B"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Anaheim Marriott Suites"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"Garden Grove, CA — about 1 mile from Disneyland"} /></td>
              <td><CaseTerms caseId="travel-planner" text={"One-bedroom executive suite"} /></td>
              <td>${p.plan_b_hotel_rate.toFixed(2)}</td>
              <td>4</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="travel-planner" text="Appendix E — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="travel-planner" text={"MA1 — Every destination treats age 2 (Henrietta) as free."} /></li>
        <li><CaseTerms caseId="travel-planner" text={"MA2 — Three separate Universal 1-Day tickets purchased together qualify for the 6% tier."} /></li>
        <li><CaseTerms caseId="travel-planner" text={"MA3 — Hotel nights equal the number of activity days: Plan A 5 nights, Plan B 4 nights."} /></li>
        <li><CaseTerms caseId="travel-planner" text={"MA4 — Anaheim Marriott Suites nightly rate is $210.00 for the divided executive suite."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        {TRAVEL_PLANNER_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="travel-planner" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="travel-planner" text="Appendix F — Sources" /></h3>
      <ul>
        {TRAVEL_PLANNER_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="travel-planner" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="travel-planner" text={source.note} />
          </li>
        ))}
        <li>
          [S2]{" "}
          <CaseSourceLink caseId="travel-planner" text="MickeyVisit — Disneyland ticket prices" href="https://mickeyvisit.com/disneyland-ticket-prices/" />
        </li>
        <li>
          [S3]{" "}
          <CaseSourceLink caseId="travel-planner" text="San Diego Zoo — Tickets" href="https://zoo.sandiegozoo.org/tickets" />{" "}
          — official 1-day pass prices. Not a trip total.
        </li>
        <li>
          [S4]{" "}
          <CaseSourceLink caseId="travel-planner" text="LEGOLAND California — Tickets" href="https://www.legoland.com/california/tickets-passes/tickets/" />{" "}
          — official 1-day starting price. Not a trip total.
        </li>
        <li>
          [S5]{" "}
          <a
            href="https://www.kayak.com/Burbank-Hotels-Hampton-Inn-Suites-Los-Angeles-Burbank-Airport.178589.ksp"
            target="_blank"
            rel="noreferrer"
          >
            KAYAK — Hampton Inn Burbank
          </a>
        </li>
        <li>
          [S6]{" "}
          <CaseSourceLink caseId="travel-planner" text="KAYAK — Anaheim Marriott Suites" href="https://www.kayak.com/Garden-Grove-Hotels-Anaheim-Marriott-Suites.60936.ksp" />
        </li>
      </ul>
          <CaseTermGlossary caseId="travel-planner" />
    </section>
  );
}
