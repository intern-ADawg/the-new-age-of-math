import { COLD_CHAIN_PARAMS, evaluateColdChainTwist, expectedColdChainBase, nearColdChain } from "../../cases/cold-chain/model";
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

export function ColdChainNotebook({ fields, marks, onField, onMark }: Props) {
  const base = expectedColdChainBase();
  const twist = evaluateColdChainTwist();

  function checkD4() {
    const a = num(fields.d4_inSpecA ?? "");
    const b = num(fields.d4_inSpecB ?? "");
    onMark("d4", nearColdChain(a, base.A, 0.01) && nearColdChain(b, base.B, 0.01));
  }

  function checkTwist() {
    const a = num(fields.twist_inSpecA ?? "");
    const b = num(fields.twist_inSpecB ?? "");
    onMark("twist", nearColdChain(a, twist.A, 0.01) && nearColdChain(b, twist.B, 0.01));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="cold-chain" />
      <p className={styles.lede}><CaseTerms caseId="cold-chain" text="Stepped checks for D4 in-spec dose totals and twist recomputation. Checks use sensitivity_model rules — they do not tell you which order to pick." /></p>

      <article className={styles.card}>
        <h3><CaseTerms caseId="cold-chain" text="D4 — In-spec doses (base route)" /></h3>
        <p style={{ fontSize: "0.9rem", color: "var(--sub)" }}>
          <CaseTerms caseId="cold-chain" text="Opening cost" /> {COLD_CHAIN_PARAMS.opening_cost_h} h · volumes from Appendix D ({COLD_CHAIN_PARAMS.vol_per_dose_cm3}{" "}
          cm³/dose).
        </p>
        <div className={styles.grid2}>
          <label>
            Order A <CaseTerms caseId="cold-chain" text="in-spec" /> doses
            <input value={fields.d4_inSpecA ?? ""} onChange={(e) => onField("d4_inSpecA", e.target.value)} />
          </label>
          <label>
            Order B <CaseTerms caseId="cold-chain" text="in-spec" /> doses
            <input value={fields.d4_inSpecB ?? ""} onChange={(e) => onField("d4_inSpecB", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}
      </article>

      <article className={styles.card}>
        <h3><CaseTerms caseId="cold-chain" text="Twist — After bridge detour" /></h3>
        <p style={{ fontSize: "0.9rem", color: "var(--sub)" }}>
          Motorcycle stops get +{COLD_CHAIN_PARAMS.twist_detour_h} h — <CaseTerms caseId="cold-chain" text="excursions" /> only.
        </p>
        <div className={styles.grid2}>
          <label>
            Order A <CaseTerms caseId="cold-chain" text="in-spec" /> (twist)
            <input value={fields.twist_inSpecA ?? ""} onChange={(e) => onField("twist_inSpecA", e.target.value)} />
          </label>
          <label>
            Order B <CaseTerms caseId="cold-chain" text="in-spec" /> (twist)
            <input value={fields.twist_inSpecB ?? ""} onChange={(e) => onField("twist_inSpecB", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwist}>
          Check twist totals
        </button>
        {marks.twist && <p>{marks.twist}</p>}
      </article>
    </section>
  );
}