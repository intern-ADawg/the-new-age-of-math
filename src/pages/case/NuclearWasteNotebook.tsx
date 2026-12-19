import {
  d1RodsPerContainer,
  d2OrderCost,
  d3MaxCapacity,
  d6LiningCost,
  evaluateNuclearWaste,
  nearNuclearWaste,
  nuclearVolumes,
  safetyRatingPercentDiff,
} from "../../cases/nuclear-waste/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function NuclearWasteNotebook({ fields, marks, onField, onMark }: Props) {
  const vol = nuclearVolumes();
  const d1 = d1RodsPerContainer();
  const d2 = d2OrderCost();
  const d3 = d3MaxCapacity();
  const d6 = d6LiningCost();
  const ratings = evaluateNuclearWaste();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkVol() {
    onMark(
      "vol",
      nearNuclearWaste(n("vol_rod"), vol.rod, 0.002) &&
        nearNuclearWaste(n("vol_barrel"), vol.barrel, 0.05) &&
        nearNuclearWaste(n("vol_crate"), vol.crate, 0.05),
    );
  }
  function checkD1() {
    onMark(
      "d1",
      nearNuclearWaste(n("d1_barrel"), d1.rodsPerBarrel, 0.5) && nearNuclearWaste(n("d1_crate"), d1.rodsPerCrate, 0.5),
    );
  }
  function checkNeeded() {
    onMark(
      "needed",
      nearNuclearWaste(n("barrels_needed"), d2.barrelsNeeded, 0.5) &&
        nearNuclearWaste(n("crates_needed"), d2.cratesNeeded, 0.5),
    );
  }
  function checkTransport() {
    onMark(
      "transport",
      nearNuclearWaste(n("tr_iso"), d2.barrelsNeeded * 164.92, 1) &&
        nearNuclearWaste(n("tr_nu"), d2.cratesNeeded * 103.57, 1),
    );
  }
  function checkD2() {
    onMark(
      "d2",
      nearNuclearWaste(n("d2_iso"), d2.isolationCost, 1) && nearNuclearWaste(n("d2_nu"), d2.nustorageCost, 1),
    );
  }
  function checkD3() {
    onMark(
      "d3",
      nearNuclearWaste(n("d3_iso"), d3.isolationMaxBarrels, 1) &&
        nearNuclearWaste(n("d3_nu"), d3.nustorageMaxCrates, 1),
    );
  }
  function checkRevenue() {
    onMark(
      "rev",
      nearNuclearWaste(n("rev_iso"), d3.isolationRevenue, 2) && nearNuclearWaste(n("rev_nu"), d3.nustorageRevenue, 2),
    );
  }
  function checkD4() {
    onMark(
      "d4",
      nearNuclearWaste(n("d4_a"), ratings.A, 0.05) &&
        nearNuclearWaste(n("d4_b"), ratings.B, 0.05) &&
        nearNuclearWaste(n("d4_pct"), safetyRatingPercentDiff(), 0.05),
    );
  }
  function checkD6() {
    onMark(
      "d6",
      nearNuclearWaste(n("d6_sa"), d6.surfaceArea, 0.2) &&
        nearNuclearWaste(n("d6_one"), d6.perBarrel, 1) &&
        nearNuclearWaste(n("d6_total"), d6.total, 2),
    );
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="nuclear-waste" />
      <p className={styles.lede}><CaseTerms caseId="nuclear-waste" text="Walk D1–D6. Checks mark ✓ or try again and do not name a winning bid." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="nuclear-waste" text="Volumes (cubic feet)" /></h3>
        <div className={styles.grid2}>
          <label>
            Rod <input value={fields.vol_rod ?? ""} onChange={(e) => onField("vol_rod", e.target.value)} />
          </label>
          <label>
            Barrel <input value={fields.vol_barrel ?? ""} onChange={(e) => onField("vol_barrel", e.target.value)} />
          </label>
          <label>
            Crate <input value={fields.vol_crate ?? ""} onChange={(e) => onField("vol_crate", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkVol}>
          Check volumes
        </button>
        {marks.vol && <p>{marks.vol}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D1 — Rods per container" /></h3>
        <div className={styles.grid2}>
          <label>
            Barrel <input value={fields.d1_barrel ?? ""} onChange={(e) => onField("d1_barrel", e.target.value)} />
          </label>
          <label>
            Crate <input value={fields.d1_crate ?? ""} onChange={(e) => onField("d1_crate", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD1}>
          Check D1
        </button>
        {marks.d1 && <p>{marks.d1}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="Barrels and crates needed for 250,000 rods" /></h3>
        <div className={styles.grid2}>
          <label>
            Barrels <input value={fields.barrels_needed ?? ""} onChange={(e) => onField("barrels_needed", e.target.value)} />
          </label>
          <label>
            Crates <input value={fields.crates_needed ?? ""} onChange={(e) => onField("crates_needed", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkNeeded}>
          Check containers needed
        </button>
        {marks.needed && <p>{marks.needed}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D2 — Transport cost for the containers this contract needs ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Isolation <input value={fields.tr_iso ?? ""} onChange={(e) => onField("tr_iso", e.target.value)} />
          </label>
          <label>
            NuStorage <input value={fields.tr_nu ?? ""} onChange={(e) => onField("tr_nu", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTransport}>
          Check transport
        </button>
        {marks.transport && <p>{marks.transport}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D2 — First-year transport and storage cost ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Isolation <input value={fields.d2_iso ?? ""} onChange={(e) => onField("d2_iso", e.target.value)} />
          </label>
          <label>
            NuStorage <input value={fields.d2_nu ?? ""} onChange={(e) => onField("d2_nu", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD2}>
          Check D2
        </button>
        {marks.d2 && <p>{marks.d2}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D3 — Maximum container capacity" /></h3>
        <div className={styles.grid2}>
          <label>
            Isolation barrels <input value={fields.d3_iso ?? ""} onChange={(e) => onField("d3_iso", e.target.value)} />
          </label>
          <label>
            NuStorage crates <input value={fields.d3_nu ?? ""} onChange={(e) => onField("d3_nu", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD3}>
          Check D3
        </button>
        {marks.d3 && <p>{marks.d3}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D3 — Annual storage revenue at maximum capacity ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Isolation <input value={fields.rev_iso ?? ""} onChange={(e) => onField("rev_iso", e.target.value)} />
          </label>
          <label>
            NuStorage <input value={fields.rev_nu ?? ""} onChange={(e) => onField("rev_nu", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkRevenue}>
          Check max-capacity revenue
        </button>
        {marks.rev && <p>{marks.rev}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D4 — Safety ratings and percent difference" /></h3>
        <div className={styles.grid2}>
          <label>
            Isolation rating <input value={fields.d4_a ?? ""} onChange={(e) => onField("d4_a", e.target.value)} />
          </label>
          <label>
            NuStorage rating <input value={fields.d4_b ?? ""} onChange={(e) => onField("d4_b", e.target.value)} />
          </label>
          <label>
            Percent difference <input value={fields.d4_pct ?? ""} onChange={(e) => onField("d4_pct", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD4}>
          Check D4
        </button>
        {marks.d4 && <p>{marks.d4}</p>}

        <h3><CaseTerms caseId="nuclear-waste" text="D6 — Barrel surface area and lining cost" /></h3>
        <div className={styles.grid2}>
          <label>
            Surface area (<CaseTerms caseId="nuclear-waste" text="sq ft" />) <input value={fields.d6_sa ?? ""} onChange={(e) => onField("d6_sa", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="nuclear-waste" text="Lining" /> cost, one barrel ($){" "}
            <input value={fields.d6_one ?? ""} onChange={(e) => onField("d6_one", e.target.value)} />
          </label>
          <label>
            Total <CaseTerms caseId="nuclear-waste" text="lining" /> cost ($){" "}
            <input value={fields.d6_total ?? ""} onChange={(e) => onField("d6_total", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkD6}>
          Check D6
        </button>
        {marks.d6 && <p>{marks.d6}</p>}
      </article>
    </section>
  );
}
