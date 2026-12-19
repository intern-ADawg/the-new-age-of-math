import {
  CODEBREAKER_PARAMS,
  evaluateCodebreakerTwist,
  expectedD1,
  expectedD4,
  expectedD7,
  nearCodebreaker,
} from "../../cases/codebreaker/model";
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

export function CodebreakerNotebook({ fields, marks, onField, onMark }: Props) {
  const d1 = expectedD1();
  const d4 = expectedD4();
  const d7 = expectedD7();
  const twist = evaluateCodebreakerTwist();

  function checkD1() {
    const kA = num(fields.d1_kA ?? "");
    const kB = num(fields.d1_kB ?? "");
    const okA = kA > 0 && nearCodebreaker(Math.log10(kA), Math.log10(d1.kA), 0.05);
    const okB = nearCodebreaker(kB, d1.kB, 0.5);
    onMark("d1", okA && okB);
  }

  function checkD4() {
    const totalA = num(fields.d4_totalA ?? "");
    const totalB = num(fields.d4_totalB ?? "");
    onMark("d4", nearCodebreaker(totalA, d4.totalA, 1) && nearCodebreaker(totalB, d4.totalB, 1));
  }

  function checkD7() {
    const pA = num(fields.d7_pA ?? "");
    const pB = num(fields.d7_pB ?? "");
    const okA = nearCodebreaker(pA, d7.probZeroA, 0.02);
    const okB = nearCodebreaker(pB, d7.probZeroB, 0.02);
    onMark("d7", okA && okB);
  }

  function checkTwist() {
    const bitsA = num(fields.twist_bitsA ?? "");
    const bitsB = num(fields.twist_bitsB ?? "");
    onMark(
      "twist",
      nearCodebreaker(bitsA, Math.round(twist.securityBitsA * 10) / 10, 1) &&
        nearCodebreaker(bitsB, Math.round(twist.securityBitsB * 10) / 10, 0.5),
    );
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="codebreaker" />
      <p className={styles.lede}><CaseTerms caseId="codebreaker" text="Stepped deliverables aligned to D1–D8. Checks confirm arithmetic only — they will not tell you which cipher wins or which metric governs D8." /></p>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="codebreaker" text="D1 — One-time keyspace" /></h4>
        <p className={styles.goal}><CaseTerms caseId="codebreaker" text={"Option A: 26! × multiplier search bound. Option B: skip count for the weaker Appendix C message (Convention 1)."} /></p>
        <div className={styles.fields}>
          <label>
            <CaseTerms caseId="codebreaker" text="Keyspace A (scientific notation OK as coefficient)" />
            <input value={fields.d1_kA ?? ""} onChange={(e) => onField("d1_kA", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="codebreaker" text="Keyspace B (weaker message)" />
            <input value={fields.d1_kB ?? ""} onChange={(e) => onField("d1_kB", e.target.value)} />
            <span>{marks.d1 ?? ""}</span>
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
      </div>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="codebreaker" text="D4 — Handwritten character totals" /></h4>
        <p className={styles.goal}>
          <CaseTerms caseId="codebreaker" text={`Both Appendix C messages combined. Option A uses multiplier ${CODEBREAKER_PARAMS.multiplier}; Option B counts every character including spaces.`} />
        </p>
        <div className={styles.fields}>
          <label>
            Total chars — Option A
            <input value={fields.d4_totalA ?? ""} onChange={(e) => onField("d4_totalA", e.target.value)} />
          </label>
          <label>
            Total chars — Option B
            <input value={fields.d4_totalB ?? ""} onChange={(e) => onField("d4_totalB", e.target.value)} />
            <span>{marks.d4 ?? ""}</span>
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
      </div>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="codebreaker" text="D7 — Zero-error transcription (Convention 4)" /></h4>
        <p className={styles.goal}>
          Probability both messages arrive with zero character errors at {(CODEBREAKER_PARAMS.char_error_rate * 100).toFixed(2)}%
          per character. Do not confuse this with D8&apos;s metric choice.
        </p>
        <div className={styles.fields}>
          <label>
            P(zero errors) — Option A
            <input value={fields.d7_pA ?? ""} onChange={(e) => onField("d7_pA", e.target.value)} />
          </label>
          <label>
            P(zero errors) — Option B
            <input value={fields.d7_pB ?? ""} onChange={(e) => onField("d7_pB", e.target.value)} />
            <span>{marks.d7 ?? ""}</span>
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD7}>
          Check D7
        </button>
      </div>

      <div className={styles.stepbox}>
        <h4><CaseTerms caseId="codebreaker" text="Twist axis — Security bits (facilitator context)" /></h4>
        <p className={styles.goal}><CaseTerms caseId="codebreaker" text={"log₂(keyspace) for each option on the disclosed second axis. This is not the graded primary metric."} /></p>
        <div className={styles.fields}>
          <label>
            <CaseTerms caseId="codebreaker" text="Security bits — A" />
            <input value={fields.twist_bitsA ?? ""} onChange={(e) => onField("twist_bitsA", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="codebreaker" text="Security bits — B (weakest)" />
            <input value={fields.twist_bitsB ?? ""} onChange={(e) => onField("twist_bitsB", e.target.value)} />
            <span>{marks.twist ?? ""}</span>
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwist}>
          Check twist axis
        </button>
      </div>
    </section>
  );
}