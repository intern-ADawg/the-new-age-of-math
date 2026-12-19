import {
  evaluateFamilyTrip,
  evaluateFamilyTripTwist,
  familyTripItemized,
  nearFamilyTrip,
} from "../../cases/family-trip/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function FamilyTripNotebook({ fields, marks, onField, onMark }: Props) {
  const item = familyTripItemized();
  const base = evaluateFamilyTrip();
  const gas = evaluateFamilyTripTwist();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkPaying() {
    onMark("paying", nearFamilyTrip(n("paying"), item.paying, 0.1) && nearFamilyTrip(n("rooms"), 2, 0.1));
  }
  function checkFlyItems() {
    onMark(
      "flyitems",
      nearFamilyTrip(n("fares"), item.fares, 0.05) &&
        nearFamilyTrip(n("tsa"), item.tsa, 0.05) &&
        nearFamilyTrip(n("bags"), item.bags, 0.05),
    );
  }
  function checkHotel() {
    onMark("hotel", nearFamilyTrip(n("hotel"), item.hotel, 0.05));
  }
  function checkFuel() {
    onMark(
      "fuel",
      nearFamilyTrip(n("gallons"), item.gallons, 0.05) &&
        nearFamilyTrip(n("fuel_cost"), item.fuel, 0.05) &&
        nearFamilyTrip(n("irs"), item.irs, 0.05),
    );
  }
  function checkCost() {
    onMark("cost", nearFamilyTrip(n("cost_a"), base.A) && nearFamilyTrip(n("cost_b"), base.B));
  }
  function checkItinerary() {
    onMark(
      "itin",
      nearFamilyTrip(n("hrs_fly"), item.hoursFly, 0.05) &&
        nearFamilyTrip(n("hrs_drive"), item.hoursDrive, 0.05) &&
        nearFamilyTrip(n("nights_fly"), item.nightsFly, 0.1) &&
        nearFamilyTrip(n("nights_drive"), item.nightsDrive, 0.1) &&
        nearFamilyTrip(n("vac_days"), item.vacationDays, 0.1),
    );
  }
  function checkShares() {
    onMark(
      "shares",
      nearFamilyTrip(n("share_fares"), (100 * item.fares) / item.fly, 0.2) &&
        nearFamilyTrip(n("share_fuel"), (100 * item.fuel) / item.driveIrs, 0.2),
    );
  }
  function checkLeft() {
    onMark("left", nearFamilyTrip(n("left_fly"), item.leftFly, 0.05) && nearFamilyTrip(n("left_drive"), item.leftDrive, 0.05));
  }
  function checkGas() {
    onMark("gas", nearFamilyTrip(n("gas_b"), gas.B, 5));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="family-trip" />
      <p className={styles.lede}><CaseTerms caseId="family-trip" text="Walk the published D1–D5 steps. Checks mark ✓ or try again and do not name a cheaper option." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="family-trip" text="D1 — Paying passengers and hotel rooms needed" /></h3>
        <div className={styles.grid2}>
          <label>
            Paying passengers <input value={fields.paying ?? ""} onChange={(e) => onField("paying", e.target.value)} />
          </label>
          <label>
            Hotel rooms for six <input value={fields.rooms ?? ""} onChange={(e) => onField("rooms", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkPaying}>
          Check passengers
        </button>
        {marks.paying && <p>{marks.paying}</p>}

        <h3><CaseTerms caseId="family-trip" text="D1 — Itemized fly costs ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Base fares <input value={fields.fares ?? ""} onChange={(e) => onField("fares", e.target.value)} />
          </label>
          <label>
            Security fees <input value={fields.tsa ?? ""} onChange={(e) => onField("tsa", e.target.value)} />
          </label>
          <label>
            Bag fees <input value={fields.bags ?? ""} onChange={(e) => onField("bags", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkFlyItems}>
          Check fly items
        </button>
        {marks.flyitems && <p>{marks.flyitems}</p>}

        <h3><CaseTerms caseId="family-trip" text="D1 — Las Vegas hotel total ($)" /></h3>
        <label>
          Hotel <input value={fields.hotel ?? ""} onChange={(e) => onField("hotel", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkHotel}>
          Check hotel
        </button>
        {marks.hotel && <p>{marks.hotel}</p>}

        <h3><CaseTerms caseId="family-trip" text="D1 — Gallons, fuel, and IRS mileage ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Gallons <input value={fields.gallons ?? ""} onChange={(e) => onField("gallons", e.target.value)} />
          </label>
          <label>
            Fuel cost <input value={fields.fuel_cost ?? ""} onChange={(e) => onField("fuel_cost", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="family-trip" text="IRS" /> mileage cost <input value={fields.irs ?? ""} onChange={(e) => onField("irs", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkFuel}>
          Check fuel
        </button>
        {marks.fuel && <p>{marks.fuel}</p>}

        <h3><CaseTerms caseId="family-trip" text="D1 — Cash totals ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Fly <input value={fields.cost_a ?? ""} onChange={(e) => onField("cost_a", e.target.value)} />
          </label>
          <label>
            Drive (<CaseTerms caseId="family-trip" text="IRS" /> rate) <input value={fields.cost_b ?? ""} onChange={(e) => onField("cost_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkCost}>
          Check costs
        </button>
        {marks.cost && <p>{marks.cost}</p>}

        <h3><CaseTerms caseId="family-trip" text="D2 — Itinerary hours, nights in Gilbert, vacation days" /></h3>
        <div className={styles.grid2}>
          <label>
            Fly <CaseTerms caseId="family-trip" text="round-trip" /> hours{" "}
            <input value={fields.hrs_fly ?? ""} onChange={(e) => onField("hrs_fly", e.target.value)} />
          </label>
          <label>
            Drive <CaseTerms caseId="family-trip" text="round-trip" /> hours{" "}
            <input value={fields.hrs_drive ?? ""} onChange={(e) => onField("hrs_drive", e.target.value)} />
          </label>
          <label>
            Nights in Gilbert (fly){" "}
            <input value={fields.nights_fly ?? ""} onChange={(e) => onField("nights_fly", e.target.value)} />
          </label>
          <label>
            Nights in Gilbert (drive){" "}
            <input value={fields.nights_drive ?? ""} onChange={(e) => onField("nights_drive", e.target.value)} />
          </label>
          <label>
            Vacation days used{" "}
            <input value={fields.vac_days ?? ""} onChange={(e) => onField("vac_days", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkItinerary}>
          Check itinerary
        </button>
        {marks.itin && <p>{marks.itin}</p>}

        <h3><CaseTerms caseId="family-trip" text="D4 — What each cash total is made of (%)" /></h3>
        <div className={styles.grid2}>
          <label>
            Fares as a share of the fly cash total{" "}
            <input value={fields.share_fares ?? ""} onChange={(e) => onField("share_fares", e.target.value)} />
          </label>
          <label>
            Fuel as a share of the drive cash total{" "}
            <input value={fields.share_fuel ?? ""} onChange={(e) => onField("share_fuel", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkShares}>
          Check cost shares
        </button>
        {marks.shares && <p>{marks.shares}</p>}

        <h3><CaseTerms caseId="family-trip" text="D5 — Dollars left from $2,500" /></h3>
        <div className={styles.grid2}>
          <label>
            After flying <input value={fields.left_fly ?? ""} onChange={(e) => onField("left_fly", e.target.value)} />
          </label>
          <label>
            After driving <input value={fields.left_drive ?? ""} onChange={(e) => onField("left_drive", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkLeft}>
          Check dollars left
        </button>
        {marks.left && <p>{marks.left}</p>}

        <h3><CaseTerms caseId="family-trip" text="Twist — gas-only drive total ($)" /></h3>
        <label>
          Drive gas basis <input value={fields.gas_b ?? ""} onChange={(e) => onField("gas_b", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkGas}>
          Check gas total
        </button>
        {marks.gas && <p>{marks.gas}</p>}
      </article>
    </section>
  );
}
