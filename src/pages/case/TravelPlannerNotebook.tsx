import {
  evaluateTravelPlanner,
  evaluateTravelPlannerTwist,
  nearTravelPlanner,
  travelAgencyFees,
  travelFamilyLists,
} from "../../cases/travel-planner/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function TravelPlannerNotebook({ fields, marks, onField, onMark }: Props) {
  const lists = travelFamilyLists();
  const base = evaluateTravelPlanner();
  const fees = travelAgencyFees();
  const twist = evaluateTravelPlannerTwist();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkLists() {
    onMark(
      "lists",
      nearTravelPlanner(n("list_uni"), lists.universal, 0.05) &&
        nearTravelPlanner(n("list_zoo"), lists.zoo, 0.05) &&
        nearTravelPlanner(n("list_disney"), lists.disneyland, 0.05) &&
        nearTravelPlanner(n("list_lego"), lists.legoland, 0.05),
    );
  }
  function checkDiscountedLists() {
    onMark(
      "disc_lists",
      nearTravelPlanner(n("disc_uni"), 3 * lists.universal * 0.94, 0.05) &&
        nearTravelPlanner(n("disc_zoo"), lists.zoo * 0.98, 0.05) &&
        nearTravelPlanner(n("disc_disney"), lists.disneyland * 0.98, 0.05) &&
        nearTravelPlanner(n("disc_lego"), lists.legoland * 0.98, 0.05),
    );
  }
  function checkTickets() {
    onMark(
      "tickets",
      nearTravelPlanner(n("tix_a"), base.aTickets, 0.5) && nearTravelPlanner(n("tix_b"), base.bTickets, 0.5),
    );
  }
  function checkHotelList() {
    onMark(
      "hotel_list",
      nearTravelPlanner(n("hotel_list_a"), 139 * 5, 0.05) && nearTravelPlanner(n("hotel_list_b"), 210 * 4, 0.05),
    );
  }
  function checkHotel() {
    onMark(
      "hotel",
      nearTravelPlanner(n("hotel_a"), base.aHotel, 0.5) && nearTravelPlanner(n("hotel_b"), base.bHotel, 0.5),
    );
  }
  function checkFee() {
    onMark("fee", nearTravelPlanner(n("fee_a"), fees.a, 0.05) && nearTravelPlanner(n("fee_b"), fees.b, 0.05));
  }
  function checkTotal() {
    onMark(
      "total",
      nearTravelPlanner(n("total_a"), base.A, 0.5) &&
        nearTravelPlanner(n("total_b"), base.B, 0.5) &&
        nearTravelPlanner(n("margin_a"), fees.aHeadroom, 0.5) &&
        nearTravelPlanner(n("margin_b"), fees.bHeadroom, 0.5) &&
        nearTravelPlanner(n("margin_pct_a"), fees.aHeadroomPct, 0.1) &&
        nearTravelPlanner(n("margin_pct_b"), fees.bHeadroomPct, 0.1),
    );
  }
  function checkItinerary() {
    onMark("itin", nearTravelPlanner(n("days_a"), 5, 0.1) && nearTravelPlanner(n("days_b"), 4, 0.1));
  }
  function checkTwist() {
    onMark(
      "twist",
      nearTravelPlanner(n("twist_a"), twist.A, 0.5) && nearTravelPlanner(n("twist_b"), twist.B, 0.5),
    );
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="travel-planner" />
      <p className={styles.lede}><CaseTerms caseId="travel-planner" text="Walk D1–D5. Checks mark ✓ or try again and do not name a cheaper plan." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="travel-planner" text="Family list totals from age prices ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Universal 1-day family list{" "}
            <input value={fields.list_uni ?? ""} onChange={(e) => onField("list_uni", e.target.value)} />
          </label>
          <label>
            Zoo 1-day family list{" "}
            <input value={fields.list_zoo ?? ""} onChange={(e) => onField("list_zoo", e.target.value)} />
          </label>
          <label>
            Disneyland 2-day family list{" "}
            <input value={fields.list_disney ?? ""} onChange={(e) => onField("list_disney", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="travel-planner" text="LEGOLAND" /> 1-day family list{" "}
            <input value={fields.list_lego ?? ""} onChange={(e) => onField("list_lego", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkLists}>
          Check family lists
        </button>
        {marks.lists && <p>{marks.lists}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D1 — Discounted ticket totals by destination ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Universal, three 1-day tickets at 6%{" "}
            <input value={fields.disc_uni ?? ""} onChange={(e) => onField("disc_uni", e.target.value)} />
          </label>
          <label>
            Zoo 1-day at 2% <input value={fields.disc_zoo ?? ""} onChange={(e) => onField("disc_zoo", e.target.value)} />
          </label>
          <label>
            Disneyland 2-day at 2%{" "}
            <input value={fields.disc_disney ?? ""} onChange={(e) => onField("disc_disney", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="travel-planner" text="LEGOLAND" /> 1-day at 2%{" "}
            <input value={fields.disc_lego ?? ""} onChange={(e) => onField("disc_lego", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkDiscountedLists}>
          Check discounted destinations
        </button>
        {marks.disc_lists && <p>{marks.disc_lists}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D1 — Discounted ticket totals ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A <input value={fields.tix_a ?? ""} onChange={(e) => onField("tix_a", e.target.value)} />
          </label>
          <label>
            Plan B <input value={fields.tix_b ?? ""} onChange={(e) => onField("tix_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTickets}>
          Check D1
        </button>
        {marks.tickets && <p>{marks.tickets}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D2 — Hotel list totals before the 8.5% discount ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A <input value={fields.hotel_list_a ?? ""} onChange={(e) => onField("hotel_list_a", e.target.value)} />
          </label>
          <label>
            Plan B <input value={fields.hotel_list_b ?? ""} onChange={(e) => onField("hotel_list_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkHotelList}>
          Check hotel list totals
        </button>
        {marks.hotel_list && <p>{marks.hotel_list}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D2 — Discounted hotel totals ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A <input value={fields.hotel_a ?? ""} onChange={(e) => onField("hotel_a", e.target.value)} />
          </label>
          <label>
            Plan B <input value={fields.hotel_b ?? ""} onChange={(e) => onField("hotel_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkHotel}>
          Check D2
        </button>
        {marks.hotel && <p>{marks.hotel}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D3 — Agency fee, 4% of combined discounted hotel plus tickets ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A <input value={fields.fee_a ?? ""} onChange={(e) => onField("fee_a", e.target.value)} />
          </label>
          <label>
            Plan B <input value={fields.fee_b ?? ""} onChange={(e) => onField("fee_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkFee}>
          Check D3
        </button>
        {marks.fee && <p>{marks.fee}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D4 — Grand total, margin in dollars, and margin as a percent of the $3,950 cap" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A total <input value={fields.total_a ?? ""} onChange={(e) => onField("total_a", e.target.value)} />
          </label>
          <label>
            Plan B total <input value={fields.total_b ?? ""} onChange={(e) => onField("total_b", e.target.value)} />
          </label>
          <label>
            Plan A dollars under cap{" "}
            <input value={fields.margin_a ?? ""} onChange={(e) => onField("margin_a", e.target.value)} />
          </label>
          <label>
            Plan B dollars under cap{" "}
            <input value={fields.margin_b ?? ""} onChange={(e) => onField("margin_b", e.target.value)} />
          </label>
          <label>
            Plan A margin % of cap{" "}
            <input value={fields.margin_pct_a ?? ""} onChange={(e) => onField("margin_pct_a", e.target.value)} />
          </label>
          <label>
            Plan B margin % of cap{" "}
            <input value={fields.margin_pct_b ?? ""} onChange={(e) => onField("margin_pct_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTotal}>
          Check D4
        </button>
        {marks.total && <p>{marks.total}</p>}

        <h3><CaseTerms caseId="travel-planner" text="D5 — Activity-day counts from the published itinerary skeletons" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A days <input value={fields.days_a ?? ""} onChange={(e) => onField("days_a", e.target.value)} />
          </label>
          <label>
            Plan B days <input value={fields.days_b ?? ""} onChange={(e) => onField("days_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkItinerary}>
          Check itinerary days
        </button>
        {marks.itin && <p>{marks.itin}</p>}

        <h3><CaseTerms caseId="travel-planner" text="Twist — grand totals after Henrietta turns 3 ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Plan A <input value={fields.twist_a ?? ""} onChange={(e) => onField("twist_a", e.target.value)} />
          </label>
          <label>
            Plan B <input value={fields.twist_b ?? ""} onChange={(e) => onField("twist_b", e.target.value)} />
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
