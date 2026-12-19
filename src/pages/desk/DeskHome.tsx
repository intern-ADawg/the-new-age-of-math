import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { splitDesk, type QueueAnswer, type QueueCase } from "../../desk/deskQueue";
import { DRIVING_AGE_PROOF } from "../../desk/drivingAgeProof";
import { LIBRARY_BATCH } from "../../desk/libraryBatch";
import { LIBRARY_PROOFS } from "../../desk/libraryProofs";
import { ladder, openStep } from "../../desk/place";
import { sevenCaseDeskTestRows } from "../../desk/sevenCaseQa";
import { PortQueueTable } from "../../components/desk/PortQueueTable";
import { api } from "../../lib/api";
import styles from "./CaseDesk.module.css";

const SEVEN_CASE_QA = sevenCaseDeskTestRows();

type DraftRow = { id: string; title: string };
type SavedReview = { answer?: string };

const ON_DESK: QueueCase[] = [DRIVING_AGE_PROOF, ...LIBRARY_PROOFS.map((item) => item.draft)].map((draft) => ({
  id: draft.id,
  title: draft.title,
  openLabel: openStep(ladder(draft))?.label ?? "None open",
}));

function answerOf(saved: SavedReview | null): QueueAnswer {
  if (saved?.answer === "yes" || saved?.answer === "not-yet") return saved.answer;
  return "unset";
}

export function DeskHome() {
  const [drafts, setDrafts] = useState<DraftRow[]>([]);
  const [answers, setAnswers] = useState<Record<string, QueueAnswer>>({});
  const [notice, setNotice] = useState("");
  const groups = splitDesk(ON_DESK, answers);
  const opened = new Set(ON_DESK.map((row) => row.id));
  const closed = LIBRARY_BATCH.filter((row) => !opened.has(row.id));

  useEffect(() => {
    api<DraftRow[]>("/api/desk/drafts")
      .then(setDrafts)
      .catch((e: unknown) => setNotice(e instanceof Error ? e.message : "Saved drafts could not be listed"));
    Promise.all(
      ON_DESK.map(async (row) => {
        try {
          const saved = await api<SavedReview>(`/api/desk/reviews/${row.id}`);
          return [row.id, answerOf(saved)] as const;
        } catch {
          return [row.id, "unset"] as const;
        }
      }),
    ).then((pairs) => setAnswers(Object.fromEntries(pairs)));
  }, []);

  return (
    <section className={styles.page}>
      <p className={styles.kicker}>Math Builder 2.0</p>
      <h1>Case desk</h1>
      <p className={styles.lede}>
        Waiting on you means the case is on the desk and has not been signed off yes. Sign-off stays
        off until machine intake is green on that case page (MB2-14). A signed-off case stays here.
        The library is not changed.
      </p>

      <h2>Port queue</h2>
      <p className={styles.lede}>
        Ordered Hero rebuild list from <code>src/desk/portBacklog.ts</code> (mirrors{" "}
        <code>decisions/CASE_PORT_BACKLOG.md</code>). Status is <strong>Shipped</strong> only when machine intake is
        green and principal sign-off is yes. Machine-green registry rows without that yes read{" "}
        <strong>Awaiting sign-off</strong>. Intake gaps read <strong>In registry</strong>. Shipped and awaiting rows
        open desk intake; in-progress opens the student scaffold; queued opens corpus desk or guide ops. Lanes, gates,
        and the full status table: <code>decisions/PORT_RUNBOOK.md</code>.
      </p>
      <PortQueueTable variant="desk" />

      <h2>Seven-case machine QA (tests)</h2>
      <p className={styles.lede}>
        Counts are tagged <code>it()</code> cases in <code>tests/desk.test.ts</code> per case id (manifest in{" "}
        <code>sevenCaseQa.ts</code>). Pass equals Tests while <code>npm run test:desk</code> is green.
      </p>
      <table className={styles.qaTable}>
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">Tests</th>
            <th scope="col">Pass</th>
          </tr>
        </thead>
        <tbody>
          {SEVEN_CASE_QA.map((row) => (
            <tr key={row.id}>
              <td>
                <Link to={row.id === "driving-age" ? "/desk/driving-age" : `/desk/library/${row.id}`}>{row.id}</Link>
              </td>
              <td>{row.tests}</td>
              <td>{row.pass}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Waiting on you</h2>
      <CaseList rows={groups.waiting} empty="Nothing is waiting." />

      <h2>Signed off</h2>
      <CaseList rows={groups.signed} empty="None yet." />

      <h2>Drafts</h2>
      <ul className={styles.queue}>
        {drafts.map((row) => (
          <li key={row.id}>
            <Link to={`/desk/draft/${row.id}`}>{row.title}</Link>
            <span>Saved in this app.</span>
          </li>
        ))}
        {drafts.length === 0 && <li><span>No saved draft.</span></li>}
      </ul>
      <Link className={styles.primary} to="/desk/draft/draft-new">
        Start a draft
      </Link>
      {notice && <p className={styles.notice}>{notice}</p>}

      <h2>Not opened</h2>
      <p className={styles.lede}>
        Counts only. First ten corpus cases by id (A→…), not the human port backlog. Named Hero rebuild order lives in{" "}
        <code>decisions/CASE_PORT_BACKLOG.md</code> (Phase 4 balance scaffolds in flight — payroll-2-0, nuclear-waste,
        house-plans, travel-planner, cinema).{" "}
        <Link to="/guide/curriculum?view=ops">Guide curriculum → Operations table</Link> explains port backlog vs branch
        rebuild queues. None here are verified.
      </p>
      <ul className={styles.queue}>
        {closed.map((row) => (
          <li key={row.id}>
            <Link to={`/desk/library/${row.id}`}>{row.title}</Link>
            <span>
              {row.blockers} blockers. {row.gaps} gaps. Verified: no.
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseList({ rows, empty }: { rows: QueueCase[]; empty: string }) {
  if (rows.length === 0) {
    return (
      <ul className={styles.queue}>
        <li><span>{empty}</span></li>
      </ul>
    );
  }
  return (
    <ul className={styles.queue}>
      {rows.map((row) => (
        <li key={row.id}>
          <Link to={row.id === "driving-age" ? "/desk/driving-age" : `/desk/library/${row.id}`}>{row.title}</Link>
          <span>Open step: {row.openLabel}.</span>
        </li>
      ))}
    </ul>
  );
}
