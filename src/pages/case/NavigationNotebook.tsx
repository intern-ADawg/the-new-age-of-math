import { evaluateNavigation, evaluateNavigationTwist, navigationRiskPerMinuteSaved, nearNavigation } from "../../cases/navigation/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

function num(raw: string): number {
  return Number(raw);
}

export function NavigationNotebook({ fields, marks, onField, onMark }: Props) {
  const base = evaluateNavigation();
  const twist = evaluateNavigationTwist();
  const risk = navigationRiskPerMinuteSaved();

  function checkD2() {
    const a = num(fields.d2_timeA ?? "");
    const b = num(fields.d2_timeB ?? "");
    onMark("d2", nearNavigation(a, base.A, 3) && nearNavigation(b, base.B, 3));
  }

  function checkTwist() {
    const a = num(fields.twist_timeA ?? "");
    const b = num(fields.twist_timeB ?? "");
    onMark("twist", nearNavigation(a, twist.A, 4) && nearNavigation(b, twist.B, 4));
  }

  function checkD4() {
    const riskField = num(fields.d4_riskPerMin ?? "");
    const want = risk.riskUsdPerMinuteSaved ?? 0;
    onMark("d4", nearNavigation(riskField, want, 50));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="navigation" />
      <p className={styles.lede}><CaseTerms caseId="navigation" text="D2 drive-time totals and D4 risk-per-minute context. Lower time is better — checks do not print which run wins." /></p>

      <article className={styles.card}>
        <h3><CaseTerms caseId="navigation" text="D2 — Base route (Route 9 open) — total seconds" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="navigation" text="Clean Run seconds" />
            <input value={fields.d2_timeA ?? ""} onChange={(e) => onField("d2_timeA", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="navigation" text="Hot Run seconds" />
            <input value={fields.d2_timeB ?? ""} onChange={(e) => onField("d2_timeB", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD2}>
          Check D2
        </button>
        {marks.d2 && <p>{marks.d2}</p>}
      </article>

      <article className={styles.card}>
        <h3><CaseTerms caseId="navigation" text="Twist — Route 9 closed" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="navigation" text="Clean Run seconds (twist)" />
            <input value={fields.twist_timeA ?? ""} onChange={(e) => onField("twist_timeA", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="navigation" text="Hot Run seconds (twist)" />
            <input value={fields.twist_timeB ?? ""} onChange={(e) => onField("twist_timeB", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwist}>
          Check twist times
        </button>
        {marks.twist && <p>{marks.twist}</p>}
      </article>

      <article className={styles.card}>
        <h3><CaseTerms caseId="navigation" text="D4 — Risk per minute saved (context)" /></h3>
        <label>
          Dollars risked per minute saved ($)
          <input value={fields.d4_riskPerMin ?? ""} onChange={(e) => onField("d4_riskPerMin", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4 stack
        </button>
        {marks.d4 && <p>{marks.d4}</p>}
      </article>
    </section>
  );
}