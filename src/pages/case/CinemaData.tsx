import { CINEMA_PARAMS } from "../../cases/cinema/model";
import { CINEMA_IMAGES, CINEMA_SOURCES } from "../../data/cinemaCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

export function CinemaData() {
  const p = CINEMA_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="cinema" text="Appendix A contracts, Appendix B attendance and concession bands, Appendix C seating, and Appendix D modeling rules. This tab does not name a house assignment and does not print weekend revenue." /></p>
      <h3><CaseTerms caseId="cinema" text="Appendix A — Movies and distribution contracts" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="cinema" text={"Movie title"} /></th>
              <th><CaseTerms caseId="cinema" text={"Date of first showing"} /></th>
              <th><CaseTerms caseId="cinema" text={"Running time (min)"} /></th>
              <th><CaseTerms caseId="cinema" text={"Min daily showings"} /></th>
              <th><CaseTerms caseId="cinema" text={"Cost per showing"} /></th>
              <th><CaseTerms caseId="cinema" text={"Audience review"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="cinema" text={"The Revengers (PG-13)"} /></td>
              <td><CaseTerms caseId="cinema" text={"Thursday (opening day)"} /></td>
              <td>164</td>
              <td>{p.revengers_min_daily_showings}</td>
              <td>${p.revengers_cost_per_showing.toFixed(2)}</td>
              <td>9.6 / 10</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"The Light Knight (PG-13)"} /></td>
              <td><CaseTerms caseId="cinema" text={"3 weeks before opening"} /></td>
              <td>107</td>
              <td>1</td>
              <td>$185.00</td>
              <td>6.8 / 10</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Planet Wars (R)"} /></td>
              <td><CaseTerms caseId="cinema" text={"4 weeks before opening"} /></td>
              <td>124</td>
              <td>3</td>
              <td>$110.00</td>
              <td>8.3 / 10</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Lizzie And The Last Unicorn (PG)"} /></td>
              <td><CaseTerms caseId="cinema" text={"Thursday (opening day)"} /></td>
              <td>118</td>
              <td>{p.lizzie_min_daily_showings}</td>
              <td>${p.lizzie_cost_per_showing.toFixed(2)}</td>
              <td>8.4 / 10</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"The Noise Of Music (G)"} /></td>
              <td><CaseTerms caseId="cinema" text={"3 weeks before opening"} /></td>
              <td>118</td>
              <td>2</td>
              <td>$145.00</td>
              <td>5.6 / 10</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"The Lord Of The Bracelets (R)"} /></td>
              <td><CaseTerms caseId="cinema" text={"4 weeks before opening"} /></td>
              <td>142</td>
              <td>1</td>
              <td>$190.00</td>
              <td>7.9 / 10</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="cinema" text="Contract cadence: The Revengers must have a showtime starting somewhere in the complex at least every 90 minutes; Lizzie And The Last Unicorn at least every 60 minutes. Each film&apos;s review score falls by an average of 0.75 per week after its first showing. That score is not needed for D1–D5." /></p>
      <h3><CaseTerms caseId="cinema" text="Appendix B — Tickets and attendance" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="cinema"
          text={`Matinee tickets are $${p.matinee_price.toFixed(2)} before 4:00 PM; otherwise $${p.standard_price.toFixed(2)}. Concession bands use a representative mean of each range.`}
        />
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="cinema" text={"Showtime start"} /></th>
              <th><CaseTerms caseId="cinema" text={"Mon–Thu"} /></th>
              <th><CaseTerms caseId="cinema" text={"Friday"} /></th>
              <th><CaseTerms caseId="cinema" text={"Sat–Sun"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="cinema" text={"10:30 AM – 12:30 PM"} /></td>
              <td>15%</td>
              <td>20%</td>
              <td>45%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"12:30 PM – 4:00 PM"} /></td>
              <td>35%</td>
              <td>55%</td>
              <td>65%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"4:00 PM – 6:30 PM"} /></td>
              <td>45%</td>
              <td>80%</td>
              <td>90%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"6:30 PM – 8:30 PM"} /></td>
              <td>70%</td>
              <td>95%</td>
              <td>97%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"8:30 PM – 12:00 AM"} /></td>
              <td>55%</td>
              <td>75%</td>
              <td>85%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="cinema" text="Appendix B — Concessions, of every 100 ticket holders" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="cinema" text={"Group"} /></th>
              <th><CaseTerms caseId="cinema" text={"Share of ticket holders"} /></th>
              <th><CaseTerms caseId="cinema" text={"Amount spent on concessions"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Top spenders"} /></td>
              <td>2%</td>
              <td><CaseTerms caseId="cinema" text={"more than $40.00"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"High spenders"} /></td>
              <td>5%</td>
              <td>$30.00 – $45.00</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Mid spenders"} /></td>
              <td>51%</td>
              <td>$12.00 – $30.00</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Low spenders"} /></td>
              <td>27%</td>
              <td>$4.00 – $12.00</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Non-spenders"} /></td>
              <td>15%</td>
              <td>$0.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="cinema" text="70% of all concession sales happen within 10 minutes of a movie&apos;s start time." /></p>
      <h3><CaseTerms caseId="cinema" text="Appendix B — Turnaround" /></h3>
      <p className={styles.lede}><CaseTerms caseId="cinema" text="Employees need at least 5 seconds per seat, after a movie ends, to clean a theater before it can be reopened. Majesty Cinemas opens each theater&apos;s doors 15 minutes before its scheduled showtime — that 15-minute window cannot overlap with cleaning." /></p>
      <h3><CaseTerms caseId="cinema" text="Appendix C — The theater complex" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="cinema" text={"Theater"} /></th>
              <th><CaseTerms caseId="cinema" text={"Count"} /></th>
              <th><CaseTerms caseId="cinema" text={"Seats"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Large"} /></td>
              <td>1</td>
              <td>{p.large_seats}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="cinema" text={"Smaller"} /></td>
              <td>7</td>
              <td>{p.small_seats} each</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="cinema" text="Earliest showtime start is 10:30 AM. Every theater must be fully emptied and cleaned by 1:45 AM." /></p>
      <h3><CaseTerms caseId="cinema" text="Appendix D — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="cinema" text={"D-1. Five candidate showtimes per day, for revenue estimation. Each attendance window is one candidate slot."} /></li>
        <li><CaseTerms caseId="cinema" text={"D-2. A showing that starts before 4:00 PM uses the $7.75 matinee price; otherwise $11.50."} /></li>
        <li><CaseTerms caseId="cinema" text={"D-3. Attendance capacity is the same for every movie."} /></li>
        <li><CaseTerms caseId="cinema" text={"D-4. Concession spending uses the midpoint of each range ($37.50, $21.00, $8.00). The top group uses $50.00."} /></li>
        <li><CaseTerms caseId="cinema" text={"D-5. Showings run at the contractual minimum, not more."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        <figure className={styles.figure}>
          <img
            src="/images/cinema/rio-theatre-published.jpg"
            alt="The box office and entrance of the Rio Theatre, a single-screen movie theater in Santa Cruz, California"
          />
          <figcaption><CaseTerms caseId="cinema" text={"The box office at the Rio Theatre, Santa Cruz, CA — where a manager like Emily prices and sells every showtime. Photo: Mutante / Wikimedia Commons, CC BY-SA 4.0. Context — not a house assignment."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img
            src="/images/cinema/imax-published.jpg"
            alt="A large movie theater auditorium with rows of empty seats facing an IMAX screen"
          />
          <figcaption><CaseTerms caseId="cinema" text={"Inside a large-format auditorium — the kind of \"big room\" that only fits one headline movie at a time. Photo: Premeditated / Wikimedia Commons, CC BY-SA 4.0. Context — not a house assignment."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img
            src="/images/cinema/grauman-published.jpg"
            alt="Exterior of Grauman's Chinese Theatre in Hollywood, a historic movie palace"
          />
          <figcaption><CaseTerms caseId="cinema" text={"Grauman's Chinese Theatre, Hollywood — a movie palace built around the same idea Majesty Cinemas is wrestling with: a theater's biggest room is its most valuable. Context — not a house assignment."} /></figcaption>
        </figure>
        {CINEMA_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="cinema" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="cinema" text="Appendix F — Sources" /></h3>
      <ul>
        {CINEMA_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="cinema" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="cinema" text={source.note} />
          </li>
        ))}
        <li>
          <CaseSourceLink caseId="cinema" text="How is a cinema&apos;s box office income distributed?" href="https://stephenfollows.com/p/how-a-cinemas-box-office-income-is-distributed" />
        </li>
        <li>
          <CaseSourceLink
            caseId="cinema"
            text="NPR — Why blockbusters and flops cost the same at the box office"
            href="https://www.npr.org/2014/07/15/331751328/why-blockbusters-and-flops-cost-the-same-at-the-box-office"
          />
        </li>
        <li>
          [S2]{" "}
          <CaseSourceLink caseId="cinema" text="Cinema United (Wikipedia)" href="https://en.wikipedia.org/wiki/Cinema_United" />{" "}
          — theater-owner trade group. Not a weekend profit.
        </li>
        <li>
          <CaseSourceLink caseId="cinema" text="Film scheduling and showtime staggering (arXiv)" href="https://ar5iv.labs.arxiv.org/html/1911.10153" />
        </li>
      </ul>
          <CaseTermGlossary caseId="cinema" />
    </section>
  );
}
