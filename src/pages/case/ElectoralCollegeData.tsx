import { CONTESTED, ELECTORAL_PARAMS } from "../../cases/electoral-college/model";
import {
  ELECTORAL_COLLEGE_IMAGES,
  ELECTORAL_COLLEGE_SOURCES,
} from "../../data/electoralCollegeCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

const LOCKED_PEAKEN = [
  ["Connecticut", 7],
  ["Delaware", 3],
  ["Washington DC", 3],
  ["Hawaii", 4],
  ["Maine", 4],
  ["New Jersey", 14],
  ["Oregon", 8],
  ["Rhode Island", 4],
  ["Vermont", 3],
] as const;

const LOCKED_FARNSWORTH = [
  ["Utah", 6],
  ["South Carolina", 9],
  ["Mississippi", 6],
  ["Louisiana", 8],
  ["Alabama", 9],
] as const;

const DEMO_HEADERS = [
  "Total",
  "Male",
  "Female",
  "White",
  "Black",
  "Hispanic",
  "18-29",
  "30-44",
  "45-64",
  "65+",
  "<$50K",
  "$50K-$100K",
  ">$100K",
];

const DEMO_ROWS = [
  ["Farnsworth", "35%", "34%", "37%", "49%", "23%", "38%", "37%", "36%", "35%", "53%", "31%", "36%", "45%"],
  ["Peaken", "48%", "50%", "46%", "55%", "23%", "36%", "36%", "51%", "51%", "53%", "48%", "51%", "43%"],
  ["Not sure", "17%", "16%", "18%", "12%", "28%", "26%", "27%", "16%", "15%", "12%", "21%", "14%", "11%"],
];

export function ElectoralCollegeData() {
  const p = ELECTORAL_PARAMS;
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="electoral-college" text="Appendix A threshold, Appendix B locked states, Appendix C contested polling, Appendix D demographics, and Appendix E travel mechanics. No strategy winner is printed." /></p>
      <h3><CaseTerms caseId="electoral-college" text="Appendix A — The Electoral College threshold" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="electoral-college" text={"Figure"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Total electoral votes, all 50 states + DC"} /></td>
              <td>538</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Electoral votes needed to win the presidency"} /></td>
              <td>270</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        Resources:{" "}
        <CaseSourceLink caseId="electoral-college" text="How the Electoral College Works" href="https://youtu.be/OUS9mM8Xbbw" />{" "}
        (CGP Grey) and{" "}
        <CaseSourceLink caseId="electoral-college" text="What Is the Electoral College?" href="https://www.archives.gov/electoral-college/about" />
        .
      </p>
      <h3><CaseTerms caseId="electoral-college" text="Appendix B — Already-decided states" /></h3>
      <p className={styles.lede}><CaseTerms caseId="electoral-college" text="Each state below polled above 90% for its listed candidate on November 1." /></p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="electoral-college" text={"Locked for Peaken"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Electoral votes"} /></th>
            </tr>
          </thead>
          <tbody>
            {LOCKED_PEAKEN.map(([state, ev]) => (
              <tr key={state}>
                <td><CaseTerms caseId="electoral-college" text={state} /></td>
                <td>{ev}</td>
              </tr>
            ))}
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Subtotal"} /></td>
              <td>50</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="electoral-college" text={"Locked for Farnsworth"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Electoral votes"} /></th>
            </tr>
          </thead>
          <tbody>
            {LOCKED_FARNSWORTH.map(([state, ev]) => (
              <tr key={state}>
                <td>{state}</td>
                <td>{ev}</td>
              </tr>
            ))}
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Subtotal"} /></td>
              <td>38</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="electoral-college" text="Appendix C — Contested-state polling (November 1 poll)" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="electoral-college" text={"State"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"EV"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Peaken %"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Farnsworth %"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Undecided %"} /></th>
            </tr>
          </thead>
          <tbody>
            {CONTESTED.map((row) => (
              <tr key={row[0]}>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
                <td>{row[4]}</td>
              </tr>
            ))}
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"National"} /></td>
              <td>—</td>
              <td>42</td>
              <td>42</td>
              <td>16</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="electoral-college" text="Nebraska is treated as winner-take-all for this case. Polling figures are the original case&apos;s scenario data for a fictional 2044 election." /></p>
      <details className={styles.details}>
        <summary>
          <CaseTerms
            caseId="electoral-college"
            text="Optional reference — published D4 cost-efficiency table for all 37 contested states"
          />
        </summary>
        <div className={styles.inner}>
          <p className={styles.lede}>
            <CaseTerms
              caseId="electoral-college"
              text="The published case compares cost to flip, cost per electoral vote, and cost per percentage point on every contested state. This outline is optional reference. The notebook method check works three sample states and does not require every cell. Computed costs are not printed here."
            />
          </p>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th><CaseTerms caseId="electoral-college" text={"State"} /></th>
                  <th><CaseTerms caseId="electoral-college" text={"EV"} /></th>
                  <th><CaseTerms caseId="electoral-college" text={"Half-days"} /></th>
                  <th><CaseTerms caseId="electoral-college" text={"Cost to flip ($)"} /></th>
                  <th><CaseTerms caseId="electoral-college" text={"Cost per EV ($)"} /></th>
                  <th><CaseTerms caseId="electoral-college" text={"Cost per point ($)"} /></th>
                </tr>
              </thead>
              <tbody>
                {CONTESTED.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>
      <h3><CaseTerms caseId="electoral-college" text="Appendix D — National demographic polling (November 1 poll)" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              {DEMO_HEADERS.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DEMO_ROWS.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={`${row[0]}-${i}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.lede}>
        State demographic makeup:{" "}
        <CaseSourceLink caseId="electoral-college" text="U.S. Census Bureau QuickFacts" href="https://www.census.gov/quickfacts/fact/table/US" />
        . Appendix D&apos;s White column does not reconcile to 100% in the source transcription (MA4).
      </p>
      <h3><CaseTerms caseId="electoral-college" text="Appendix E — Campaign budget and travel mechanics" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="electoral-college" text={"Figure"} /></th>
              <th><CaseTerms caseId="electoral-college" text={"Value"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Total campaign funds remaining, final week"} /></td>
              <td>$19,000,000</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Already committed to advertising, final week"} /></td>
              <td>$16,000,000</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Remaining travel budget"} /></td>
              <td>${p.budget.toLocaleString()}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Days left to campaign"} /></td>
              <td>6</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Flat travel setup cost, per state visited"} /></td>
              <td>${p.flat_fee.toLocaleString()}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Cost per half-day visit"} /></td>
              <td>${p.half_day_cost.toLocaleString()}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="electoral-college" text={"Cost per full-day visit"} /></td>
              <td>$400,000</td>
            </tr>
            <tr>
              <td>
                <CaseTerms caseId="electoral-college" text="Undecided-voter swing rate per half-day visit" />
              </td>
              <td>
                {p.swing_rate} <CaseTerms caseId="electoral-college" text="percentage points" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="electoral-college" text="Each of the 6 remaining days can be one full-day visit to a single state, or two half-day visits to two different states. The flat per-state travel cost applies once per state visited. A visit can only move undecided voters." /></p>
      <h3><CaseTerms caseId="electoral-college" text="Appendix B note — Indiana correction" /></h3>
      <p className={styles.lede}>
        <CaseTerms
          caseId="electoral-college"
          text={`The twist moves ${p.indiana_twist_delta} points of Indiana's previously counted undecided voters. Recompute from the poll table; this line is not a new flight order.`}
        />
      </p>
      <h3><CaseTerms caseId="electoral-college" text="Appendix F — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="electoral-college" text={"MA1 — $19,000,000 remaining; $16,000,000 committed to advertising; $3,000,000 remaining for travel."} /></li>
        <li><CaseTerms caseId="electoral-college" text={"MA2 — Flat $500,000 per state; $200,000 per half day; $400,000 per full day."} /></li>
        <li><CaseTerms caseId="electoral-college" text={"MA3 — 2 percentage points of a state's undecided pool shift to Peaken per half-day visit."} /></li>
        <li><CaseTerms caseId="electoral-college" text={"MA4 — Appendix C and Appendix D poll numbers are scenario data, not real polls."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        {ELECTORAL_COLLEGE_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="electoral-college" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="electoral-college" text="Appendix G — Sources" /></h3>
      <ul>
        {ELECTORAL_COLLEGE_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="electoral-college" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="electoral-college" text={source.note} />
          </li>
        ))}
        <li>
          [S1]{" "}
          <CaseSourceLink caseId="electoral-college" text="National Archives — Distribution of Electoral Votes" href="https://www.archives.gov/electoral-college/allocation" />{" "}
          — 538 total, 270 to win, per-state counts.
        </li>
        <li>
          [S5]{" "}
          <a
            href="https://www.nbcnews.com/politics/2024-election/kamala-harris-campaign-spent-277-million-final-weeks-rcna182923"
            target="_blank"
            rel="noreferrer"
          >
            NBC News — campaign spending in the final weeks
          </a>{" "}
          — order-of-magnitude grounding for MA1.
        </li>
        <li>
          [S6]{" "}
          <a
            href="https://www.wpr.org/news/presidential-candidate-visits-rarely-gain-votes"
            target="_blank"
            rel="noreferrer"
          >
            Wisconsin Public Radio — Presidential candidate visits rarely gain votes
          </a>{" "}
          — persuasion research behind MA3.
        </li>
      </ul>
          <CaseTermGlossary caseId="electoral-college" />
    </section>
  );
}
