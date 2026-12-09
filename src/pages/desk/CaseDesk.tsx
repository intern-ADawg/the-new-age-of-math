import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DrivingAgeWork } from "../case/DrivingAgeWork";
import { DRIVING_AGE_PROOF } from "../../desk/drivingAgeProof";
import { grade, screenStatus, tally, type MarkStatus } from "../../desk/rubric";
import { api } from "../../lib/api";
import { Ready } from "./Ready";
import { ReviewColumn } from "./ReviewColumn";
import {
  SCREENS,
  blankDraft,
  canPublish,
  checkLines,
  checkState,
  markKept,
  screenIssues,
  type DeskDraft,
  type NumberRow,
  type ScreenId,
} from "../../desk/rules";
import styles from "./CaseDesk.module.css";

export function CaseDesk({ mode }: { mode: "proof" | "draft" }) {
  const { id = "draft-new" } = useParams();
  const [draft, setDraft] = useState<DeskDraft>(blankDraft(id));
  const [screen, setScreen] = useState<ScreenId>("hook");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (mode !== "draft") return;
    let cancel = false;
    api<DeskDraft>(`/api/desk/drafts/${id}`)
      .then((saved) => {
        if (cancel) return;
        setDraft({ ...blankDraft(id), ...saved, libraryWrite: false, readOnly: false, probes: saved.probes ?? null });
      })
      .catch(() => {
        if (!cancel) setDraft(blankDraft(id));
      });
    return () => {
      cancel = true;
    };
  }, [id, mode]);

  const current = mode === "proof" ? DRIVING_AGE_PROOF : draft;
  const issues = useMemo(() => screenIssues(screen, current), [screen, current]);
  const marks = useMemo(() => grade(current), [current]);
  const score = useMemo(() => tally(marks), [marks]);
  const locked = current.readOnly;

  function edit(next: DeskDraft) {
    if (next.readOnly) return;
    setDraft(next);
    setNotice("");
  }

  async function save() {
    setNotice("");
    try {
      await api("/api/desk/drafts", { method: "POST", json: draft });
      setNotice("Saved in this app. The library was not changed.");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Save failed");
    }
  }

  function keep() {
    try {
      const kept = markKept(draft);
      setDraft(kept);
      setNotice(canPublish(kept).reason);
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Not ready");
    }
  }

  return (
    <section className={styles.page}>
      <p className={styles.kicker}>Math Builder 2.0</p>
      <h1>Case desk</h1>
      <p>
        <Link to="/desk">Back to the queue</Link>
      </p>
      {mode === "proof" ? (
        <p className={styles.lede}>Read the findings, then sign off at the bottom. This does not publish the library.</p>
      ) : (
        <p className={styles.lede}>
          The marks grade the case, not a student’s badge. A case is ready for students when Tier 1
          has no blockers, every probe is recorded with no fail, and two library confirms are given.
          A gap is on file and is not a pass. A dash was not recorded, and it is not a pass.
        </p>
      )}
      {mode === "proof" ? (
        <div className={styles.split}>
          <div className={styles.casePane}>
            <DrivingAgeWork review />
          </div>
          <aside className={styles.assessPane}>
            <ReviewColumn draft={current} />
          </aside>
        </div>
      ) : (
        <Ready draft={current} />
      )}
      {mode !== "proof" && (
      <>
      <div className={styles.steps}>
        {SCREENS.map((item, i) => {
          const status = screenStatus(marks, item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={screen === item.id ? styles.stepOn : styles.step}
              onClick={() => setScreen(item.id)}
            >
              {i + 1}. {item.label}
              {status !== "none" && <span className={styles.stepMark}>{statusLabel(status)}</span>}
            </button>
          );
        })}
      </div>
      <Rubric
        marks={marks}
        pass={score.pass}
        notYet={score.notYet}
        gap={score.gap}
        notMeasured={score.notMeasured}
        qaRecordPasses={score.qaRecordPasses}
        verified={score.verified}
      />
      {locked && <p className={styles.lock}>Read-only. This deck is not saved back to the library.</p>}
      {screen === "hook" && (
        <Hook
          value={current.hook}
          locked={locked}
          onChange={(hook) => edit({ ...draft, hook })}
        />
      )}
      {screen === "choice" && (
        <Choice
          draft={current}
          locked={locked}
          onChange={(patch) => edit({ ...draft, ...patch })}
        />
      )}
      {screen === "numbers" && (
        <Numbers
          rows={current.numbers}
          locked={locked}
          onChange={(numbers) => edit({ ...draft, numbers })}
        />
      )}
      {screen === "check" && <Check draft={current} />}
      {screen === "publish" && (
        <Publish
          draft={current}
          locked={locked}
          onChange={(patch) => edit({ ...draft, ...patch })}
          onKeep={keep}
        />
      )}
      {issues.length > 0 && (
        <ul className={styles.issues}>
          {issues.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {mode === "draft" && screen !== "publish" && (
        <button type="button" className={styles.primary} onClick={() => void save()}>
          Save draft in this app
        </button>
      )}
      {notice && <p className={styles.notice}>{notice}</p>}
      </>
      )}
    </section>
  );
}

function statusLabel(status: MarkStatus): string {
  if (status === "pass") return "✓ Pass";
  if (status === "not-yet") return "✗ Not yet";
  if (status === "gap") return "△ Gap";
  return "— Not recorded";
}

function Rubric({
  marks,
  pass,
  notYet,
  gap,
  notMeasured,
  qaRecordPasses,
  verified,
}: {
  marks: ReturnType<typeof grade>;
  pass: number;
  notYet: number;
  gap: number;
  notMeasured: number;
  qaRecordPasses: boolean;
  verified: boolean;
}) {
  let group = "";
  return (
    <section className={styles.board} aria-label="Quality marks">
      <p className={styles.summary}>
        {pass} pass, {notYet} not yet, {gap} gap, {notMeasured} not recorded.
        {qaRecordPasses
          ? " Recorded QA meets the blocker, margin, evidence, and probe clauses."
          : " Recorded QA does not pass yet."}{" "}
        Library publish is not marked here. Verified with a class: {verified ? "yes" : "no"}.
      </p>
      <ul className={styles.marks}>
        {marks.map((mark) => {
          const heading = mark.group !== group;
          group = mark.group;
          return (
            <li key={mark.id} className={styles.markRow}>
              {heading ? <span className={styles.group}>{mark.group}</span> : <span />}
              <span className={`${styles.badge} ${styles[mark.status]}`}>{statusLabel(mark.status)}</span>
              <div>
                <strong>{mark.label}</strong>
                <p className={styles.detail}>{mark.detail}</p>
                <p className={styles.rule}>{mark.rule}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className={styles.rule}>Student badge scoring is a separate pass. It is not graded on this desk.</p>
    </section>
  );
}

function Hook({
  value,
  locked,
  onChange,
}: {
  value: string;
  locked: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className={styles.block}>
      <span>Hook</span>
      <textarea
        value={value}
        readOnly={locked}
        rows={12}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Present tense. Stop before the choice. No numbers the student needs."
      />
    </label>
  );
}

function Choice({
  draft,
  locked,
  onChange,
}: {
  draft: DeskDraft;
  locked: boolean;
  onChange: (patch: Pick<DeskDraft, "protagonist" | "optionA" | "optionB">) => void;
}) {
  return (
    <div className={styles.stack}>
      <label className={styles.block}>
        <span>Who decides</span>
        <input
          value={draft.protagonist}
          readOnly={locked}
          onChange={(e) => onChange({ protagonist: e.target.value, optionA: draft.optionA, optionB: draft.optionB })}
        />
      </label>
      <label className={styles.block}>
        <span>Option A</span>
        <input
          value={draft.optionA}
          readOnly={locked}
          onChange={(e) => onChange({ protagonist: draft.protagonist, optionA: e.target.value, optionB: draft.optionB })}
        />
      </label>
      <label className={styles.block}>
        <span>Option B</span>
        <input
          value={draft.optionB}
          readOnly={locked}
          onChange={(e) => onChange({ protagonist: draft.protagonist, optionA: draft.optionA, optionB: e.target.value })}
        />
      </label>
    </div>
  );
}

function Numbers({
  rows,
  locked,
  onChange,
}: {
  rows: NumberRow[];
  locked: boolean;
  onChange: (rows: NumberRow[]) => void;
}) {
  return (
    <div className={styles.stack}>
      <p>Every figure is cited, an assumption, or dropped.</p>
      {rows.map((row, index) => (
        <article key={row.id} className={styles.figure}>
          <header>
            <strong>{row.sourceId || `Figure ${index + 1}`}</strong>
            <span>{row.disposition || "unmarked"}</span>
          </header>
          {locked ? (
            <>
              <p>{row.claim}</p>
              <p className={styles.value}>{row.value}</p>
              {row.sourceUrl && (
                <a href={row.sourceUrl} target="_blank" rel="noreferrer">
                  Source
                </a>
              )}
            </>
          ) : (
            <>
              <input
                value={row.claim}
                aria-label="What the figure is"
                onChange={(e) => updateRow(rows, index, { claim: e.target.value }, onChange)}
              />
              <input
                value={row.value}
                aria-label="Value"
                onChange={(e) => updateRow(rows, index, { value: e.target.value }, onChange)}
              />
              <select
                value={row.disposition}
                aria-label="Disposition"
                onChange={(e) =>
                  updateRow(rows, index, { disposition: e.target.value as NumberRow["disposition"] }, onChange)
                }
              >
                <option value="">Choose</option>
                <option value="cited">Cited</option>
                <option value="assumption">Assumption</option>
                <option value="dropped">Dropped</option>
              </select>
              <input
                value={row.sourceId}
                aria-label="Source id"
                placeholder="Source id"
                onChange={(e) => updateRow(rows, index, { sourceId: e.target.value }, onChange)}
              />
              <input
                value={row.sourceUrl}
                aria-label="Source url"
                placeholder="Source URL"
                onChange={(e) => updateRow(rows, index, { sourceUrl: e.target.value }, onChange)}
              />
            </>
          )}
        </article>
      ))}
      {!locked && (
        <button
          type="button"
          onClick={() =>
            onChange([
              ...rows,
              { id: `n-${rows.length + 1}`, claim: "", value: "", disposition: "", sourceId: "", sourceUrl: "" },
            ])
          }
        >
          Add a figure
        </button>
      )}
    </div>
  );
}

function updateRow(
  rows: NumberRow[],
  index: number,
  patch: Partial<NumberRow>,
  onChange: (rows: NumberRow[]) => void,
) {
  onChange(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
}

function Check({ draft }: { draft: DeskDraft }) {
  const state = checkState(draft);
  return (
    <div className={styles.stack}>
      <p>The last stored result. Nothing on this screen changes the case.</p>
      <p className={styles.value}>State: {state}</p>
      <ul>
        {checkLines(draft).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

function Publish({
  draft,
  locked,
  onChange,
  onKeep,
}: {
  draft: DeskDraft;
  locked: boolean;
  onChange: (patch: Pick<DeskDraft, "confirmStay" | "confirmNoLibraryWrite">) => void;
  onKeep: () => void;
}) {
  const gate = canPublish(draft);
  if (locked) {
    return (
      <div className={styles.stack}>
        <p>{gate.reason}</p>
        <p>Published in the library on {draft.check?.publishedOn}. Verified with a class: no.</p>
        <p>The two library confirms are not these checkboxes, and they are not given here.</p>
      </div>
    );
  }
  return (
    <div className={styles.stack}>
      <label>
        <input
          type="checkbox"
          checked={draft.confirmStay}
          onChange={(e) =>
            onChange({ confirmStay: e.target.checked, confirmNoLibraryWrite: draft.confirmNoLibraryWrite })
          }
        />
        This draft stays in Math Builder 2.0.
      </label>
      <label>
        <input
          type="checkbox"
          checked={draft.confirmNoLibraryWrite}
          onChange={(e) => onChange({ confirmStay: draft.confirmStay, confirmNoLibraryWrite: e.target.checked })}
        />
        This does not rewrite the Math Builder library.
      </label>
      <button type="button" className={styles.primary} disabled={!gate.ok} onClick={onKeep}>
        Keep in this app
      </button>
      <p>{gate.reason}</p>
      <p>These two boxes keep the draft in this app. They are not the two library confirms.</p>
    </div>
  );
}
