import type { ReactNode } from "react";
import { BarChart } from "../../components/Charts";
import { Term } from "../../components/Term";
import {
  COACH_ASSUMPTIONS,
  COACH_FREE_THROWS,
  COACH_GLOSSARY,
  COACH_HOWTO,
  COACH_IMAGES,
  COACH_OFFENSE,
  COACH_SERIES,
  COACH_SOURCES,
  COACH_STORY_TERMS,
} from "../../data/coachCase";
import styles from "./CaseWork.module.css";
import { CaseTermGlossary } from "../../components/CaseTermGlossary";
import { CaseTerms } from "../../components/TermText";

function glossary(label: string) {
  return COACH_GLOSSARY.find((term) => term.label === label);
}

function story(label: string, children?: ReactNode) {
  const term = COACH_STORY_TERMS.find((item) => item.label === label);
  if (!term) return children ?? label;
  return (
    <Term id={term.label} entry={{ label: term.label, def: term.def, href: term.href, kind: "story" }}>
      {children ?? term.label}
    </Term>
  );
}

function sourceById(id: string) {
  return COACH_SOURCES.find((source) => source.id === id);
}

function sourceLink(id: string) {
  const source = sourceById(id);
  if (!source) return id;
  return (
    <a href={source.href} target="_blank" rel="noopener noreferrer">
      {id}
    </a>
  );
}

function withSourceRefs(text: string) {
  const parts = text.split(/(\[S\d\])/);
  return parts.map((part, index) => {
    const match = part.match(/^\[(S\d)\]$/);
    if (!match) return <CaseTerms key={`${part}-${index}`} caseId="a-coachs-dilemma" text={part} />;
    return <span key={`${part}-${index}`}>[{sourceLink(match[1])}]</span>;
  });
}

export function CoachData() {
  return (
    <section className={styles.section}>
      <h2>Data</h2>
      <p className={styles.lede}><CaseTerms caseId="a-coachs-dilemma" text="The series, the tables, and the sources. Hover a term for the definition. The free-throw percent and the points per possession are notebook work. This page does not print those results." /></p>

      <details className={styles.details} id="appendix-a" open>
        <summary><CaseTerms caseId="a-coachs-dilemma" text={"Appendix A — The Rockets, the Clippers, and a real series"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="a-coachs-dilemma" text={"This case is built on the real 2015 Western Conference Semifinals between the Houston Rockets and the Los Angeles Clippers. Priya Shah is a fictional analytics coordinator. The teams, the players, the coach, the games, and the statistics in Appendix B and Appendix C are real, cited in Appendix E. Kevin McHale coached the Rockets that season. This case does not put invented words in his mouth."} /></p>
          <figure className={styles.figure}>
            <img src={COACH_IMAGES[1].src} alt={COACH_IMAGES[1].alt} />
            <figcaption>
              <CaseTerms caseId="a-coachs-dilemma" text={COACH_IMAGES[1].caption} />{" "}
              <a href={COACH_IMAGES[1].creditHref} target="_blank" rel="noopener noreferrer">
                File page
              </a>
            </figcaption>
          </figure>
          <figure className={styles.figure}>
            <img src={COACH_IMAGES[2].src} alt={COACH_IMAGES[2].alt} />
            <figcaption>
              <CaseTerms caseId="a-coachs-dilemma" text={COACH_IMAGES[2].caption} />{" "}
              <a href={COACH_IMAGES[2].creditHref} target="_blank" rel="noopener noreferrer">
                File page
              </a>
            </figcaption>
          </figure>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <caption className={styles.caption}><CaseTerms caseId="a-coachs-dilemma" text="The series entering Game 4, May 10, 2015." /> Source {sourceLink("S6")}.</caption>
              <thead>
                <tr>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Game"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Date"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Result"} /></th>
                </tr>
              </thead>
              <tbody>
                {COACH_SERIES.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <CaseTerms caseId="a-coachs-dilemma" text="Houston trails the series 2-1 entering Game 4." /> {story("Hack-a-Jordan")} was a real strategy that season. Other coaches fouled him away from the ball because of the gap between his scoring near the basket and his{" "}
            <CaseTerms caseId="a-coachs-dilemma" text="free throws" />. See Appendix B and source {sourceLink("S7")}.
          </p>
          <div className={styles.glossary}>
            {COACH_STORY_TERMS.map((term) => (
              <Term key={term.label} id={term.label} entry={{ label: term.label, def: term.def, href: term.href, kind: "story" }} />
            ))}
          </div>
        </div>
      </details>

      <details className={styles.details} id="appendix-b" open>
        <summary><CaseTerms caseId="a-coachs-dilemma" text={"Appendix B — DeAndre Jordan and the Clippers"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="a-coachs-dilemma" text={"These are the numbers from Games 1–3, before Game 4 has been played."} /></p>
          <figure className={styles.figure}>
            <img src={COACH_IMAGES[0].src} alt={COACH_IMAGES[0].alt} />
            <figcaption>
              <CaseTerms caseId="a-coachs-dilemma" text={COACH_IMAGES[0].caption} />{" "}
              <a href={COACH_IMAGES[0].creditHref} target="_blank" rel="noopener noreferrer">
                File page
              </a>
            </figcaption>
          </figure>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <caption className={styles.caption}><CaseTerms caseId="a-coachs-dilemma" text={"DeAndre Jordan, free throws."} /></caption>
              <thead>
                <tr>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Split"} /></th>
                  <th className={styles.num}><CaseTerms caseId="a-coachs-dilemma" text={"Makes"} /></th>
                  <th className={styles.num}><CaseTerms caseId="a-coachs-dilemma" text={"Attempts"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Source"} /></th>
                </tr>
              </thead>
              <tbody>
                {COACH_FREE_THROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td className={styles.num}>{row[1]}</td>
                    <td className={styles.num}>{row[2]}</td>
                    <td>{sourceLink(row[3])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <BarChart
            yLabel="Free throws"
            note={<CaseTerms caseId="a-coachs-dilemma" text="Raw makes and attempts. The percent is notebook work, not drawn here." />}
            items={[
              { label: "Season makes", value: Number(COACH_FREE_THROWS[0][1]) },
              { label: "Season attempts", value: Number(COACH_FREE_THROWS[0][2]) },
              { label: "Playoff makes", value: Number(COACH_FREE_THROWS[1][1]) },
              { label: "Playoff attempts", value: Number(COACH_FREE_THROWS[1][2]) },
            ]}
          />
          <div className={styles.scroll}>
            <table className={styles.table}>
              <caption className={styles.caption}><CaseTerms caseId="a-coachs-dilemma" text={"Clippers offense, 2014–15 regular season."} /></caption>
              <thead>
                <tr>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Stat"} /></th>
                  <th className={styles.num}><CaseTerms caseId="a-coachs-dilemma" text={"Value"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Source"} /></th>
                </tr>
              </thead>
              <tbody>
                {COACH_OFFENSE.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      {row[0].startsWith("Offensive") ? (
                        <>
                          {story("Offensive Rating", "Offensive rating")}, points per 100{" "}
                          <CaseTerms caseId="a-coachs-dilemma" text="possessions" />
                        </>
                      ) : (
                        <>
                          {story("Pace")}, <CaseTerms caseId="a-coachs-dilemma" text="possessions" /> per 48 minutes
                        </>
                      )}
                    </td>
                    <td className={styles.num}>{row[1]}</td>
                    <td>{sourceLink(row[2])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            {story("Offensive Rating", "Offensive rating")} is points per 100{" "}
            <CaseTerms caseId="a-coachs-dilemma" text="possessions" />. Dividing by 100 is the notebook’s unit change. {story("Pace")}, 94.7{" "}
            <CaseTerms caseId="a-coachs-dilemma" text="possessions" /> per 48 minutes, says how often the Clippers get the ball. It is not itself one of the challenge calculations.
          </p>
          <p>
            <CaseTerms caseId="a-coachs-dilemma" text="DeAndre Jordan attempted only 4 three-pointers all season, making 1, and made 71.3% of his two-point shots" /> [{sourceLink("S1")}]. That gap is why other coaches used {story("Hack-a-Jordan")}.
          </p>
        </div>
      </details>

      <details className={styles.details} id="appendix-c" open>
        <summary><CaseTerms caseId="a-coachs-dilemma" text={"Appendix C — The six-foul rule and the fourth quarter"} /></summary>
        <div className={styles.inner}>
          <p>
            A player {story("Foul-Out", "fouls out")} on the 6th <CaseTerms caseId="a-coachs-dilemma" text="personal foul" /> in a 48-minute game and must leave for the rest of the game [{sourceLink("S4")}]. An intentional foul away from the ball counts toward the same 6.
          </p>
          <p>
            An intentional foul sends the player to the line for two <CaseTerms caseId="a-coachs-dilemma" text="free throws" />, whether or not the first one goes in. There is no {story("One-and-One", "one-and-one")} [{sourceLink("S4")}].
          </p>
          <p><CaseTerms caseId="a-coachs-dilemma" text={"The planning scene is not a claim about a finished game. Houston’s primary center enters the fourth quarter with 4 personal fouls already. The notebook asks how much room that leaves."} /></p>
        </div>
      </details>

      <details className={styles.details} id="appendix-d" open>
        <summary><CaseTerms caseId="a-coachs-dilemma" text={"Appendix D — Modeling assumptions"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="a-coachs-dilemma" text={"These figures are not sourced the way Appendix B and Appendix C are. They are stated assumptions. A student may challenge them."} /></p>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <caption className={styles.caption}><CaseTerms caseId="a-coachs-dilemma" text={"Assumptions the notebook uses. The combined arithmetic is not printed here."} /></caption>
              <thead>
                <tr>
                  <th>#</th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Assumption"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Value used"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Basis"} /></th>
                </tr>
              </thead>
              <tbody>
                {COACH_ASSUMPTIONS.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>
                      {row[0] === "MA3" ? (
                        <>
                          {story("Transition")} <CaseTerms caseId="a-coachs-dilemma" text="points Houston gives up by fouling instead of forcing a live-ball stop." />
                        </>
                      ) : (
                        <CaseTerms caseId="a-coachs-dilemma" text={row[1]} />
                      )}
                    </td>
                    <td>
                      <CaseTerms caseId="a-coachs-dilemma" text={row[2]} />
                    </td>
                    <td>{row[3].includes("[S") ? withSourceRefs(row[3]) : <CaseTerms caseId="a-coachs-dilemma" text={row[3]} />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>

      <details className={styles.details} id="appendix-e" open>
        <summary><CaseTerms caseId="a-coachs-dilemma" text={"Appendix E — Sources"} /></summary>
        <div className={styles.inner}>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Claim"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Value"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Source"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Date"} /></th>
                  <th><CaseTerms caseId="a-coachs-dilemma" text={"Confidence"} /></th>
                </tr>
              </thead>
              <tbody>
                {COACH_SOURCES.map((source) => (
                  <tr key={source.id}>
                    <td>{source.id}</td>
                    <td>
                      <CaseTerms caseId="a-coachs-dilemma" text={source.claim} />
                    </td>
                    <td>
                      <CaseTerms caseId="a-coachs-dilemma" text={source.value} />
                    </td>
                    <td>
                      <a href={source.href} target="_blank" rel="noopener noreferrer">
                        {source.source}
                      </a>
                      {"links" in source ? (
                        <ul>
                          {source.links.map((link) => (
                            <li key={link.href}>
                              <a href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </td>
                    <td>{source.date}</td>
                    <td><CaseTerms caseId="a-coachs-dilemma" text={source.confidence} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>

      <details className={styles.details} id="appendix-f" open>
        <summary><CaseTerms caseId="a-coachs-dilemma" text={"Appendix F — How-to questions"} /></summary>
        <div className={styles.inner}>
          <p><CaseTerms caseId="a-coachs-dilemma" text={"Hover any term for the plain-language definition. Follow the link for the lesson. Links in the published case were checked on 2026-08-18. Search the phrase if a link has moved."} /></p>
          <div className={styles.glossary}>
            {COACH_GLOSSARY.map((term) => (
              <Term key={term.label} id={term.label} entry={{ label: term.label, def: term.def, href: term.href, kind: "math" }} />
            ))}
          </div>
          <ul>
            {COACH_HOWTO.map(([phrase, label]) => {
              const term = glossary(label);
              return (
                <li key={phrase}>
                  {term ? (
                    <Term id={term.label} entry={{ label: term.label, def: term.def, href: term.href, kind: "math" }}>
                      {phrase}
                    </Term>
                  ) : (
                    phrase
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </details>
          <CaseTermGlossary caseId="a-coachs-dilemma" />
    </section>
  );
}
