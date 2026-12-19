import {
  CONTESTED,
  ELECTORAL_PARAMS,
  ELECTORAL_QA_SAMPLE_STATES,
  ELECTORAL_VOTES_NEEDED,
  electoralAlreadyLeaningEv,
  electoralBaseEv,
  electoralHalfDaysToFlip,
  electoralLockedPeakenEv,
  electoralQaSampleWalkthrough,
  electoralVisitCost,
  evaluateElectoral,
  evaluateElectoralTwist,
  nearElectoral,
} from "../../cases/electoral-college/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

const KEY_STATES = ["Florida", "Texas", "Pennsylvania", "Nevada", "Wisconsin", "Indiana"] as const;

function stateRow(name: string) {
  return CONTESTED.find((row) => row[0] === name)!;
}

export function ElectoralCollegeNotebook({ fields, marks, onField, onMark }: Props) {
  const base = evaluateElectoral();
  const twist = evaluateElectoralTwist();
  const sample = electoralQaSampleWalkthrough();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkQaPieces() {
    onMark(
      "qa_pieces",
      nearElectoral(n("qa_locked_ev"), electoralLockedPeakenEv(), 0.1) &&
        nearElectoral(n("qa_votes_needed"), ELECTORAL_VOTES_NEEDED, 0.1) &&
        nearElectoral(n("qa_budget_start"), ELECTORAL_PARAMS.budget, 1),
    );
  }
  function checkQaHalf() {
    onMark(
      "qa_half",
      sample.rows.every((row) => nearElectoral(n(`qa_hd_${row.name}`), row.halfDays, 0.1)),
    );
  }
  function checkQaCost() {
    onMark(
      "qa_cost",
      sample.rows.every((row) => nearElectoral(n(`qa_cost_${row.name}`), row.cost, 1)),
    );
  }
  function checkQaGained() {
    onMark(
      "qa_gained",
      sample.rows.every((row) => nearElectoral(n(`qa_gain_${row.name}`), row.evGained, 0.1)) &&
        nearElectoral(n("qa_gain_total"), sample.evGained, 0.1),
    );
  }
  function checkQaBudget() {
    onMark(
      "qa_budget",
      sample.rows.every(
        (row) =>
          nearElectoral(n(`qa_spent_${row.name}`), row.spent, 1) &&
          nearElectoral(n(`qa_left_${row.name}`), row.remaining, 1),
      ),
    );
  }
  function checkQaEff() {
    onMark(
      "qa_eff",
      sample.rows.every(
        (row) =>
          nearElectoral(n(`qa_cpe_${row.name}`), row.costPerEv, 2) &&
          nearElectoral(n(`qa_cpp_${row.name}`), row.costPerPoint, 2),
      ),
    );
  }
  function checkLocked() {
    onMark("locked", nearElectoral(n("locked_ev"), electoralLockedPeakenEv(), 0.1));
  }
  function checkLean() {
    onMark(
      "lean",
      nearElectoral(n("lean_ev"), electoralAlreadyLeaningEv(), 0.1) &&
        nearElectoral(n("base_ev"), electoralBaseEv(), 0.1),
    );
  }
  function checkHalf() {
    const ok = KEY_STATES.every((name) => {
      const row = stateRow(name);
      const want = electoralHalfDaysToFlip(row[2], row[3], row[4], ELECTORAL_PARAMS.swing_rate);
      return want !== null && nearElectoral(n(`hd_${name}`), want, 0.1);
    });
    onMark("half", ok);
  }
  function checkCost() {
    const ok = KEY_STATES.every((name) => {
      const row = stateRow(name);
      const hd = electoralHalfDaysToFlip(row[2], row[3], row[4], ELECTORAL_PARAMS.swing_rate);
      return hd !== null && nearElectoral(n(`cost_${name}`), electoralVisitCost(hd), 1);
    });
    onMark("cost", ok);
  }
  function checkBudget() {
    const spentA = electoralVisitCost(4) + electoralVisitCost(6);
    const spentB = electoralVisitCost(1) + electoralVisitCost(2) + electoralVisitCost(3);
    onMark(
      "budget",
      nearElectoral(n("spent_a"), spentA, 1) &&
        nearElectoral(n("spent_b"), spentB, 1) &&
        nearElectoral(n("left_a"), ELECTORAL_PARAMS.budget - spentA, 1) &&
        nearElectoral(n("left_b"), ELECTORAL_PARAMS.budget - spentB, 1),
    );
  }
  function checkEv() {
    onMark(
      "ev",
      nearElectoral(n("ev_a"), base.A) &&
        nearElectoral(n("ev_b"), base.B) &&
        nearElectoral(n("need_a"), base.A - 270, 1) &&
        nearElectoral(n("need_b"), base.B - 270, 1) &&
        nearElectoral(n("pct_a"), (100 * base.A) / 538, 0.2) &&
        nearElectoral(n("pct_b"), (100 * base.B) / 538, 0.2),
    );
  }
  function checkEff() {
    const fl = electoralVisitCost(6) / 30;
    const tx = electoralVisitCost(4) / 40;
    const pa = electoralVisitCost(1) / 19;
    onMark(
      "eff",
      nearElectoral(n("cpe_fl"), fl, 2) && nearElectoral(n("cpe_tx"), tx, 2) && nearElectoral(n("cpe_pa"), pa, 2),
    );
  }
  function checkTwistEv() {
    onMark("twist_ev", nearElectoral(n("twist_ev_a"), twist.A) && nearElectoral(n("twist_ev_b"), twist.B));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="electoral-college" />
      <p className={styles.lede}>
        <CaseTerms
          caseId="electoral-college"
          text="Walk the published D1–D4 tables. Checks mark ✓ or try again and do not name a strategy."
        />
      </p>
      <article className={styles.card}>
        <h3>
          <CaseTerms caseId="electoral-college" text="Method check — break the problem down and solve it" />
        </h3>
        <p className={styles.lede}>
          <CaseTerms
            caseId="electoral-college"
            text="Show that you can break the problem down and solve it. Name the pieces, then work the method on three contested states of different sizes and margins: Texas, Pennsylvania, and Nevada. You do not fill every contested state. Checks mark ✓ or try again and do not name a strategy."
          />
        </p>

        <h3>
          <CaseTerms caseId="electoral-college" text="Name the pieces" />
        </h3>
        <p className={styles.lede}>
          <CaseTerms
            caseId="electoral-college"
            text="Enter locked electoral votes, electoral votes needed to win, and the remaining travel budget that the running budget starts from. Half-days to flip a state, visit cost, running budget, and electoral votes gained come next on the sample states."
          />
        </p>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="electoral-college" text="Locked electoral votes" />{" "}
            <input value={fields.qa_locked_ev ?? ""} onChange={(e) => onField("qa_locked_ev", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Electoral votes needed" />{" "}
            <input value={fields.qa_votes_needed ?? ""} onChange={(e) => onField("qa_votes_needed", e.target.value)} />
          </label>
          <label>
            Running budget start ($){" "}
            <input value={fields.qa_budget_start ?? ""} onChange={(e) => onField("qa_budget_start", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkQaPieces}>
          Check named pieces
        </button>
        {marks.qa_pieces && <p>{marks.qa_pieces}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Sample walkthrough — half-days to flip" />
        </h3>
        <p className={styles.lede}>
          <CaseTerms
            caseId="electoral-college"
            text="For each sample state, enter the minimum half-days needed so Peaken's projected share exceeds Farnsworth's, using the swing rate and the undecided pool."
          />
        </p>
        <div className={styles.grid2}>
          {ELECTORAL_QA_SAMPLE_STATES.map((name) => (
            <label key={name}>
              {name} <CaseTerms caseId="electoral-college" text="half-days" />{" "}
              <input value={fields[`qa_hd_${name}`] ?? ""} onChange={(e) => onField(`qa_hd_${name}`, e.target.value)} />
            </label>
          ))}
        </div>
        <button type="button" className={styles.btn} onClick={checkQaHalf}>
          Check sample half-days
        </button>
        {marks.qa_half && <p>{marks.qa_half}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Sample walkthrough — visit cost ($)" />
        </h3>
        <div className={styles.grid2}>
          {ELECTORAL_QA_SAMPLE_STATES.map((name) => (
            <label key={name}>
              {name} visit cost{" "}
              <input
                value={fields[`qa_cost_${name}`] ?? ""}
                onChange={(e) => onField(`qa_cost_${name}`, e.target.value)}
              />
            </label>
          ))}
        </div>
        <button type="button" className={styles.btn} onClick={checkQaCost}>
          Check sample visit cost
        </button>
        {marks.qa_cost && <p>{marks.qa_cost}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Sample walkthrough — electoral votes gained" />
        </h3>
        <div className={styles.grid2}>
          {ELECTORAL_QA_SAMPLE_STATES.map((name) => (
            <label key={name}>
              {name} <CaseTerms caseId="electoral-college" text="electoral votes" /> gained{" "}
              <input
                value={fields[`qa_gain_${name}`] ?? ""}
                onChange={(e) => onField(`qa_gain_${name}`, e.target.value)}
              />
            </label>
          ))}
          <label>
            Total <CaseTerms caseId="electoral-college" text="electoral votes" /> gained{" "}
            <input value={fields.qa_gain_total ?? ""} onChange={(e) => onField("qa_gain_total", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkQaGained}>
          Check sample electoral votes gained
        </button>
        {marks.qa_gained && <p>{marks.qa_gained}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Sample walkthrough — running budget ($)" />
        </h3>
        <p className={styles.lede}>
          <CaseTerms
            caseId="electoral-college"
            text="Visit the three sample states in the order Texas, Pennsylvania, then Nevada. After each visit, enter the running budget spent and the running budget remaining."
          />
        </p>
        <div className={styles.grid2}>
          {ELECTORAL_QA_SAMPLE_STATES.map((name) => (
            <label key={`${name}-spent`}>
              After {name} spent{" "}
              <input
                value={fields[`qa_spent_${name}`] ?? ""}
                onChange={(e) => onField(`qa_spent_${name}`, e.target.value)}
              />
            </label>
          ))}
          {ELECTORAL_QA_SAMPLE_STATES.map((name) => (
            <label key={`${name}-left`}>
              After {name} remaining{" "}
              <input
                value={fields[`qa_left_${name}`] ?? ""}
                onChange={(e) => onField(`qa_left_${name}`, e.target.value)}
              />
            </label>
          ))}
        </div>
        <button type="button" className={styles.btn} onClick={checkQaBudget}>
          Check sample running budget
        </button>
        {marks.qa_budget && <p>{marks.qa_budget}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Sample walkthrough — cost per electoral vote and cost per point ($)" />
        </h3>
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>
                  <CaseTerms caseId="electoral-college" text={"State"} />
                </th>
                <th>
                  <CaseTerms caseId="electoral-college" text={"Cost per EV ($)"} />
                </th>
                <th>
                  <CaseTerms caseId="electoral-college" text={"Cost per point ($)"} />
                </th>
              </tr>
            </thead>
            <tbody>
              {ELECTORAL_QA_SAMPLE_STATES.map((name) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>
                    <input
                      value={fields[`qa_cpe_${name}`] ?? ""}
                      onChange={(e) => onField(`qa_cpe_${name}`, e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      value={fields[`qa_cpp_${name}`] ?? ""}
                      onChange={(e) => onField(`qa_cpp_${name}`, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="button" className={styles.btn} onClick={checkQaEff}>
          Check sample cost efficiency
        </button>
        {marks.qa_eff && <p>{marks.qa_eff}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Locked Peaken electoral votes" />
        </h3>
        <label>
          <CaseTerms caseId="electoral-college" text="Locked EV" />{" "}
          <input value={fields.locked_ev ?? ""} onChange={(e) => onField("locked_ev", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkLocked}>
          Check locked EV
        </button>
        {marks.locked && <p>{marks.locked}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Already-leaning contested EV and starting EV" />
        </h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="electoral-college" text="Already leaning EV" />{" "}
            <input value={fields.lean_ev ?? ""} onChange={(e) => onField("lean_ev", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Starting EV before visits" />{" "}
            <input value={fields.base_ev ?? ""} onChange={(e) => onField("base_ev", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkLean}>
          Check starting EV
        </button>
        {marks.lean && <p>{marks.lean}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="D2 — Half-days to flip" />
        </h3>
        <div className={styles.grid2}>
          {KEY_STATES.map((name) => (
            <label key={name}>
              {name}{" "}
              <input value={fields[`hd_${name}`] ?? ""} onChange={(e) => onField(`hd_${name}`, e.target.value)} />
            </label>
          ))}
        </div>
        <button type="button" className={styles.btn} onClick={checkHalf}>
          Check half-days
        </button>
        {marks.half && <p>{marks.half}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="D1 — Visit cost ($)" />
        </h3>
        <div className={styles.grid2}>
          {KEY_STATES.map((name) => (
            <label key={name}>
              {name}{" "}
              <input value={fields[`cost_${name}`] ?? ""} onChange={(e) => onField(`cost_${name}`, e.target.value)} />
            </label>
          ))}
        </div>
        <button type="button" className={styles.btn} onClick={checkCost}>
          Check visit cost
        </button>
        {marks.cost && <p>{marks.cost}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="D1 — Running budget ($)" />
        </h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="electoral-college" text="Big-Prize spent" /> <input value={fields.spent_a ?? ""} onChange={(e) => onField("spent_a", e.target.value)} />
          </label>
          <label>
            Margin spent <input value={fields.spent_b ?? ""} onChange={(e) => onField("spent_b", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Big-Prize remaining" />{" "}
            <input value={fields.left_a ?? ""} onChange={(e) => onField("left_a", e.target.value)} />
          </label>
          <label>
            Margin remaining <input value={fields.left_b ?? ""} onChange={(e) => onField("left_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkBudget}>
          Check running budget
        </button>
        {marks.budget && <p>{marks.budget}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="D3 — Electoral votes vs 270, and percent of 538" />
        </h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="electoral-college" text="Big-Prize EV" />{" "}
            <input value={fields.ev_a ?? ""} onChange={(e) => onField("ev_a", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Margin EV" />{" "}
            <input value={fields.ev_b ?? ""} onChange={(e) => onField("ev_b", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Big-Prize EV minus 270" />{" "}
            <input value={fields.need_a ?? ""} onChange={(e) => onField("need_a", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Margin EV minus 270" />{" "}
            <input value={fields.need_b ?? ""} onChange={(e) => onField("need_b", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="electoral-college" text="Big-Prize % of 538" /> <input value={fields.pct_a ?? ""} onChange={(e) => onField("pct_a", e.target.value)} />
          </label>
          <label>
            Margin % of 538 <input value={fields.pct_b ?? ""} onChange={(e) => onField("pct_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkEv}>
          Check EV totals
        </button>
        {marks.ev && <p>{marks.ev}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="D4 — Cost per electoral vote ($)" />
        </h3>
        <div className={styles.grid2}>
          <label>
            Florida <input value={fields.cpe_fl ?? ""} onChange={(e) => onField("cpe_fl", e.target.value)} />
          </label>
          <label>
            Texas <input value={fields.cpe_tx ?? ""} onChange={(e) => onField("cpe_tx", e.target.value)} />
          </label>
          <label>
            Pennsylvania <input value={fields.cpe_pa ?? ""} onChange={(e) => onField("cpe_pa", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkEff}>
          Check cost efficiency
        </button>
        {marks.eff && <p>{marks.eff}</p>}

        <h3>
          <CaseTerms caseId="electoral-college" text="Twist — Indiana correction" />
        </h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="electoral-college" text="Big-Prize" /> <input value={fields.twist_ev_a ?? ""} onChange={(e) => onField("twist_ev_a", e.target.value)} />
          </label>
          <label>
            Margin <input value={fields.twist_ev_b ?? ""} onChange={(e) => onField("twist_ev_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTwistEv}>
          Check twist EV
        </button>
        {marks.twist_ev && <p>{marks.twist_ev}</p>}
      </article>
    </section>
  );
}
