import { FAMILY_TRIP_PARAMS } from "../../cases/family-trip/model";
import { FAMILY_TRIP_IMAGES, FAMILY_TRIP_SOURCES } from "../../data/familyTripCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

const FARES_2024 = [
  ["Fri Nov 1", "Fri", "$69"],
  ["Fri Nov 8", "Fri", "$89"],
  ["Fri Nov 15", "Fri", "$106"],
  ["Fri Nov 22", "Fri", "$128"],
  ["Fri Dec 20", "Fri", "$237"],
  ["Sat Dec 21", "Sat", "$237"],
  ["Fri Dec 27", "Fri", "$237"],
  ["Mon Dec 30", "Mon", "$178"],
  ["Fri Jan 3", "Fri", "$81"],
] as const;

const HOTELS = [
  ["Residence Inn by Marriott Las Vegas Hughes Center", "East of the Strip", "$87"],
  ["Hawthorn Suites by Wyndham Las Vegas/Henderson", "Henderson", "$84"],
  ["Hampton Inn Las Vegas-Tropicana", "Las Vegas South", "$101"],
  ["3-Star Hotel (Express Deal, McCarran Airport area)", "Near LAS airport", "$123"],
] as const;

const CALENDAR = [
  ["Sat 19", "free (weekend)", "Fri 1", "given holiday (New Year's Day)"],
  ["Sun 20", "free (weekend)", "Sat 2", "free (weekend)"],
  ["Mon 21", "needs a vacation day", "Sun 3", "free (weekend)"],
  ["Tue 22", "needs a vacation day", "", ""],
  ["Wed 23", "needs a vacation day", "", ""],
  ["Thu 24", "given holiday (Christmas Eve)", "", ""],
  ["Fri 25", "given holiday (Christmas Day)", "", ""],
  ["Sat 26", "free (weekend)", "", ""],
  ["Sun 27", "free (weekend)", "", ""],
  ["Mon 28", "needs a vacation day", "", ""],
  ["Tue 29", "needs a vacation day", "", ""],
  ["Wed 30", "ordinary work day", "", ""],
  ["Thu 31", "ordinary work day", "", ""],
] as const;

export function FamilyTripData() {
  const p = FAMILY_TRIP_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="family-trip" text="Route legs, Odyssey specs, Allegiant fares, TSA fee, lap-child rule, hotel comparables, calendar, and the $2,500 budget. No cheaper option is printed, and paying-passenger count is left for you to work out." /></p>
      <h3><CaseTerms caseId="family-trip" text="Party" /></h3>
      <p className={styles.lede}><CaseTerms caseId="family-trip" text="Tom and Patricia (adults), Ronaldo (7), Cedric (5), Ethan (20 months), and Suzanna (2 months). Six travelers." /></p>
      <h3><CaseTerms caseId="family-trip" text="Appendix A — Driving route: Boise, ID to Gilbert, AZ" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="family-trip" text={"Leg"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Distance"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Drive time"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"Boise, ID → Las Vegas, NV"} /></td>
              <td><CaseTerms caseId="family-trip" text={"624 mi"} /></td>
              <td><CaseTerms caseId="family-trip" text={"9 h 34 min"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"Las Vegas, NV → Gilbert, AZ"} /></td>
              <td><CaseTerms caseId="family-trip" text={"320 mi"} /></td>
              <td><CaseTerms caseId="family-trip" text={"4 h 55 min"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        <CaseTerms caseId="family-trip" text="Round-trip" /> miles used for fuel and the{" "}
        <CaseTerms caseId="family-trip" text="IRS" /> basis: {p.roundtrip_miles.toLocaleString()}. An{" "}
        <CaseTerms caseId="family-trip" text="OSRM" /> cross-check returned 937 mi one way, 0.7% under the{" "}
        <CaseTerms caseId="family-trip" text="aggregator" />; this case uses the{" "}
        <CaseTerms caseId="family-trip" text="aggregator" /> legs.
      </p>
      <figure className={styles.figure}>
        <svg viewBox="0 0 520 180" role="img" aria-label="Route map sketch: Boise, Las Vegas and Gilbert, with a dashed flight line from Boise to Phoenix-Mesa Gateway">
          <rect width="520" height="180" fill="#f8fafc" />
          <circle cx="70" cy="40" r="7" fill="#4338ca" />
          <text x="84" y="44" fontSize="12" fill="#1e1b4b">
            Boise, ID
          </text>
          <circle cx="250" cy="110" r="7" fill="#4338ca" />
          <text x="264" y="114" fontSize="12" fill="#1e1b4b">
            Las Vegas, NV
          </text>
          <circle cx="430" cy="140" r="7" fill="#4338ca" />
          <text x="360" y="164" fontSize="12" fill="#1e1b4b">
            Gilbert, AZ
          </text>
          <line x1="76" y1="46" x2="244" y2="104" stroke="#334155" strokeWidth="2" />
          <text x="130" y="68" fontSize="11" fill="#475569">
            624 mi
          </text>
          <line x1="257" y1="114" x2="424" y2="136" stroke="#334155" strokeWidth="2" />
          <text x="320" y="118" fontSize="11" fill="#475569">
            320 mi
          </text>
          <circle cx="455" cy="70" r="6" fill="#0f766e" />
          <text x="360" y="62" fontSize="12" fill="#115e59">
            Phoenix-Mesa Gateway
          </text>
          <line x1="76" y1="42" x2="448" y2="68" stroke="#0f766e" strokeWidth="2" strokeDasharray="6 4" />
        </svg>
        <figcaption><CaseTerms caseId="family-trip" text={"Route map sketch: Boise, Las Vegas and Gilbert, with a dashed flight line from Boise to Phoenix-Mesa Gateway. Distances are the Appendix A legs — not a cash total."} /></figcaption>
      </figure>
      <h3><CaseTerms caseId="family-trip" text="Appendix B — The family&apos;s vehicle: 2014 Honda Odyssey" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="family-trip" text={"Spec"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"Seats"} /></td>
              <td>8</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"Cargo rack"} /></td>
              <td><CaseTerms caseId="family-trip" text={"Yes"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"EPA city mileage"} /></td>
              <td><CaseTerms caseId="family-trip" text={"19 mpg"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"EPA highway mileage"} /></td>
              <td>
                {p.mpg_highway} <CaseTerms caseId="family-trip" text="mpg" />
              </td>
            </tr>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"EPA combined mileage"} /></td>
              <td><CaseTerms caseId="family-trip" text={"22 mpg"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="family-trip" text="Appendix C — Allegiant Air, Boise ↔ Phoenix-Mesa Gateway" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="family-trip"
          text={`Lowest one-way fares listed on 2026-11-01: Fri Dec 4 $54; Mon Dec 7 $57; Fri Dec 11 $69; Mon Dec 14 $54; Mon Jan 11, 2027 $51. Scheduled nonstop flight time is about 2 h 18 min each way. Holiday-week fares are priced by MA1 at $${p.fare_per_leg_usd} per passenger per one-way flight.`}
        />
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="family-trip" text={"Departure date (2024–25)"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Day"} /></th>
              <th><CaseTerms caseId="family-trip" text={"One-way fare (round-trip purchase)"} /></th>
            </tr>
          </thead>
          <tbody>
            {FARES_2024.map((row) => (
              <tr key={row[0]}>
                <td>
                  <CaseTerms caseId="family-trip" text={row[0]} />
                </td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="family-trip" text="Appendix D — Allegiant fees and the lap-child policy" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="family-trip"
          text={`Federal September 11th Security Fee: $5.60 per one-way flight, capped at $${p.tsa_fee_roundtrip_usd.toFixed(2)} per round trip, per passenger.`}
        />
      </p>
      <p className={styles.lede}><CaseTerms caseId="family-trip" text={'Every passenger gets one free personal item (max 8" × 14" × 18"). A carry-on and checked bags cost extra; Allegiant does not publish one fixed number. MA3 prices bag fees at $0.'} /></p>
      <p className={styles.lede}><CaseTerms caseId="family-trip" text="A child under 24 months can ride as a lap child on an adult&apos;s lap, but Allegiant allows only one lap child per row. Two lap children need two different adults sitting in different rows. This case treats a lap child as carrying no fare of its own (MA1). Work out how many of the six need a paid ticket." /></p>
      <h3><CaseTerms caseId="family-trip" text="Appendix E — Las Vegas overnight" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="family-trip" text={"Hotel"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Area"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Nightly rate (2024, as captured)"} /></th>
            </tr>
          </thead>
          <tbody>
            {HOTELS.map((row) => (
              <tr key={row[0]}>
                <td>
                  <CaseTerms caseId="family-trip" text={row[0]} />
                </td>
                <td>
                  <CaseTerms caseId="family-trip" text={row[1]} />
                </td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        <CaseTerms
          caseId="family-trip"
          text={`LVCVA 2025 average daily room rate: $183.52 across Clark County. A family of six exceeds standard occupancy. MA2 prices $${p.hotel_rate_per_night_usd} per room per night, ${p.hotel_rooms} rooms, ${p.hotel_nights} nights.`}
        />
      </p>
      <h3><CaseTerms caseId="family-trip" text="Appendix F — Gas prices and mileage basis" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="family-trip" text={"Figure"} /></th>
              <th><CaseTerms caseId="family-trip" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="family-trip" text={"AAA national average, regular unleaded"} /></td>
              <td>${p.gas_price_per_gal_usd.toFixed(2)}/gal</td>
            </tr>
            <tr>
              <td>
                <CaseTerms caseId="family-trip" text="IRS mileage rate" />
              </td>
              <td>${p.irs_mileage_rate_usd.toFixed(2)} per mile</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="family-trip" text="Appendix G — The calendar: December 2026 – January 2027" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="family-trip" text={"Dec 2026"} /></th>
              <th></th>
              <th><CaseTerms caseId="family-trip" text={"Jan 2027"} /></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {CALENDAR.map((row) => (
              <tr key={row[0]}>
                <td>
                  <CaseTerms caseId="family-trip" text={row[0]} />
                </td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="family-trip" text="Tom has exactly 5 vacation days. Both options start on Sat Dec 19 and end home on Tue Dec 29. Driving takes two days each way, sleeping in Las Vegas out and back. Flying takes one day each way. A night in Gilbert is a night the family sleeps in Gilbert." /></p>
      <h3><CaseTerms caseId="family-trip" text="Appendix H — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="family-trip" text={"MA1 — $237 per passenger per one-way flight; a lap child carries no fare of its own."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA2 — Las Vegas hotel $80 per room per night, 2 rooms, 2 nights."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA3 — $0 in bag fees; personal items only."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA4 — $4.17 per gallon and the Odyssey's EPA highway rating, 27 mpg."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA5 — Trip window Sat Dec 19 – Tue Dec 29, 2026."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA6 — Flight time 2 h 18 min each way, wheels-up to wheels-down."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA7 — Gallons to 2 decimals, then price fuel from that rounded figure; money to the cent."} /></li>
        <li><CaseTerms caseId="family-trip" text={"MA8 — Holiday budget $2,500 for travel and gifts together."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        {FAMILY_TRIP_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="family-trip" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="family-trip" text="Sources" /></h3>
      <ul>
        {FAMILY_TRIP_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="family-trip" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="family-trip" text={source.note} />
          </li>
        ))}
        <li>
          [S2]{" "}
          <CaseSourceLink caseId="family-trip" text="fueleconomy.gov" href="https://www.fueleconomy.gov/" />{" "}
          — <CaseTerms caseId="family-trip" text="EPA" /> rating for the 2014 Honda Odyssey.
        </li>
        <li>
          [S6]{" "}
          <CaseSourceLink caseId="family-trip" text="TSA — Security fees" href="https://www.tsa.gov/for-industry/security-fees" />{" "}
          — $5.60 <CaseTerms caseId="family-trip" text="one-way" /> / $11.20 <CaseTerms caseId="family-trip" text="round trip" /> per passenger.
        </li>
        <li>
          [S8]{" "}
          <CaseSourceLink caseId="family-trip" text="Allegiant — Traveling with Children" href="https://www.allegiantair.com/traveling-with-children" />{" "}
          — one <CaseTerms caseId="family-trip" text="lap child" /> per row.
        </li>
        <li>
          [S11]{" "}
          <CaseSourceLink caseId="family-trip" text="AAA Gas Prices" href="https://gasprices.aaa.com/" />{" "}
          — national average used as $4.17.
        </li>
      </ul>
          <CaseTermGlossary caseId="family-trip" />
    </section>
  );
}
