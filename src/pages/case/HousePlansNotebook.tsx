import {
  evaluateHousePlans,
  evaluateHousePlansTwist,
  housePlansAmenityFits,
  housePlansBuildCosts,
  housePlansTierCosts,
  HOUSE_PLANS_PARAMS,
  nearHousePlans,
  trueCeiling,
} from "../../cases/house-plans/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function HousePlansNotebook({ fields, marks, onField, onMark }: Props) {
  const tiers = housePlansTierCosts();
  const builds = housePlansBuildCosts();
  const fits = housePlansAmenityFits();
  const base = evaluateHousePlans();
  const twist = evaluateHousePlansTwist();
  const twistBuilds = housePlansBuildCosts(1 + HOUSE_PLANS_PARAMS.twist_lumber_increase_pct / 100);

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkD1() {
    onMark(
      "d1",
      nearHousePlans(n("d1_a"), HOUSE_PLANS_PARAMS.farmhouse_sqft, 0.5) &&
        nearHousePlans(n("d1_b"), HOUSE_PLANS_PARAMS.ranch_sqft, 0.5),
    );
  }
  function checkD2() {
    onMark("d2", nearHousePlans(n("d2"), trueCeiling(), 0.5));
  }
  function checkTiers() {
    onMark(
      "tiers",
      nearHousePlans(n("farm_std"), tiers.farmhouse.standard, 1) &&
        nearHousePlans(n("farm_plus"), tiers.farmhouse.plus, 1) &&
        nearHousePlans(n("farm_lux"), tiers.farmhouse.luxury, 1) &&
        nearHousePlans(n("ranch_std"), tiers.ranch.standard, 1) &&
        nearHousePlans(n("ranch_plus"), tiers.ranch.plus, 1) &&
        nearHousePlans(n("ranch_lux"), tiers.ranch.luxury, 1),
    );
  }
  function checkAfford() {
    onMark(
      "afford",
      nearHousePlans(n("tier_farm"), fits.farmTier, 0.1) && nearHousePlans(n("tier_ranch"), fits.ranchTier, 0.1),
    );
  }
  function checkD3() {
    onMark(
      "d3",
      nearHousePlans(n("d3_a"), builds.farmhouse.cost, 1) && nearHousePlans(n("d3_b"), builds.ranch.cost, 1),
    );
  }
  function checkRemain() {
    onMark(
      "remain",
      nearHousePlans(n("remain_farm"), fits.farmRemain, 1) && nearHousePlans(n("remain_ranch"), fits.ranchRemain, 1),
    );
  }
  function checkAmenity() {
    onMark(
      "amenity",
      nearHousePlans(n("amen_farm"), fits.farmAmenity, 1) &&
        nearHousePlans(n("amen_ranch"), fits.ranchAmenity, 1) &&
        nearHousePlans(n("total_farm"), fits.farmTotal, 1) &&
        nearHousePlans(n("total_ranch"), fits.ranchTotal, 1),
    );
  }
  function checkD4() {
    onMark("d4", nearHousePlans(n("d4_a"), base.A, 0.05) && nearHousePlans(n("d4_b"), base.B, 0.05));
  }
  function checkTwist() {
    onMark(
      "twist",
      nearHousePlans(n("twist_a"), twistBuilds.farmhouse.cost, 1) &&
        nearHousePlans(n("twist_b"), twistBuilds.ranch.cost, 1) &&
        nearHousePlans(n("twist_pct_a"), twist.A, 0.05) &&
        nearHousePlans(n("twist_pct_b"), twist.B, 0.05),
    );
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="house-plans" />
      <p className={styles.lede}><CaseTerms caseId="house-plans" text="Walk D1–D4. Checks mark ✓ or try again and do not name a floor plan." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="house-plans" text="D1 — Heated square footage (Ranch as the sum of its two floors)" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse <input value={fields.d1_a ?? ""} onChange={(e) => onField("d1_a", e.target.value)} />
          </label>
          <label>
            Ranch Estate <input value={fields.d1_b ?? ""} onChange={(e) => onField("d1_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="house-plans" text="D2 — True spending ceiling ($)" /></h3>
        <label>
          Ceiling <input value={fields.d2 ?? ""} onChange={(e) => onField("d2", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkD2}>
          Check D2
        </button>
        {marks.d2 && <p>{marks.d2}</p>}

        <h3><CaseTerms caseId="house-plans" text="Build cost at each finish tier ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse Standard{" "}
            <input value={fields.farm_std ?? ""} onChange={(e) => onField("farm_std", e.target.value)} />
          </label>
          <label>
            Farmhouse Plus <input value={fields.farm_plus ?? ""} onChange={(e) => onField("farm_plus", e.target.value)} />
          </label>
          <label>
            Farmhouse Luxury <input value={fields.farm_lux ?? ""} onChange={(e) => onField("farm_lux", e.target.value)} />
          </label>
          <label>
            Ranch Standard <input value={fields.ranch_std ?? ""} onChange={(e) => onField("ranch_std", e.target.value)} />
          </label>
          <label>
            Ranch Plus <input value={fields.ranch_plus ?? ""} onChange={(e) => onField("ranch_plus", e.target.value)} />
          </label>
          <label>
            Ranch Luxury <input value={fields.ranch_lux ?? ""} onChange={(e) => onField("ranch_lux", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTiers}>
          Check tier costs
        </button>
        {marks.tiers && <p>{marks.tiers}</p>}

        <h3><CaseTerms caseId="house-plans" text="D3 — Most upgraded tier each plan can afford (1 Standard, 2 Plus, 3 Luxury)" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="house-plans" text="Farmhouse tier" /> <input value={fields.tier_farm ?? ""} onChange={(e) => onField("tier_farm", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="house-plans" text="Ranch tier" /> <input value={fields.tier_ranch ?? ""} onChange={(e) => onField("tier_ranch", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkAfford}>
          Check affordable tier
        </button>
        {marks.afford && <p>{marks.afford}</p>}

        <h3><CaseTerms caseId="house-plans" text="D3 — Build cost at the most upgraded affordable tier ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse <input value={fields.d3_a ?? ""} onChange={(e) => onField("d3_a", e.target.value)} />
          </label>
          <label>
            Ranch Estate <input value={fields.d3_b ?? ""} onChange={(e) => onField("d3_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD3}>
          Check D3
        </button>
        {marks.d3 && <p>{marks.d3}</p>}

        <h3><CaseTerms caseId="house-plans" text="Budget remaining after the build ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse <input value={fields.remain_farm ?? ""} onChange={(e) => onField("remain_farm", e.target.value)} />
          </label>
          <label>
            Ranch Estate{" "}
            <input value={fields.remain_ranch ?? ""} onChange={(e) => onField("remain_ranch", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkRemain}>
          Check remainder
        </button>
        {marks.remain && <p>{marks.remain}</p>}

        <h3><CaseTerms caseId="house-plans" text="D4 — Amenity package that fits the remainder, and final total ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse <CaseTerms caseId="house-plans" text="amenities" />{" "}
            <input value={fields.amen_farm ?? ""} onChange={(e) => onField("amen_farm", e.target.value)} />
          </label>
          <label>
            Ranch <CaseTerms caseId="house-plans" text="amenities" />{" "}
            <input value={fields.amen_ranch ?? ""} onChange={(e) => onField("amen_ranch", e.target.value)} />
          </label>
          <label>
            Farmhouse total <input value={fields.total_farm ?? ""} onChange={(e) => onField("total_farm", e.target.value)} />
          </label>
          <label>
            Ranch total <input value={fields.total_ranch ?? ""} onChange={(e) => onField("total_ranch", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkAmenity}>
          Check amenities
        </button>
        {marks.amenity && <p>{marks.amenity}</p>}

        <h3><CaseTerms caseId="house-plans" text="D4 — Total project cost as a percent of the ceiling" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse % <input value={fields.d4_a ?? ""} onChange={(e) => onField("d4_a", e.target.value)} />
          </label>
          <label>
            Ranch Estate % <input value={fields.d4_b ?? ""} onChange={(e) => onField("d4_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}

        <h3><CaseTerms caseId="house-plans" text="Twist — lumber increase build costs and percents" /></h3>
        <div className={styles.grid2}>
          <label>
            Farmhouse build <input value={fields.twist_a ?? ""} onChange={(e) => onField("twist_a", e.target.value)} />
          </label>
          <label>
            Ranch build <input value={fields.twist_b ?? ""} onChange={(e) => onField("twist_b", e.target.value)} />
          </label>
          <label>
            Farmhouse % <input value={fields.twist_pct_a ?? ""} onChange={(e) => onField("twist_pct_a", e.target.value)} />
          </label>
          <label>
            Ranch % <input value={fields.twist_pct_b ?? ""} onChange={(e) => onField("twist_pct_b", e.target.value)} />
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
