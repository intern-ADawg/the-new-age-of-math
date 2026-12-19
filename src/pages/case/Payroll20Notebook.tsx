import {
  evenKeelPercent,
  evenKeelRemaining,
  nearPayroll20,
  PAYROLL_2_0_PARAMS,
  payrollAtRiskGrowth,
  payrollFullYear,
  payrollPool,
  payrollProjectedProfit,
  payrollTrend2020Precut,
  payrollTrendSlope,
  evaluatePayroll20Twist,
} from "../../cases/payroll-2-0/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

const H2 = [
  PAYROLL_2_0_PARAMS.martha_h2,
  PAYROLL_2_0_PARAMS.paul_h2,
  PAYROLL_2_0_PARAMS.christina_h2,
  PAYROLL_2_0_PARAMS.tiago_h2,
  PAYROLL_2_0_PARAMS.irene_h2,
];

export function Payroll20Notebook({ fields, marks, onField, onMark }: Props) {
  const remaining = evenKeelRemaining();
  const twist = evaluatePayroll20Twist();
  const year = payrollFullYear();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkD1() {
    onMark(
      "d1",
      nearPayroll20(n("h2_martha"), PAYROLL_2_0_PARAMS.martha_h2, 0.5) &&
        nearPayroll20(n("h2_paul"), PAYROLL_2_0_PARAMS.paul_h2, 0.5) &&
        nearPayroll20(n("h2_christina"), PAYROLL_2_0_PARAMS.christina_h2, 0.5) &&
        nearPayroll20(n("h2_tiago"), PAYROLL_2_0_PARAMS.tiago_h2, 0.5) &&
        nearPayroll20(n("h2_irene"), PAYROLL_2_0_PARAMS.irene_h2, 0.5),
    );
  }
  function checkPool() {
    onMark("pool", nearPayroll20(n("pool"), payrollPool(), 0.5));
  }
  function checkKeel() {
    onMark("keel", nearPayroll20(n("keel"), evenKeelPercent(), 0.05));
  }
  function checkKeelCuts() {
    const pct = evenKeelPercent() / 100;
    onMark(
      "keel_cuts",
      nearPayroll20(n("cut_martha"), PAYROLL_2_0_PARAMS.martha_h2 * pct, 1) &&
        nearPayroll20(n("cut_paul"), PAYROLL_2_0_PARAMS.paul_h2 * pct, 1) &&
        nearPayroll20(n("cut_christina"), PAYROLL_2_0_PARAMS.christina_h2 * pct, 1) &&
        nearPayroll20(n("cut_tiago"), PAYROLL_2_0_PARAMS.tiago_h2 * pct, 1) &&
        nearPayroll20(n("cut_irene"), PAYROLL_2_0_PARAMS.irene_h2 * pct, 1),
    );
  }
  function checkKeelPeople() {
    onMark(
      "keel_people",
      nearPayroll20(n("keel_martha"), remaining.martha, 1) &&
        nearPayroll20(n("keel_paul"), remaining.paul, 1) &&
        nearPayroll20(n("keel_christina"), remaining.christina, 1) &&
        nearPayroll20(n("keel_tiago"), remaining.tiago, 1) &&
        nearPayroll20(n("keel_irene"), remaining.irene, 1),
    );
  }
  function checkStop() {
    const h2 = n("stop_h2");
    const removed = n("stop");
    const after = n("stop_after");
    const closes = n("stop_closes");
    const match = H2.some((v) => nearPayroll20(h2, v, 0.5));
    const diff = h2 - PAYROLL_2_0_PARAMS.shortfall_target;
    onMark(
      "stop",
      match &&
        nearPayroll20(removed, h2, 0.5) &&
        nearPayroll20(after, 0, 0.5) &&
        nearPayroll20(n("stop_diff"), diff, 0.5) &&
        nearPayroll20(n("stop_diff_pct"), (100 * diff) / PAYROLL_2_0_PARAMS.shortfall_target, 0.1) &&
        closes === (h2 + 1e-9 >= PAYROLL_2_0_PARAMS.shortfall_target ? 1 : 0),
    );
  }
  function checkD4() {
    const removed = n("stop_h2");
    const match = H2.some((v) => nearPayroll20(removed, v, 0.5));
    onMark(
      "d4",
      nearPayroll20(n("fy_rev"), year.revenue, 1) &&
        nearPayroll20(n("fy_exp"), year.expenses, 1) &&
        nearPayroll20(n("fy_pay_keel"), year.h2AllSix - PAYROLL_2_0_PARAMS.shortfall_target + year.h1Payroll, 1) &&
        match &&
        nearPayroll20(n("fy_pay_stop"), year.h1Payroll + year.h2AllSix - removed, 1) &&
        nearPayroll20(n("profit_keel"), payrollProjectedProfit("keel"), 1) &&
        nearPayroll20(n("profit_stop"), payrollProjectedProfit("stop", removed), 1),
    );
  }
  function checkD5() {
    onMark(
      "d5",
      nearPayroll20(n("slope"), payrollTrendSlope(), 1) && nearPayroll20(n("proj_2020"), payrollTrend2020Precut(), 1),
    );
  }
  function checkTwist() {
    onMark(
      "twist",
      nearPayroll20(n("at_risk"), payrollAtRiskGrowth(), 1) && nearPayroll20(n("twist_net"), twist.A, 1),
    );
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="payroll-2-0" />
      <p className={styles.lede}><CaseTerms caseId="payroll-2-0" text="Walk D1–D5. Checks mark ✓ or try again and do not name a payroll path." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="payroll-2-0" text="D1 — Remaining 2019 pay by employee ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Martha <input value={fields.h2_martha ?? ""} onChange={(e) => onField("h2_martha", e.target.value)} />
          </label>
          <label>
            Paul <input value={fields.h2_paul ?? ""} onChange={(e) => onField("h2_paul", e.target.value)} />
          </label>
          <label>
            Christina{" "}
            <input value={fields.h2_christina ?? ""} onChange={(e) => onField("h2_christina", e.target.value)} />
          </label>
          <label>
            Tiago <input value={fields.h2_tiago ?? ""} onChange={(e) => onField("h2_tiago", e.target.value)} />
          </label>
          <label>
            Irene <input value={fields.h2_irene ?? ""} onChange={(e) => onField("h2_irene", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="Appendix C — Five-employee remaining-pay pool ($)" /></h3>
        <label>
          Pool <input value={fields.pool ?? ""} onChange={(e) => onField("pool", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkPool}>
          Check pool
        </button>
        {marks.pool && <p>{marks.pool}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="D3 — Even Keel percent that removes the $25,000 target" /></h3>
        <label>
          <CaseTerms caseId="payroll-2-0" text="Percent" /> <input value={fields.keel ?? ""} onChange={(e) => onField("keel", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkKeel}>
          Check percent
        </button>
        {marks.keel && <p>{marks.keel}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="D3 — Even Keel dollar cut, employee by employee ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Martha <input value={fields.cut_martha ?? ""} onChange={(e) => onField("cut_martha", e.target.value)} />
          </label>
          <label>
            Paul <input value={fields.cut_paul ?? ""} onChange={(e) => onField("cut_paul", e.target.value)} />
          </label>
          <label>
            Christina{" "}
            <input value={fields.cut_christina ?? ""} onChange={(e) => onField("cut_christina", e.target.value)} />
          </label>
          <label>
            Tiago <input value={fields.cut_tiago ?? ""} onChange={(e) => onField("cut_tiago", e.target.value)} />
          </label>
          <label>
            Irene <input value={fields.cut_irene ?? ""} onChange={(e) => onField("cut_irene", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkKeelCuts}>
          Check Even Keel cuts
        </button>
        {marks.keel_cuts && <p>{marks.keel_cuts}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="D3 — Even Keel remaining pay, employee by employee ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Martha <input value={fields.keel_martha ?? ""} onChange={(e) => onField("keel_martha", e.target.value)} />
          </label>
          <label>
            Paul <input value={fields.keel_paul ?? ""} onChange={(e) => onField("keel_paul", e.target.value)} />
          </label>
          <label>
            Christina{" "}
            <input value={fields.keel_christina ?? ""} onChange={(e) => onField("keel_christina", e.target.value)} />
          </label>
          <label>
            Tiago <input value={fields.keel_tiago ?? ""} onChange={(e) => onField("keel_tiago", e.target.value)} />
          </label>
          <label>
            Irene <input value={fields.keel_irene ?? ""} onChange={(e) => onField("keel_irene", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkKeelPeople}>
          Check Even Keel remaining
        </button>
        {marks.keel_people && <p>{marks.keel_people}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="D2 — Full Stop remaining pay for the employee you are testing" /></h3>
        <p className={styles.lede}><CaseTerms caseId="payroll-2-0" text="Enter that person&apos;s H2 remaining pay, the dollars removed, remaining pay after the cut, and 1 if that remaining pay closes the $25,000 target (0 if it does not)." /></p>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="payroll-2-0" text="Remaining H2 pay" />{" "}
            <input value={fields.stop_h2 ?? ""} onChange={(e) => onField("stop_h2", e.target.value)} />
          </label>
          <label>
            Dollars removed <input value={fields.stop ?? ""} onChange={(e) => onField("stop", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="payroll-2-0" text="Remaining pay after cut" />{" "}
            <input value={fields.stop_after ?? ""} onChange={(e) => onField("stop_after", e.target.value)} />
          </label>
          <label>
            Difference from $25,000 (+ over, − under){" "}
            <input value={fields.stop_diff ?? ""} onChange={(e) => onField("stop_diff", e.target.value)} />
          </label>
          <label>
            That difference as a <CaseTerms caseId="payroll-2-0" text="percent" /> of $25,000{" "}
            <input value={fields.stop_diff_pct ?? ""} onChange={(e) => onField("stop_diff_pct", e.target.value)} />
          </label>
          <label>
            Closes $25,000? (1 or 0){" "}
            <input value={fields.stop_closes ?? ""} onChange={(e) => onField("stop_closes", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkStop}>
          Check Full Stop remaining pay
        </button>
        {marks.stop && <p>{marks.stop}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="D4 — Full-year projection and end-of-2019 profit ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Full-year <CaseTerms caseId="payroll-2-0" text="revenue" /> <input value={fields.fy_rev ?? ""} onChange={(e) => onField("fy_rev", e.target.value)} />
          </label>
          <label>
            Full-year expenses <input value={fields.fy_exp ?? ""} onChange={(e) => onField("fy_exp", e.target.value)} />
          </label>
          <label>
            Full-year <CaseTerms caseId="payroll-2-0" text="payroll" /> under <CaseTerms caseId="payroll-2-0" text="Even Keel" />{" "}
            <input value={fields.fy_pay_keel ?? ""} onChange={(e) => onField("fy_pay_keel", e.target.value)} />
          </label>
          <label>
            Full-year <CaseTerms caseId="payroll-2-0" text="payroll" /> under <CaseTerms caseId="payroll-2-0" text="Full Stop" /> for the employee tested above{" "}
            <input value={fields.fy_pay_stop ?? ""} onChange={(e) => onField("fy_pay_stop", e.target.value)} />
          </label>
          <label>
            Profit under <CaseTerms caseId="payroll-2-0" text="Even Keel" />{" "}
            <input value={fields.profit_keel ?? ""} onChange={(e) => onField("profit_keel", e.target.value)} />
          </label>
          <label>
            Profit under <CaseTerms caseId="payroll-2-0" text="Full Stop" /> for the employee tested above{" "}
            <input value={fields.profit_stop ?? ""} onChange={(e) => onField("profit_stop", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="D5 — Trend slope (2011 to 2018) and 2020 projection before a cut" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="payroll-2-0" text="Slope" /> ($ per year) <input value={fields.slope ?? ""} onChange={(e) => onField("slope", e.target.value)} />
          </label>
          <label>
            2020 projection <input value={fields.proj_2020 ?? ""} onChange={(e) => onField("proj_2020", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD5}>
          Check D5
        </button>
        {marks.d5 && <p>{marks.d5}</p>}

        <h3><CaseTerms caseId="payroll-2-0" text="Twist — at-risk growth and net remaining benefit ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            At-risk growth <input value={fields.at_risk ?? ""} onChange={(e) => onField("at_risk", e.target.value)} />
          </label>
          <label>
            Net benefit <input value={fields.twist_net ?? ""} onChange={(e) => onField("twist_net", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwist}>
          Check twist
        </button>
        {marks.twist && <p>{marks.twist}</p>}
      </article>
    </section>
  );
}
