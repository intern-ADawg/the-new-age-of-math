import { useEffect, useState } from "react";
import { BarChart, LineChart, UnitCard } from "../../components/Charts";
import { Term } from "../../components/Term";
import { GLOSSARY } from "../../data/glossary";
import { CRASH, DATA_LEDE } from "../../data/drivingAgeTables";
import styles from "./CaseWork.module.css";

const AGES_14_19 = CRASH.slice(0, 6);

export function DataChapter({ anchor }: { anchor: string | null }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!anchor) return;
    const el = document.getElementById(anchor);
    if (el instanceof HTMLDetailsElement) el.open = true;
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [anchor]);

  function toggle(id: string) {
    setOpen((s) => ({ ...s, [id]: !s[id] }));
  }

  return (
    <section className={styles.section}>
      <h2>
        <span className={styles.badge}>4</span> Data
      </h2>
      <p className={styles.lede}>
        {DATA_LEDE.split("line of best fit")[0]}
        <Term id="Line Of Best Fit">line of best fit</Term>
        {DATA_LEDE.split("line of best fit")[1]}
      </p>

      <details className={styles.details} id="appendix-a" open>
        <summary>Appendix A — HB 3320 and Arizona’s current law</summary>
        <div className={styles.inner}>
          <p>
            HB 3320 would repeal the graduated program and stop anyone under 18 from holding a{" "}
            <Term id="Class D License">Class D license</Term>, an{" "}
            <Term id="Instruction Permit">instruction permit</Term>, or any driving privilege.
          </p>
          <table className={styles.table}>
            <caption className={styles.caption}>Current Arizona stages, unchanged unless the bill passes. Source: ADOT, S1.</caption>
            <thead>
              <tr>
                <th>Stage</th>
                <th>Minimum age</th>
                <th>What it allows</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Graduated instruction permit</td>
                <td>15 years, 6 months</td>
                <td>Supervised only, licensed adult 21+ in the vehicle</td>
              </tr>
              <tr>
                <td>Class G graduated driver license</td>
                <td>16 years</td>
                <td>Independent driving, with passenger and night limits for the first 6 months</td>
              </tr>
              <tr>
                <td>Restrictions lifted / Class D available</td>
                <td>18 years</td>
                <td>Full, unrestricted privileges</td>
              </tr>
            </tbody>
          </table>
          <p>
            Under current law, the first day of unsupervised driving is the 16th birthday. Under
            HB 3320 that day waits until 18. Appendix C’s cost window is those two years.
          </p>
        </div>
      </details>

      <details className={styles.details} id="appendix-b" open>
        <summary>Appendix B — Fatal crash involvement by driver age</summary>
        <div className={styles.inner}>
          <p>
            Deaths in passenger vehicles per 100,000 people, by driver age. Ages 14–19 are the{" "}
            <Term id="Scatter Plot">scatter plot</Term> series. The 20–24 row is context, not a
            point to plot as a single age.
          </p>
          <table className={styles.table}>
            <caption className={styles.caption}>
              Rate = deaths per 100,000 people of that age, 2024. Source: IIHS Fatality Facts, S2.
            </caption>
            <thead>
              <tr>
                <th>Age</th>
                <th className={styles.num}>Male drivers</th>
                <th className={styles.num}>Female drivers</th>
                <th className={styles.num}>All drivers</th>
              </tr>
            </thead>
            <tbody>
              {CRASH.map((row) => (
                <tr key={row.age}>
                  <td>{row.age}</td>
                  <td className={styles.num}>{row.male.toFixed(1)}</td>
                  <td className={styles.num}>{row.female.toFixed(1)}</td>
                  <td className={styles.num}>{row.all.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" className={styles.btnGhost} onClick={() => toggle("b")}>
            {open.b ? "Hide chart" : "Visualize"}
          </button>
          {open.b && (
            <LineChart
              labels={AGES_14_19.map((r) => r.age)}
              yLabel="Deaths per 100,000"
              xLabel="Driver age"
              note="Point-to-point lines connect the published rates for ages 14–19. This is not a line of best fit, and it leaves out the 20–24 context row."
              series={[
                { name: "All drivers", color: "#4338ca", values: AGES_14_19.map((r) => r.all) },
                { name: "Male", color: "#0f766e", values: AGES_14_19.map((r) => r.male) },
                { name: "Female", color: "#b45309", values: AGES_14_19.map((r) => r.female) },
              ]}
            />
          )}
          <p>
            Measured per mile instead of per 100,000 people, drivers ages 16–17 crash nearly twice
            as often as drivers ages 18–19 (AAA Foundation, S8). That points the other way. The
            bands are not an exact 15½-versus-18 match.
          </p>
        </div>
      </details>

      <details className={styles.details} id="appendix-c">
        <summary>Appendix C — The real cost of two years</summary>
        <div className={styles.inner}>
          <p>
            Side 1, the cost Option A avoids: adding a 16-year-old raises the average annual{" "}
            <Term id="Premium">premium</Term> by $4,050. Side 2, the cost Option A creates: extra
            parent miles, priced at AAA’s full per-mile cost.
          </p>
          <table className={styles.table}>
            <caption className={styles.caption}>
              Given figures only. Do not add these two numbers — they use different units.
            </caption>
            <thead>
              <tr>
                <th>Figure</th>
                <th className={styles.num}>Value</th>
                <th>Unit</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Added annual premium when a 16-year-old joins the policy</td>
                <td className={styles.num}>$4,050</td>
                <td>dollars per year</td>
                <td>
                  <a href="https://www.carinsurance.com/Articles/adding-teen-driver-cost.aspx" target="_blank" rel="noopener noreferrer">
                    carinsurance.com, S3
                  </a>
                </td>
              </tr>
              <tr>
                <td>Full cost to operate a mid-size sedan</td>
                <td className={styles.num}>66.37¢</td>
                <td>dollars per mile ($0.6637)</td>
                <td>
                  <a href="https://newsroom.aaa.com/wp-content/uploads/2025/09/UPDATE-AAA-Fact-Sheet-Your-Driving-Cost-9.2025-1.pdf" target="_blank" rel="noopener noreferrer">
                    AAA Your Driving Costs 2025, S4
                  </a>
                </td>
              </tr>
              <tr>
                <td>
                  U.S. average annual miles per car (<Term id="VMT">VMT</Term>)
                </td>
                <td className={styles.num}>11,026</td>
                <td>miles per year</td>
                <td>
                  <a href="https://afdc.energy.gov/data/10309" target="_blank" rel="noopener noreferrer">
                    DOE AFDC / FHWA, S5
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
          <button type="button" className={styles.btnGhost} onClick={() => toggle("c")}>
            {open.c ? "Hide figures" : "Visualize"}
          </button>
          {open.c && (
            <div className={styles.grid2}>
              <UnitCard
                kicker="Dollars per year"
                value="$4,050"
                unit="added annual premium"
                detail="This card’s unit is dollars per year. It is not the two-year insurance total."
              />
              <UnitCard
                kicker="Dollars per mile"
                value="66.37¢"
                unit="$0.6637 per mile"
                detail="This card’s unit is dollars per mile. Do not compare its size with the premium card."
              />
            </div>
          )}
          <p>Table for your pitch. The expressions are given. The totals are not.</p>
          <table className={styles.table}>
            <caption className={styles.caption}>
              Option A is chauffeuring only. Option B is insurance only. MA1 defaults to 6,000 miles/year.
            </caption>
            <thead>
              <tr>
                <th></th>
                <th>Option A — raise to 18</th>
                <th>Option B — keep 15½</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Years affected</td>
                <td className={styles.num}>2</td>
                <td className={styles.num}>2</td>
              </tr>
              <tr>
                <td>Added insurance cost</td>
                <td className={styles.num}>$0</td>
                <td className={styles.num}>$4,050 × 2</td>
              </tr>
              <tr>
                <td>Added chauffeuring cost</td>
                <td className={styles.num}>MA1 miles/year × 2 × $0.6637/mile</td>
                <td className={styles.num}>$0</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className={styles.details} id="appendix-d">
        <summary>Appendix D — What constituents told Edmunds</summary>
        <div className={styles.inner}>
          <p>
            Her office polled 240 <Term id="Constituents">constituents</Term>. This is district
            data, not a statewide figure, and it does not resolve to one number your pitch needs.
          </p>
          <table className={styles.table}>
            <caption className={styles.caption}>Edmunds’s district poll, n = 240.</caption>
            <thead>
              <tr>
                <th>Question</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Should Arizona raise its minimum driving age at all?</td>
                <td>70% yes / 30% no</td>
              </tr>
              <tr>
                <td>Among those who said yes, preferred new minimum age</td>
                <td>20% said 16½ · 35% said 17 · 32% said 18 · 13% no preference</td>
              </tr>
            </tbody>
          </table>
          <button type="button" className={styles.btnGhost} onClick={() => toggle("d")}>
            {open.d ? "Hide chart" : "Visualize"}
          </button>
          {open.d && (
            <>
              <BarChart
                yLabel="Percent"
                note="Share of all 240 constituents on whether to raise the age at all."
                items={[
                  { label: "Raise it", value: 70, display: "70%" },
                  { label: "Do not", value: 30, display: "30%" },
                ]}
              />
              <BarChart
                yLabel="Percent of the yes group"
                color="#b45309"
                note="Preferred new age among people who already said yes. These percents are not shares of all 240."
                items={[
                  { label: "16½", value: 20, display: "20%" },
                  { label: "17", value: 35, display: "35%" },
                  { label: "18", value: 32, display: "32%" },
                  { label: "No preference", value: 13, display: "13%" },
                ]}
              />
            </>
          )}
        </div>
      </details>

      <details className={styles.details} id="appendix-e">
        <summary>Appendix E — How other places draw the line</summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <caption className={styles.caption}>Minimum ages cited on the floor. Sources S1, S6, S7.</caption>
            <thead>
              <tr>
                <th>Place</th>
                <th>Minimum age</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Arizona (current)</td>
                <td>15½ (permit)</td>
              </tr>
              <tr>
                <td>New Jersey</td>
                <td>16 (permit)</td>
              </tr>
              <tr>
                <td>Germany</td>
                <td>17 supervised · 18 unsupervised</td>
              </tr>
            </tbody>
          </table>
          <button type="button" className={styles.btnGhost} onClick={() => toggle("e")}>
            {open.e ? "Hide chart" : "Visualize"}
          </button>
          {open.e && (
            <BarChart
              yLabel="Age in years"
              color="#0f766e"
              note="Germany is two bars because the table lists two ages. Arizona and New Jersey bars are permit ages."
              items={[
                { label: "Arizona permit", value: 15.5, display: "15½" },
                { label: "New Jersey permit", value: 16, display: "16" },
                { label: "Germany supervised", value: 17, display: "17" },
                { label: "Germany unsupervised", value: 18, display: "18" },
              ]}
            />
          )}
        </div>
      </details>

      <details className={styles.details} id="appendix-f">
        <summary>Appendix F — Modeling assumptions</summary>
        <div className={styles.inner}>
          <p>
            These figures are not sourced. A hero may challenge them. “Sensitive” means a modest
            change could change which option looks cheaper.
          </p>
          <table className={styles.table}>
            <caption className={styles.caption}>One disclosed assumption. There is no chart — it is a single dial, not a dataset.</caption>
            <thead>
              <tr>
                <th>#</th>
                <th>Assumption</th>
                <th className={styles.num}>Value used</th>
                <th>Basis</th>
                <th>Sensitivity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>MA1</td>
                <td>Extra annual miles a parent drives chauffeuring a non-driving 16-to-17-year-old</td>
                <td className={styles.num}>6,000 miles/year</td>
                <td>
                  No public dataset isolates parent-chauffeuring miles. The case anchors this at
                  about half of the 11,026-mile U.S. average in Appendix C.
                </td>
                <td>The answer is sensitive to this value.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>

      <details className={styles.details} id="appendix-g">
        <summary>Appendix G — Sources</summary>
        <div className={styles.inner}>
          <p>
            Confidence is how close the citation is to the original publisher. HIGH is a primary
            source. MEDIUM is a dated figure from a reputable secondary site. Every source below is
            real either way.
          </p>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <caption className={styles.caption}>Sources for every sourced figure in this case.</caption>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Claim</th>
                  <th>Value</th>
                  <th>Source</th>
                  <th>Date</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {SOURCES.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.claim}</td>
                    <td>{s.value}</td>
                    <td>
                      <a href={s.href} target="_blank" rel="noopener noreferrer">
                        {s.source}
                      </a>
                    </td>
                    <td>{s.date}</td>
                    <td>{s.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>

      <details className={styles.details} id="appendix-h">
        <summary>Appendix H — Words and how-to skills</summary>
        <div className={styles.inner}>
          <p>
            Hover any term for the plain-language definition. Follow the link for the lesson or the
            source. Focus the link with the keyboard to read the same note.
          </p>
          <div className={styles.glossary}>
            {Object.values(GLOSSARY).map((entry) => (
              <Term key={entry.label} id={entry.label} />
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}

const SOURCES = [
  {
    id: "S1",
    claim: "AZ graduated driver license minimum ages",
    value: "15y 6m / 16y / 18y",
    source: "ADOT teen driver guide",
    href: "https://azdot.gov/mvd/services/driver-services/teen-drivers/permit-and-license-requirements",
    date: "2026",
    confidence: "HIGH",
  },
  {
    id: "S2",
    claim: "Deaths per 100,000 people, by driver age and sex",
    value: "Appendix B",
    source: "IIHS Fatality Facts 2024: Teenagers",
    href: "https://www.iihs.org/research-areas/fatality-statistics/detail/teenagers",
    date: "2024 data",
    confidence: "HIGH",
  },
  {
    id: "S3",
    claim: "Average annual premium increase, 16-year-old driver",
    value: "$4,050/year",
    source: "carinsurance.com",
    href: "https://www.carinsurance.com/Articles/adding-teen-driver-cost.aspx",
    date: "Updated 2026-08-04",
    confidence: "MEDIUM",
  },
  {
    id: "S4",
    claim: "Full per-mile cost, mid-size sedan",
    value: "66.37¢/mile",
    source: "AAA Your Driving Costs 2025",
    href: "https://newsroom.aaa.com/wp-content/uploads/2025/09/UPDATE-AAA-Fact-Sheet-Your-Driving-Cost-9.2025-1.pdf",
    date: "2025",
    confidence: "HIGH",
  },
  {
    id: "S5",
    claim: "U.S. average annual vehicle-miles traveled per car",
    value: "11,026 mi/year",
    source: "DOE AFDC, citing FHWA",
    href: "https://afdc.energy.gov/data/10309",
    date: "2024",
    confidence: "HIGH",
  },
  {
    id: "S6",
    claim: "New Jersey minimum permit age",
    value: "16 years",
    source: "DMV.ORG — NJ teen drivers",
    href: "https://www.dmv.org/nj-new-jersey/teen-drivers.php",
    date: "2026",
    confidence: "MEDIUM",
  },
  {
    id: "S7",
    claim: "Germany minimum driving age",
    value: "17 / 18",
    source: "German federal government portal",
    href: "https://verwaltung.bund.de/leistungsverzeichnis/en/leistung/99108047001002",
    date: "2026",
    confidence: "HIGH",
  },
  {
    id: "S8",
    claim: "Crash rate per mile, ages 16–17 vs 18–19",
    value: "16–17 nearly double 18–19",
    source: "AAA Foundation for Traffic Safety",
    href: "https://aaafoundation.org/research/rates-motor-vehicle-crashes-injuries-deaths-relation-driver-age-united-states-2014-2015/",
    date: "Published 2017",
    confidence: "HIGH",
  },
];
