import {
  cinemaWeekendParts,
  evaluateCinema,
  evaluateCinemaTwist,
  expectedConcessionPerTicket,
  nearCinema,
} from "../../cases/cinema/model";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

type Props = {
  fields: Record<string, string>;
  marks: Record<string, string>;
  onField: (id: string, value: string) => void;
  onMark: (id: string, ok: boolean) => void;
};

export function CinemaNotebook({ fields, marks, onField, onMark }: Props) {
  const parts = cinemaWeekendParts();
  const base = evaluateCinema();
  const twist = evaluateCinemaTwist();

  function n(id: string) {
    return Number(fields[id] ?? "");
  }

  function checkSlot() {
    onMark("slot", nearCinema(n("slot_large_sat"), 150 * 0.97 * 11.5, 0.05));
  }
  function checkConcession() {
    onMark("concession", nearCinema(n("concession"), expectedConcessionPerTicket(), 0.05));
  }
  function checkTurnaround() {
    onMark(
      "turn",
      nearCinema(n("clean_large"), parts.cleanLargeMin, 0.05) &&
        nearCinema(n("clean_small"), parts.cleanSmallMin, 0.05) &&
        nearCinema(n("turn_large"), parts.turnaroundLargeMin, 0.05) &&
        nearCinema(n("turn_small"), parts.turnaroundSmallMin, 0.05),
    );
  }
  function checkShows() {
    onMark(
      "shows",
      nearCinema(n("daily_rev"), 5, 0.1) &&
        nearCinema(n("daily_knight"), 1, 0.1) &&
        nearCinema(n("daily_planet"), 3, 0.1) &&
        nearCinema(n("daily_liz"), 4, 0.1) &&
        nearCinema(n("daily_noise"), 2, 0.1) &&
        nearCinema(n("daily_bracelets"), 1, 0.1) &&
        nearCinema(n("shows_rev"), parts.revengersWeekendShows, 0.1) &&
        nearCinema(n("shows_liz"), parts.lizzieWeekendShows, 0.1),
    );
  }
  function checkTickets() {
    onMark(
      "tickets",
      nearCinema(n("tix_a"), parts.ticketsA, 0.5) && nearCinema(n("tix_b"), parts.ticketsB, 0.5),
    );
  }
  function checkConcRev() {
    onMark(
      "concrev",
      nearCinema(n("conc_a"), parts.concessionA, 0.5) && nearCinema(n("conc_b"), parts.concessionB, 0.5),
    );
  }
  function checkTotalRev() {
    onMark(
      "totalrev",
      nearCinema(n("tot_a"), parts.ticketsA + parts.concessionA, 0.5) &&
        nearCinema(n("tot_b"), parts.ticketsB + parts.concessionB, 0.5),
    );
  }
  function checkExhibit() {
    const cost =
      325 * parts.lizzieWeekendShows + 220 * parts.revengersWeekendShows;
    onMark("exhibit", nearCinema(n("exhibit_a"), cost, 0.5) && nearCinema(n("exhibit_b"), cost, 0.5));
  }
  function checkProfit() {
    onMark("profit", nearCinema(n("profit_a"), base.A, 0.5) && nearCinema(n("profit_b"), base.B, 0.5));
  }
  function checkTwist() {
    onMark("twist", nearCinema(n("twist_a"), twist.A, 0.5) && nearCinema(n("twist_b"), twist.B, 0.5));
  }

  return (
    <section className={styles.section}>
      <h2>Notebook</h2>
      <CaseTermGlossary caseId="cinema" />
      <p className={styles.lede}><CaseTerms caseId="cinema" text="Walk D1–D5. Checks mark ✓ or try again and do not name a house assignment." /></p>
      <article className={styles.card}>
        <h3><CaseTerms caseId="cinema" text="D3 groundwork — Large theater, Saturday 6:30–8:30 PM slot ticket revenue ($)" /></h3>
        <label>
          Slot revenue{" "}
          <input value={fields.slot_large_sat ?? ""} onChange={(e) => onField("slot_large_sat", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkSlot}>
          Check slot revenue
        </button>
        {marks.slot && <p>{marks.slot}</p>}

        <h3><CaseTerms caseId="cinema" text="D4 — Expected concession spend per ticket ($)" /></h3>
        <label>
          Per ticket <input value={fields.concession ?? ""} onChange={(e) => onField("concession", e.target.value)} />
        </label>
        <button type="button" className={styles.btn} onClick={checkConcession}>
          Check concession
        </button>
        {marks.concession && <p>{marks.concession}</p>}

        <h3><CaseTerms caseId="cinema" text="D1 — Cleaning time and turnaround (minutes)" /></h3>
        <div className={styles.grid2}>
          <label>
            <CaseTerms caseId="cinema" text="Large-theater cleaning" />{" "}
            <input value={fields.clean_large ?? ""} onChange={(e) => onField("clean_large", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="cinema" text="Small-theater cleaning" />{" "}
            <input value={fields.clean_small ?? ""} onChange={(e) => onField("clean_small", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="cinema" text="Large-theater turnaround" />{" "}
            <input value={fields.turn_large ?? ""} onChange={(e) => onField("turn_large", e.target.value)} />
          </label>
          <label>
            <CaseTerms caseId="cinema" text="Small-theater turnaround" />{" "}
            <input value={fields.turn_small ?? ""} onChange={(e) => onField("turn_small", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTurnaround}>
          Check turnaround
        </button>
        {marks.turn && <p>{marks.turn}</p>}

        <h3><CaseTerms caseId="cinema" text="D2 — Daily showing counts at the contractual minimum, and weekend totals for the two majors" /></h3>
        <div className={styles.grid2}>
          <label>
            The Revengers daily{" "}
            <input value={fields.daily_rev ?? ""} onChange={(e) => onField("daily_rev", e.target.value)} />
          </label>
          <label>
            The Light Knight daily{" "}
            <input value={fields.daily_knight ?? ""} onChange={(e) => onField("daily_knight", e.target.value)} />
          </label>
          <label>
            Planet Wars daily{" "}
            <input value={fields.daily_planet ?? ""} onChange={(e) => onField("daily_planet", e.target.value)} />
          </label>
          <label>
            Lizzie And The Last Unicorn daily{" "}
            <input value={fields.daily_liz ?? ""} onChange={(e) => onField("daily_liz", e.target.value)} />
          </label>
          <label>
            The Noise Of Music daily{" "}
            <input value={fields.daily_noise ?? ""} onChange={(e) => onField("daily_noise", e.target.value)} />
          </label>
          <label>
            The Lord Of The Bracelets daily{" "}
            <input value={fields.daily_bracelets ?? ""} onChange={(e) => onField("daily_bracelets", e.target.value)} />
          </label>
          <label>
            The Revengers weekend{" "}
            <input value={fields.shows_rev ?? ""} onChange={(e) => onField("shows_rev", e.target.value)} />
          </label>
          <label>
            Lizzie And The Last Unicorn weekend{" "}
            <input value={fields.shows_liz ?? ""} onChange={(e) => onField("shows_liz", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkShows}>
          Check showing counts
        </button>
        {marks.shows && <p>{marks.shows}</p>}

        <h3><CaseTerms caseId="cinema" text="D3 — Projected weekend ticket revenue for both majors ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Unicorn House <input value={fields.tix_a ?? ""} onChange={(e) => onField("tix_a", e.target.value)} />
          </label>
          <label>
            Revengers House <input value={fields.tix_b ?? ""} onChange={(e) => onField("tix_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTickets}>
          Check D3
        </button>
        {marks.tickets && <p>{marks.tickets}</p>}

        <h3><CaseTerms caseId="cinema" text="D4 — Projected concession revenue ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Unicorn House <input value={fields.conc_a ?? ""} onChange={(e) => onField("conc_a", e.target.value)} />
          </label>
          <label>
            Revengers House <input value={fields.conc_b ?? ""} onChange={(e) => onField("conc_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkConcRev}>
          Check concession revenue
        </button>
        {marks.concrev && <p>{marks.concrev}</p>}

        <h3><CaseTerms caseId="cinema" text="D4 — Total revenue, tickets plus concessions ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Unicorn House <input value={fields.tot_a ?? ""} onChange={(e) => onField("tot_a", e.target.value)} />
          </label>
          <label>
            Revengers House <input value={fields.tot_b ?? ""} onChange={(e) => onField("tot_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkTotalRev}>
          Check total revenue
        </button>
        {marks.totalrev && <p>{marks.totalrev}</p>}

        <h3><CaseTerms caseId="cinema" text="D5 — Exhibition cost for both majors across the weekend ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Unicorn House{" "}
            <input value={fields.exhibit_a ?? ""} onChange={(e) => onField("exhibit_a", e.target.value)} />
          </label>
          <label>
            Revengers House{" "}
            <input value={fields.exhibit_b ?? ""} onChange={(e) => onField("exhibit_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkExhibit}>
          Check exhibition cost
        </button>
        {marks.exhibit && <p>{marks.exhibit}</p>}

        <h3><CaseTerms caseId="cinema" text="D5 — Opening-weekend net profit for both majors ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Unicorn House <input value={fields.profit_a ?? ""} onChange={(e) => onField("profit_a", e.target.value)} />
          </label>
          <label>
            Revengers House{" "}
            <input value={fields.profit_b ?? ""} onChange={(e) => onField("profit_b", e.target.value)} />
          </label>
        </div>
        <button type="button" className={styles.btn} onClick={checkProfit}>
          Check D5
        </button>
        {marks.profit && <p>{marks.profit}</p>}

        <h3><CaseTerms caseId="cinema" text="Twist — net profit after the flagship co-op fee ($)" /></h3>
        <div className={styles.grid2}>
          <label>
            Unicorn House <input value={fields.twist_a ?? ""} onChange={(e) => onField("twist_a", e.target.value)} />
          </label>
          <label>
            Revengers House <input value={fields.twist_b ?? ""} onChange={(e) => onField("twist_b", e.target.value)} />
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
