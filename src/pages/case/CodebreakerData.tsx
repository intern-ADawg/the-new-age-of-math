import {
  evaluateCodebreaker,
  perMessageCharCounts,
} from "../../cases/codebreaker/model";
import { BarChart } from "../../components/Charts";
import { Term } from "../../components/Term";
import {
  CODEBREAKER_APPENDIX_MESSAGES,
  CODEBREAKER_CONVENTIONS,
  CODEBREAKER_GLOSSARY,
  CODEBREAKER_IMAGES,
  CODEBREAKER_LETTER_TABLE,
  CODEBREAKER_SOURCES,
} from "../../data/codebreakerCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseSourceLink, CaseTerms } from "../../components/TermText";

function glossary(label: string) {
  return CODEBREAKER_GLOSSARY.find((t) => t.label === label);
}

export function CodebreakerData() {
  const rows = perMessageCharCounts();
  const totals = evaluateCodebreaker();
  const chartItems = rows.map((row, i) => ({
    label: `Msg ${i + 1}`,
    value: row.charsA,
    valueB: row.charsB,
  }));
  const conv4 = glossary("Convention 4");
  const kerck = glossary("Kerckhoffs's Principle");
  const freq = glossary("Frequency analysis");

  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="codebreaker" text="Appendix A–D tables and modeling conventions for D1–D8. Read message lengths and encoding rules here — this tab does not print which cipher wins D8." /></p>

      <h3><CaseTerms caseId="codebreaker" text="Appendix C — Required messages" /></h3>
      <ul>
        {CODEBREAKER_APPENDIX_MESSAGES.map((line) => (
          <li key={line}>
            <q>{line}</q>
          </li>
        ))}
      </ul>

      <div className={styles.chartBlock}>
        <h3><CaseTerms caseId="codebreaker" text="Handwritten character load (Convention 2 + 3)" /></h3>
        <p className={styles.lede}><CaseTerms caseId="codebreaker" text="Representative multiplier × letter values (Option A) versus 1:1 plaintext length (Option B). Totals feed D4 and D7 — not the D8 pick." /></p>
        <BarChart
          items={chartItems.map((c) => ({ label: c.label, value: c.value }))}
          yLabel="Chars — Option A"
          note={<CaseTerms caseId="codebreaker" text={`Option B totals: ${rows.map((r) => r.charsB).join(" + ")} = ${totals.totalCharsB} characters.`} />}
          color="#1a3a5c"
        />
      </div>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="codebreaker" text={"Appendix A — Letter-value table"} /></summary>
        <div className={styles.inner}>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th><CaseTerms caseId="codebreaker" text={"Letter"} /></th>
                  <th><CaseTerms caseId="codebreaker" text={"Value"} /></th>
                  <th><CaseTerms caseId="codebreaker" text={"Letter"} /></th>
                  <th><CaseTerms caseId="codebreaker" text={"Value"} /></th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 13 }, (_, i) => {
                  const left = CODEBREAKER_LETTER_TABLE[i];
                  const right = CODEBREAKER_LETTER_TABLE[i + 13];
                  return (
                    <tr key={left.letter}>
                      <td>{left.letter}</td>
                      <td>{left.value}</td>
                      <td>{right?.letter}</td>
                      <td>{right?.value ?? ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </details>

      <details className={styles.details} open>
        <summary><CaseTerms caseId="codebreaker" text={"Appendix D — Modeling conventions"} /></summary>
        <div className={styles.inner}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th><CaseTerms caseId="codebreaker" text={"Convention"} /></th>
                <th><CaseTerms caseId="codebreaker" text={"Stated value"} /></th>
              </tr>
            </thead>
            <tbody>
              {CODEBREAKER_CONVENTIONS.map((row) => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>
                    {row.id === 4 && conv4 ? (
                      <Term entry={conv4}>{row.name}</Term>
                    ) : (
                      <CaseTerms caseId="codebreaker" text={row.name} />
                    )}
                  </td>
                  <td><CaseTerms caseId="codebreaker" text={row.value} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.goal}>
            {kerck ? (
              <>
                Convention 1 uses <Term entry={kerck}>Kerckhoffs</Term> — count keys as if the{" "}
                <CaseTerms caseId="codebreaker" text="cipher" /> type is known.
              </>
            ) : null}{" "}
            Twist reading ties to <Term entry={freq!}>Frequency analysis</Term> in Appendix E, not to a notebook winner
            here.
          </p>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="codebreaker" text={"Place photographs (geography only)"} /></summary>
        <div className={styles.inner}>
          <div className={styles.photoGrid}>
            {CODEBREAKER_IMAGES.map((img) => (
              <figure key={img.src} className={styles.figure}>
                <img src={img.src} alt={img.alt} loading="lazy" />
                <figcaption><CaseTerms caseId="codebreaker" text={img.caption} /></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </details>

      <details className={styles.details}>
        <summary><CaseTerms caseId="codebreaker" text={"Sources"} /></summary>
        <div className={styles.inner}>
          <ul>
            {CODEBREAKER_SOURCES.map((s) => (
              <li key={s.id}>
                [{s.id}]{" "}
                <CaseSourceLink caseId="codebreaker" text={s.label} href={s.href} />{" "}
                — <CaseTerms caseId="codebreaker" text={s.note} />
              </li>
            ))}
          </ul>
        </div>
      </details>
          <CaseTermGlossary caseId="codebreaker" />
    </section>
  );
}