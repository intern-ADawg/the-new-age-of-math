import { PAYROLL_2_0_PARAMS } from "../../cases/payroll-2-0/model";
import { BarChart } from "../../components/Charts";
import { PAYROLL_2_0_IMAGES, PAYROLL_2_0_SOURCES } from "../../data/payroll20Case";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

const HISTORY = [
  [2011, 52200, 23150, 21900, 7150],
  [2012, 81700, 30160, 53900, -2360],
  [2013, 174000, 45000, 102300, 26700],
  [2014, 258500, 83870, 124000, 50630],
  [2015, 238560, 112290, 137800, -11530],
  [2016, 284300, 82670, 147550, 54080],
  [2017, 261000, 98630, 208800, -46430],
  [2018, 275000, 82000, 199500, -6500],
  ["2019 (H1 actual)", 127000, 32500, 104390, -9890],
] as const;

function money(n: number) {
  const sign = n < 0 ? "−" : "";
  return `${sign}$${Math.abs(n).toLocaleString("en-US")}`;
}

function ProfitTrend() {
  const years = ["2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018"];
  const profits = [7150, -2360, 26700, 50630, -11530, 54080, -46430, -6500];
  const w = 640;
  const h = 280;
  const left = 64;
  const right = 16;
  const top = 16;
  const bottom = 40;
  const min = Math.min(...profits, 0);
  const max = Math.max(...profits, 0);
  const span = max - min || 1;
  const innerW = w - left - right;
  const innerH = h - top - bottom;
  const xAt = (i: number) => left + (i / (years.length - 1)) * innerW;
  const yAt = (v: number) => top + innerH - ((v - min) / span) * innerH;
  const pts = profits.map((v, i) => `${xAt(i)},${yAt(v)}`).join(" ");
  return (
    <figure className={styles.figure}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Grampoline profit 2011 through 2018">
        <line x1={left} y1={top} x2={left} y2={top + innerH} stroke="#5b6472" />
        <line x1={left} y1={yAt(0)} x2={w - right} y2={yAt(0)} stroke="#94a3b8" />
        <polyline points={pts} fill="none" stroke="#4338ca" strokeWidth="2.5" />
        {profits.map((v, i) => (
          <circle key={years[i]} cx={xAt(i)} cy={yAt(v)} r="4" fill="#4338ca" />
        ))}
        {years.map((year, i) => (
          <text key={year} x={xAt(i)} y={h - 16} textAnchor="middle" fontSize="11" fill="#475569">
            {year}
          </text>
        ))}
        <text x={left - 8} y={yAt(max) + 4} textAnchor="end" fontSize="10" fill="#475569">
          {money(max)}
        </text>
        <text x={left - 8} y={yAt(min) + 4} textAnchor="end" fontSize="10" fill="#475569">
          {money(min)}
        </text>
      </svg>
      <figcaption><CaseTerms caseId="payroll-2-0" text={"Appendix B profit by year, 2011–2018. Points are the published profit column. D5 asks you to draw a trend line from a linear equation — this plot does not extend a 2020 projection."} /></figcaption>
    </figure>
  );
}

export function Payroll20Data() {
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="payroll-2-0" text="Appendix A team notes, Appendix B financial history, and Appendix C remaining 2019 payroll. The five-employee remaining-pay pool total is left for you to add. This tab does not name a payroll path." /></p>
      <h3><CaseTerms caseId="payroll-2-0" text="Appendix A — Grampoline&apos;s team" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="payroll-2-0" text={"Person"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"Role note"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Francesca Molianari, 45"} /></td>
              <td><CaseTerms caseId="payroll-2-0" text={"Founder and owner. Started Grampoline in 2011. Has not taken a paycheck for the past month. Remaining pay is shown for reference only."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Martha, 56"} /></td>
              <td><CaseTerms caseId="payroll-2-0" text={"Hired 2012, first employee — accounting, supply chain, and customer orders. Formerly a school counselor for 22 years. Since December, primary caregiver for her 15-year-old niece."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Paul Chio, 48"} /></td>
              <td><CaseTerms caseId="payroll-2-0" text={"Hired 2013 to run sales after a 16-year sales career; helped nearly double revenue by 2015. Role expanded in 2016. Sales targets unmet for over a year. Supporting a daughter in college."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Christina Redding, 34"} /></td>
              <td><CaseTerms caseId="payroll-2-0" text={"Hired 2017 as a second sales rep, trained by Paul. By 2018 her sales accounted for 41% of new sales, compared with Paul's 17%. First full-time job."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Tiago Richman, 28"} /></td>
              <td><CaseTerms caseId="payroll-2-0" text={"Hired 2017 to redesign the core product line. Helped grow 2017 revenue. Became a father two months ago."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Irene Villalobos, 23"} /></td>
              <td><CaseTerms caseId="payroll-2-0" text={"Hired March 2019 as first social media manager. Sales rose versus the same months the year before. Carrying $54,000 in student loan debt."} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="payroll-2-0" text="Appendix B — Financial history, 2011–2019" /></h3>
      <p className={styles.lede}><CaseTerms caseId="payroll-2-0" text="All figures in whole U.S. dollars. 2019 is a partial year — actuals through the second quarter, before any payroll cut. Profit = Revenue − Expenses − Payroll." /></p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="payroll-2-0" text={"Year"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"Revenue"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"Expenses"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"Payroll"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"Profit"} /></th>
            </tr>
          </thead>
          <tbody>
            {HISTORY.map((row) => (
              <tr key={String(row[0])}>
                <td><CaseTerms caseId="payroll-2-0" text={String(row[0])} /></td>
                <td>{money(row[1])}</td>
                <td>{money(row[2])}</td>
                <td>{money(row[3])}</td>
                <td>{money(row[4])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.chartBlock}>
        <h3><CaseTerms caseId="payroll-2-0" text="Appendix B — Profit trend, 2011–2018" /></h3>
        <ProfitTrend />
      </div>
      <h3><CaseTerms caseId="payroll-2-0" text="Appendix C — Projected remaining 2019 payroll, by employee" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="payroll-2-0" text={"Employee"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"2019 H1 actual"} /></th>
              <th><CaseTerms caseId="payroll-2-0" text={"H2 2019 (projected, before cut)"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Francesca"} /></td>
              <td>$17,222.22</td>
              <td>$12,750.00</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Martha"} /></td>
              <td>$23,888.89</td>
              <td>${PAYROLL_2_0_PARAMS.martha_h2.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Paul"} /></td>
              <td>$23,611.11</td>
              <td>${PAYROLL_2_0_PARAMS.paul_h2.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Christina"} /></td>
              <td>$22,777.78</td>
              <td>${PAYROLL_2_0_PARAMS.christina_h2.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Tiago"} /></td>
              <td>$23,333.33</td>
              <td>${PAYROLL_2_0_PARAMS.tiago_h2.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Irene"} /></td>
              <td>$7,200.00</td>
              <td>${PAYROLL_2_0_PARAMS.irene_h2.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="payroll-2-0" text={"Total, 5 employees (excl. Francesca)"} /></td>
              <td>$100,811.11</td>
              <td><CaseTerms caseId="payroll-2-0" text={"Add the five H2 figures"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.chartBlock}>
        <h3><CaseTerms caseId="payroll-2-0" text="D1 input — remaining 2019 H2 pay by employee" /></h3>
        <BarChart
          items={[
            { label: "Martha", value: PAYROLL_2_0_PARAMS.martha_h2, display: money(PAYROLL_2_0_PARAMS.martha_h2) },
            { label: "Paul", value: PAYROLL_2_0_PARAMS.paul_h2, display: money(PAYROLL_2_0_PARAMS.paul_h2) },
            {
              label: "Christina",
              value: PAYROLL_2_0_PARAMS.christina_h2,
              display: money(PAYROLL_2_0_PARAMS.christina_h2),
            },
            { label: "Tiago", value: PAYROLL_2_0_PARAMS.tiago_h2, display: money(PAYROLL_2_0_PARAMS.tiago_h2) },
            { label: "Irene", value: PAYROLL_2_0_PARAMS.irene_h2, display: money(PAYROLL_2_0_PARAMS.irene_h2) },
          ]}
          yLabel="Remaining pay ($)"
          note={<CaseTerms caseId="payroll-2-0" text="Published remaining-pay inputs for the five hired employees. The pool total is not printed." />}
        />
      </div>
      <p className={styles.lede}>
        <CaseTerms
          caseId="payroll-2-0"
          text={`The shortfall target is $${PAYROLL_2_0_PARAMS.shortfall_target.toLocaleString("en-US")}. Even Keel uses one identical percent of the five-employee remaining-pay pool. Francesca's own remaining pay is not part of that pool.`}
        />
      </p>
      <h3><CaseTerms caseId="payroll-2-0" text="Appendix D — Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="payroll-2-0" text={"Assumption 1 — Appendix B and Appendix C are the original case workbook figures for fictional Grampoline."} /></li>
        <li><CaseTerms caseId="payroll-2-0" text={"Assumption 2 — The $25,000 target and Even Keel's percent-cut base use the five hired employees' H2 pay, excluding Francesca."} /></li>
        <li><CaseTerms caseId="payroll-2-0" text={"Assumption 3 — Second-half 2019 revenue and expenses continue at the same rate as the first half."} /></li>
        <li><CaseTerms caseId="payroll-2-0" text={"Assumption 4 — Reserved for in-class disclosure."} /></li>
      </ul>
      <p className={styles.lede}><CaseTerms caseId="payroll-2-0" text="Appendix C&apos;s H1 column across all six people totals $118,033.33 and does not match Appendix B&apos;s company-wide 2019 H1 payroll ($104,390). Appendix B is used for whole-company profit (D4, D5)." /></p>
      <div className={styles.photoGrid}>
        <figure className={styles.figure}>
          <img
            src="/images/payroll-2-0/storefront-published.jpg"
            alt="A small storefront business in the Salemtown neighborhood of Nashville, Tennessee"
          />
          <figcaption><CaseTerms caseId="payroll-2-0" text={"A small Nashville storefront — the kind of business Grampoline is. Photo: Joshua Ness, Wikimedia Commons, public domain (CC0). Context — not a payroll path."} /></figcaption>
        </figure>
        <figure className={styles.figure}>
          <img
            src="/images/payroll-2-0/exercise-published.jpg"
            alt="An older adult doing supervised weight training with exercise equipment"
          />
          <figcaption><CaseTerms caseId="payroll-2-0" text={"Exercise equipment for older adults — Grampoline's product line. Photo: Bamble Kommune, Wikimedia Commons, CC BY-SA 2.0. Context — not a payroll path."} /></figcaption>
        </figure>
        {PAYROLL_2_0_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="payroll-2-0" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="payroll-2-0" text="Appendix E — Sources" /></h3>
      <ul>
        {PAYROLL_2_0_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="payroll-2-0" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="payroll-2-0" text={source.note} />
          </li>
        ))}
        <li>
          [S2]{" "}
          <CaseSourceLink caseId="payroll-2-0" text="Harvard Business Review — How to communicate layoffs" href="https://hbr.org/2025/08/how-to-communicate-layoffs-to-your-staff" />{" "}
          — trust after a workforce reduction. Not a recommended path.
        </li>
        <li>
          <CaseSourceLink caseId="payroll-2-0" text="Wikipedia — Layoff" href="https://en.wikipedia.org/wiki/Layoff" />{" "}
          — background on the vocabulary this case uses.
        </li>
      </ul>
          <CaseTermGlossary caseId="payroll-2-0" />
    </section>
  );
}
