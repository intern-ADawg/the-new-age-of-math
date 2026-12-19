import {
  ACTON_TOTAL_POPULATION,
  evaluateD5,
  nearActon,
  pZeroPercent,
  evaluateActon,
} from "../../cases/acton-survey/model";
import { BarChart } from "../../components/Charts";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  twistApplied: boolean;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

function num(raw: string): number {
  return Number(raw);
}

export function ActonNotebook({ fields, marks, twistApplied, onField, onMark }: Props) {
  const n = evaluateActon().n;
  const d5 = evaluateD5(twistApplied);

  const shutoutChart = [12, 28, 60, 168].map((Ni) => ({
    label: `Nᵢ=${Ni}`,
    value: Math.round(pZeroPercent(Ni) * 10) / 10,
  }));

  function checkD1() {
    const pop = num(fields.d1_pop ?? "");
    const sample = num(fields.d1_n ?? "");
    const pct = num(fields.d1_pct ?? "");
    const okPop = nearActon(pop, ACTON_TOTAL_POPULATION, 0.5);
    const okN = nearActon(sample, n, 0.5);
    const okPct = nearActon(pct, (100 * n) / ACTON_TOTAL_POPULATION, 0.2);
    const ok = okPop && okN && okPct;
    onMark("d1", ok);
  }

  function checkD3() {
    for (const i of [1, 2, 3] as const) {
      const Ni = num(fields[`d3_n${i}`] ?? "");
      const pct = num(fields[`d3_p${i}`] ?? "");
      if (!Ni) {
        onMark(`d3_${i}`, false);
        continue;
      }
      onMark(`d3_${i}`, nearActon(pct, pZeroPercent(Ni), 0.5));
    }
  }

  function checkD5() {
    const okReached = nearActon(num(fields.d5_reachedA ?? ""), d5.reachedA, 1);
    const okLearnA = nearActon(num(fields.d5_learnA ?? ""), d5.learnMin, 5);
    const okLearnB = nearActon(num(fields.d5_learnB ?? ""), d5.learnMin, 5);
    const okCoordA = nearActon(num(fields.d5_coordA ?? ""), d5.coordA, 5);
    const okCoordB = nearActon(num(fields.d5_coordB ?? ""), d5.coordB, 5);
    const okHoursA = nearActon(num(fields.d5_hoursA ?? ""), d5.hoursA, 0.15);
    const okHoursB = nearActon(num(fields.d5_hoursB ?? ""), d5.hoursB, 0.15);
    onMark("d5", okReached && okLearnA && okLearnB && okCoordA && okCoordB && okHoursA && okHoursB);
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="acton-survey" />
      <p className={styles.lede}><CaseTerms caseId="acton-survey" text="This is a calculator, not an answer key. Type your numbers, then check. It will not tell you which option to choose." /></p>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="acton-survey" text="Step 1 — D1: Population and sample" /></h4>
        <p className={styles.goal}><CaseTerms caseId="acton-survey" text={"State total population, target sample size, and percent of population."} /></p>
        <div className={styles.fields}>
          <label>
            <CaseTerms caseId="acton-survey" text="Total population" />
            <input value={fields.d1_pop ?? ""} onChange={(e) => onField("d1_pop", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="acton-survey" text="Target sample size n" />
            <input value={fields.d1_n ?? ""} onChange={(e) => onField("d1_n", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="acton-survey" text="Percent of population" />
            <input value={fields.d1_pct ?? ""} onChange={(e) => onField("d1_pct", e.target.value)} />
            <span>{marks.d1 ?? ""}</span>
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check step 1
        </button>
      </div>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="acton-survey" text="Step 2 — D3: Simple random shutout risk" /></h4>
        <p className={styles.goal}><CaseTerms caseId="acton-survey" text={"Pick three campuses of different sizes (e.g. Nᵢ = 12, 28, and 168 from Appendix B) and compute P(zero) for each under n = 142."} /></p>
        <BarChart
          items={shutoutChart}
          yLabel="P(zero) %"
          note={<CaseTerms caseId="acton-survey" text="Reference curve for four campus sizes — your three picks can differ." />}
          color="#c9a227"
        />
        {([1, 2, 3] as const).map((i) => (
          <div key={i} className={styles.fields}>
            <label>
              Campus {i} — Nᵢ
              <input value={fields[`d3_n${i}`] ?? ""} onChange={(e) => onField(`d3_n${i}`, e.target.value)} />
            </label>
            <label>
              P(zero) %
              <input value={fields[`d3_p${i}`] ?? ""} onChange={(e) => onField(`d3_p${i}`, e.target.value)} />
              <span>{marks[`d3_${i}`] ?? ""}</span>
            </label>
          </div>
        ))}
        <button type="button" className={styles.btn} onClick={checkD3}>
          Check step 2
        </button>
      </div>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="acton-survey" text="Step 3 — D5: Total call-time comparison" /></h4>
        <p className={styles.goal}>
          {twistApplied
            ? <CaseTerms caseId="acton-survey" text="Twist applied — coordination calls at 20 minutes (MA1 top of range)." />
            : <CaseTerms caseId="acton-survey" text="Base case — coordination calls at 15 minutes (MA1)." />}
        </p>
        <div className={styles.fields}>
          <label>
            <CaseTerms caseId="acton-survey" text="Campuses reached under Option A" />
            <input value={fields.d5_reachedA ?? ""} onChange={(e) => onField("d5_reachedA", e.target.value)} />
          </label>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th />
              <th>Option A</th>
              <th><CaseTerms caseId="acton-survey" text={"Option B"} /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><CaseTerms caseId="acton-survey" text={"Learner-interview minutes"} /></td>
              <td>
                <input value={fields.d5_learnA ?? ""} onChange={(e) => onField("d5_learnA", e.target.value)} />
              </td>
              <td>
                <input value={fields.d5_learnB ?? ""} onChange={(e) => onField("d5_learnB", e.target.value)} />
              </td>
            </tr>
            <tr>
              <td><CaseTerms caseId="acton-survey" text={"Guide-coordination minutes"} /></td>
              <td>
                <input value={fields.d5_coordA ?? ""} onChange={(e) => onField("d5_coordA", e.target.value)} />
              </td>
              <td>
                <input value={fields.d5_coordB ?? ""} onChange={(e) => onField("d5_coordB", e.target.value)} />
              </td>
            </tr>
            <tr>
              <td><CaseTerms caseId="acton-survey" text={"Total hours"} /></td>
              <td>
                <input value={fields.d5_hoursA ?? ""} onChange={(e) => onField("d5_hoursA", e.target.value)} />
              </td>
              <td>
                <input value={fields.d5_hoursB ?? ""} onChange={(e) => onField("d5_hoursB", e.target.value)} />
              </td>
            </tr>
          </tbody>
        </table>
        <p className={styles.goal}>
          {marks.d5 === "✓"
            ? "Step 3 arithmetic matches the model (still does not pick A or B for Jeff)."
            : marks.d5 === "try again"
              ? "One or more fields are off — check learner minutes (142 × 17.5), coordination minutes, and hours."
              : "Fill every row, then check."}
        </p>
        <button type="button" className={styles.btn} onClick={checkD5}>
          Check step 3
        </button>
      </div>
    </section>
  );
}