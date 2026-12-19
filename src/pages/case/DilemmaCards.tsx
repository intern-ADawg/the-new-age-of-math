import { Term } from "../../components/Term";
import { CaseTerms } from "../../components/TermText";
import { DILEMMA } from "../../data/drivingAgeDilemma";
import termStyles from "../../components/Term.module.css";
import styles from "./CaseWork.module.css";

type Props = {
  pick: "A" | "B" | null;
  onChoose: (side: "A" | "B") => void;
  onJump: (anchor: string) => void;
};

export function DilemmaCards({ pick, onChoose, onJump }: Props) {
  return (
    <>
      <p>
        <CaseTerms caseId="driving-age" text={DILEMMA.promptLead} /> <Term id="Graduated Driver License (GDL)">{DILEMMA.gdl}</Term>{" "}
        <CaseTerms caseId="driving-age" text={DILEMMA.promptMid} /> <Term id="AYE">{DILEMMA.aye}</Term>{" "}
        <CaseTerms caseId="driving-age" text={DILEMMA.promptEnd} />{" "}
        <Term id="NAY">{DILEMMA.nay}</Term>?
      </p>
      <div className={styles.grid2}>
        <article className={`${styles.option} ${pick === "A" ? styles.picked : ""}`}>
          <button type="button" className={styles.choose} onClick={() => onChoose("A")}>
            <span className={styles.iconRow} aria-hidden="true">
              <Gavel />
              <Shield />
            </span>
            <h4>{DILEMMA.ayeTitle}</h4>
            <p>{DILEMMA.ayeBody}</p>
          </button>
          <ul className={styles.implications}>
            <li>
              {DILEMMA.ayePremiumBefore}{" "}
              <Term id="Family Auto Policy">{DILEMMA.ayePremiumPolicy}</Term> {DILEMMA.ayePremiumMid}{" "}
              <Term id="Premium">{DILEMMA.ayePremiumWord}</Term> {DILEMMA.ayePremiumAfter}
              <Jump onJump={onJump} anchor="appendix-c">
                Appendix C
              </Jump>
            </li>
            <li>
              <CaseTerms caseId="driving-age" text={DILEMMA.ayeMiles} />
              <Jump onJump={onJump} anchor="appendix-c">
                See the two figures
              </Jump>
            </li>
            <li>
              {DILEMMA.ayeRuralBefore} <Term id="Instruction Permit">{DILEMMA.ayeRuralPermit}</Term>
              {DILEMMA.ayeRuralAfter}
              <Jump onJump={onJump} anchor="appendix-a">
                Appendix A
              </Jump>
            </li>
          </ul>
        </article>
        <article className={`${styles.option} ${pick === "B" ? styles.picked : ""}`}>
          <button type="button" className={styles.choose} onClick={() => onChoose("B")}>
            <span className={styles.iconRow} aria-hidden="true">
              <Keys />
              <Car />
            </span>
            <h4>{DILEMMA.nayTitle}</h4>
            <p>{DILEMMA.nayBody}</p>
          </button>
          <ul className={styles.implications}>
            <li>
              {DILEMMA.nayPremiumBefore} <Term id="Premium">{DILEMMA.nayPremiumWord}</Term>{" "}
              {DILEMMA.nayPremiumAfter}
              <Jump onJump={onJump} anchor="appendix-c">
                Appendix C
              </Jump>
            </li>
            <li>
              <CaseTerms caseId="driving-age" text={DILEMMA.nayMiles} />
              <Jump onJump={onJump} anchor="appendix-f">
                The mileage assumption
              </Jump>
            </li>
            <li>
              <CaseTerms caseId="driving-age" text={DILEMMA.nayTable} />
              <Jump onJump={onJump} anchor="appendix-b">
                Appendix B
              </Jump>
            </li>
          </ul>
        </article>
      </div>
      <p className={styles.toolnote}>
        <CaseTerms caseId="driving-age" text={DILEMMA.note} />
      </p>
    </>
  );
}

function Jump({
  anchor,
  onJump,
  children,
}: {
  anchor: string;
  onJump: (anchor: string) => void;
  children: string;
}) {
  return (
    <button type="button" className={termStyles.jump} onClick={() => onJump(anchor)}>
      {children}
    </button>
  );
}

function Gavel() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <rect x="6" y="14" width="16" height="6" rx="2" fill="#d4a574" transform="rotate(-35 14 17)" />
      <rect x="16" y="16" width="4" height="14" rx="1.5" fill="#a16207" />
      <rect x="8" y="30" width="20" height="3" rx="1" fill="#78716c" />
    </svg>
  );
}

function Shield() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z" fill="#eef0ff" stroke="#4338ca" strokeWidth="2" />
      <path d="M12 18 L16 22 L24 13" fill="none" stroke="#4338ca" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Keys() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="12" cy="16" r="6" fill="none" stroke="#4338ca" strokeWidth="2" />
      <path d="M17 16 H30 L30 20 H26 V16" fill="none" stroke="#4338ca" strokeWidth="2" />
      <path d="M24 16 V20" stroke="#4338ca" strokeWidth="2" />
    </svg>
  );
}

function Car() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M6 22 L9 14 H24 L30 22" fill="#eef0ff" stroke="#4338ca" strokeWidth="2" />
      <rect x="4" y="20" width="28" height="8" rx="2" fill="#4338ca" />
      <circle cx="11" cy="28" r="3" fill="#1e1b4b" />
      <circle cx="25" cy="28" r="3" fill="#1e1b4b" />
    </svg>
  );
}
