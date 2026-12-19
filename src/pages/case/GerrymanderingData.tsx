import { BarChart } from "../../components/Charts";
import {
  GERRYMANDERING_IMAGES,
  GERRYMANDERING_SOURCES,
} from "../../data/gerrymanderingCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

export function GerrymanderingData() {
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="Appendix B populations, Appendix D vote tables, Appendix E efficiency-gap method, and Appendix F maps. This tab does not pick a map and does not print deviation or gap results." /></p>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix A — Commission criteria" /></h3>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="Districts must be substantially equal in population, reasonably compact and contiguous, and should keep counties whole wherever population math allows. Packing and cracking are defined in the published case. Idaho&apos;s commission has six members, split three and three." /></p>
      <figure className={styles.figure}>
        <img
          src="/images/gerrymandering/packing-diagram.png"
          alt="Diagram showing a 50-seat, 60%-blue electorate redrawn three different ways: one map produces a 5-0 blue sweep, another a 3-2 blue majority, and a third a 4-1 red majority from the same voters, illustrating packing and cracking"
        />
        <figcaption><CaseTerms caseId="gerrymandering" text={"The same 60%-majority electorate, redrawn three different ways — illustrating how packing and cracking can turn one side's real numerical majority into the other side's majority of seats. Diagram context, not either Idaho plan."} /></figcaption>
      </figure>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix B — Idaho population, race, and age data by region" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="gerrymandering" text={"Region"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Counties included"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Total population (Apr. 1, 2020)"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Treasure Valley"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"Ada, Canyon"} /></td>
              <td>726,072</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"North & West-Central Idaho"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"22 counties — see Appendix F"} /></td>
              <td>569,068</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"South-Central & East Idaho"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"20 counties — see Appendix F"} /></td>
              <td>543,966</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Idaho statewide total"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"all 44 counties"} /></td>
              <td>1,839,106</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="The statewide total is the population figure used to find each district&apos;s ideal size once the state is split three ways." /></p>
      <div className={styles.chartBlock}>
        <BarChart
          items={[
            { label: "Treasure Valley", value: 726072, display: "726,072" },
            { label: "North & West-Central", value: 569068, display: "569,068" },
            { label: "South-Central & East", value: 543966, display: "543,966" },
          ]}
          yLabel="Population"
          note={<CaseTerms caseId="gerrymandering" text="Idaho's population, grouped into this case's three regions (Appendix B's given 2020 Census totals — not district assignments under either plan). Bar heights are proportional to population." />}
        />
      </div>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="gerrymandering" text={"County"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Total population (Apr. 1, 2020)"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"% under 18"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"% age 18+"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Ada"} /></td>
              <td>494,967</td>
              <td>23.53%</td>
              <td>76.47%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Canyon"} /></td>
              <td>231,105</td>
              <td>27.98%</td>
              <td>72.02%</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Idaho statewide"} /></td>
              <td>1,839,106</td>
              <td>25.16%</td>
              <td>74.84%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix C — Redistricting legal standards" /></h3>
      <p className={styles.lede}>
        <CaseTerms caseId="gerrymandering" text="In this scenario a congressional draft may go to a vote only if every district stays within 5% of the ideal population. Passing that screen is not the same as being safe under Karcher v. Daggett." />
      </p>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix D — 2020 U.S. Representative election results" /></h3>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="gerrymandering" text={"District"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Total votes cast"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Votes for winning candidate"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Votes for runner-up"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Votes for other candidates"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"District 1 — Russ Fulcher (R) def. Rudy Soto (D), Joe Evans (L)"} /></td>
              <td>458,569</td>
              <td>310,736 (67.8%)</td>
              <td>131,380 (28.6%)</td>
              <td>16,453 (3.6%)</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"District 2 — Mike Simpson (R) def. Aaron Swisher (D), 2 others"} /></td>
              <td>391,333</td>
              <td>250,669 (64.1%)</td>
              <td>124,151 (31.7%)</td>
              <td>16,513 (4.2%)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix E — How to calculate an efficiency gap" /></h3>
      <p className={styles.lede}>
        <CaseTerms caseId="gerrymandering" text="The efficiency gap uses the two-party convention. Only votes for the two major-party candidates count. Report a signed percentage to two decimal places." />
      </p>
      <ol>
        <li><CaseTerms caseId="gerrymandering" text={"For each district, add the two-party votes: call the total T."} /></li>
        <li><CaseTerms caseId="gerrymandering" text={"The winner needs just over half of T: floor(T ÷ 2) + 1 votes."} /></li>
        <li><CaseTerms caseId="gerrymandering" text={"A losing vote is wasted. A surplus vote beyond the number needed to win is also wasted."} /></li>
        <li><CaseTerms caseId="gerrymandering" text={"Add Democratic wasted votes across districts, and Republican wasted votes across districts."} /></li>
        <li><CaseTerms caseId="gerrymandering" text={"Efficiency gap = (Democratic wasted votes − Republican wasted votes) ÷ total two-party votes statewide."} /></li>
      </ol>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="Invented example, not Idaho&apos;s numbers: two districts with 100 two-party votes each. District X: 60 Democratic, 40 Republican — need 51, so Democratic wastes 9, Republican wastes 40. District Y: 45 Democratic, 55 Republican — need 51, so Republican wastes 4, Democratic wastes 45. Democratic wasted = 54; Republican wasted = 44. Efficiency gap = (54 − 44) ÷ 200 = +5.00%." /></p>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix F — County geography, region assignments, and the two plans" /></h3>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="North &amp; West-Central Idaho (22 counties): Boundary, Bonner, Kootenai, Benewah, Shoshone, Latah, Clearwater, Nez Perce, Lewis, Idaho, Adams, Valley, Boise, Owyhee, Gem, Payette, Washington, Elmore, Cassia, Jerome, Gooding, Minidoka." /></p>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="South-Central &amp; East Idaho (20 counties): Bannock, Bear Lake, Bingham, Blaine, Bonneville, Butte, Camas, Caribou, Clark, Custer, Franklin, Fremont, Jefferson, Lemhi, Lincoln, Madison, Oneida, Power, Teton, Twin Falls." /></p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="gerrymandering" text={"Region"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Plan A: Valley-Anchored"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Plan B: Balanced Split"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Treasure Valley (Ada + Canyon, pop. 726,072)"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"Ada County (494,967) stays whole in District 3. 5.6% of the valley's population (all from Canyon) goes to District 1, 9.1% (all from Canyon) goes to District 2, and the remaining 85.3% stays in District 3."} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"Slices from Ada and Canyon in proportion to their populations: 6.0555% of the valley to District 1, 9.5127% to District 2, and the remaining 84.4318% stays in District 3."} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"North & West-Central Idaho (pop. 569,068)"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"District 1, plus its Plan A share of the Treasure Valley"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"District 1, plus its Plan B share of the Treasure Valley"} /></td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"South-Central & East Idaho (pop. 543,966)"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"District 2, plus its Plan A share of the Treasure Valley"} /></td>
              <td><CaseTerms caseId="gerrymandering" text={"District 2, plus its Plan B share of the Treasure Valley"} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><CaseTerms caseId="gerrymandering" text={"Region"} /></th>
              <th><CaseTerms caseId="gerrymandering" text={"Land area (sq mi), 2020 Census Gazetteer, land only"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"Treasure Valley (Ada 1,052 + Canyon 587)"} /></td>
              <td>1,639</td>
            </tr>
            <tr>
              <td><CaseTerms caseId="gerrymandering" text={"North & West-Central Idaho (22 counties, summed)"} /></td>
              <td>45,732</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.lede}><CaseTerms caseId="gerrymandering" text="No published perimeter exists for a multi-county region. D2 asks you to measure Treasure Valley and North &amp; West-Central outlines on the scaled maps, using the printed mile scale bar." /></p>
      <figure className={styles.figure}>
        <img
          src="/images/gerrymandering/idaho_county_map.png"
          alt="Idaho's 44 counties colored by the case's three regions, with a 0-100 mile scale bar"
        />
        <figcaption><CaseTerms caseId="gerrymandering" text={"Figure F-1. Idaho's 44 counties, colored by the case's three regions, with a 0–100 mile scale bar."} /></figcaption>
      </figure>
      <figure className={styles.figure}>
        <img
          src="/images/gerrymandering/treasure_valley_map.png"
          alt="The Treasure Valley (Ada + Canyon) enlarged, with a 0-30 mile scale bar"
        />
        <figcaption><CaseTerms caseId="gerrymandering" text={"Figure F-2. The Treasure Valley (Ada + Canyon) enlarged, with a 0–30 mile scale bar."} /></figcaption>
      </figure>
      <h3><CaseTerms caseId="gerrymandering" text="Modeling assumptions" /></h3>
      <ul>
        <li><CaseTerms caseId="gerrymandering" text={"MA1 — Only the population share of the valley sent to each district is fixed. Plan A: 5.6% to District 1 and 9.1% to District 2, all from Canyon. Plan B: 6.0555% to District 1 and 9.5127% to District 2, from both counties."} /></li>
        <li><CaseTerms caseId="gerrymandering" text={"MA2 — Every region's 2020 House two-party vote share matches the statewide combined two-party share (68.7% Republican / 31.3% Democratic of two-party votes), with equal turnout."} /></li>
        <li><CaseTerms caseId="gerrymandering" text={"MA3 — People moved out of a county have the same share under age 18 as that county overall."} /></li>
      </ul>
      <div className={styles.photoGrid}>
        {GERRYMANDERING_IMAGES.map((img) => (
          <figure key={img.src} className={styles.figure}>
            <img src={img.src} alt={img.alt} />
            <figcaption><CaseTerms caseId="gerrymandering" text={img.caption} /></figcaption>
          </figure>
        ))}
      </div>
      <h3><CaseTerms caseId="gerrymandering" text="Appendix G — Sources" /></h3>
      <ul>
        {GERRYMANDERING_SOURCES.map((source) => (
          <li key={source.id}>
            [{source.id}]{" "}
            <CaseSourceLink caseId="gerrymandering" text={source.label} href={source.href} />{" "}
            — <CaseTerms caseId="gerrymandering" text={source.note} />
          </li>
        ))}
        <li>
          <CaseSourceLink caseId="gerrymandering" text="Brennan Center — Gerrymandering Explained" href="https://www.brennancenter.org/our-work/research-reports/gerrymandering-explained" />
        </li>
        <li>
          <CaseSourceLink caseId="gerrymandering" text="Idaho Department of Labor — 2020 Census Figures By County" href="https://lmi.idaho.gov/wp-content/uploads/2024/03/2020-Census-Figures-by-County-.pdf" />
        </li>
        <li>
          <CaseSourceLink caseId="gerrymandering" text="FEC — Federal Elections 2020" href="https://www.fec.gov/resources/cms-content/documents/federalelections2020.xlsx" />
        </li>
        <li>
          <CaseSourceLink caseId="gerrymandering" text="Wikipedia — List of counties in Idaho" href="https://en.wikipedia.org/wiki/List_of_counties_in_Idaho" />
        </li>
        <li>
          <a
            href="https://www.brennancenter.org/sites/default/files/legal-work/How_the_Efficiency_Gap_Standard_Works.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Brennan Center — How the Efficiency Gap Standard Works
          </a>
        </li>
      </ul>
          <CaseTermGlossary caseId="gerrymandering" />
    </section>
  );
}
