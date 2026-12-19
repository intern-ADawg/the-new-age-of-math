import { useEffect, useState } from "react";
import {
  blankReview,
  principalSignOffAllowed,
  reviewReady,
  type HumanReview,
  type SignAnswer,
} from "../../desk/humanReview";
import { api } from "../../lib/api";
import styles from "./CaseDesk.module.css";

export function HumanReviewForm({
  caseId,
  machineIntakeGaps,
  intakeAudioError = false,
  onSignedOff,
}: {
  caseId: string;
  machineIntakeGaps: number | null;
  intakeAudioError?: boolean;
  onSignedOff?: () => void;
}) {
  const [review, setReview] = useState<HumanReview>(blankReview(caseId));
  const [notice, setNotice] = useState("");
  const [saved, setSaved] = useState(false);
  const ready = reviewReady(review);
  const machineGreen = principalSignOffAllowed(machineIntakeGaps);

  useEffect(() => {
    let live = true;
    api<HumanReview>(`/api/desk/reviews/${caseId}`)
      .then((savedReview) => {
        if (!live) return;
        const answer: SignAnswer =
          savedReview.answer === "yes" || savedReview.answer === "not-yet" ? savedReview.answer : "unset";
        if (answer === "unset") return;
        setReview({
          id: caseId,
          answer,
          questions: typeof savedReview.questions === "string" ? savedReview.questions : "",
        });
        setSaved(true);
        setNotice("Signed off in this app. No gap was cleared, and the library was not changed.");
      })
      .catch(() => {
        if (live) setReview((current) => (current.answer === "unset" ? blankReview(caseId) : current));
      });
    return () => {
      live = false;
    };
  }, [caseId]);

  async function record() {
    if (!machineGreen) {
      setNotice(
        machineIntakeGaps === null
          ? "Machine intake is still loading. Sign-off stays off until every intake row is green."
          : `Machine intake still has ${machineIntakeGaps} gap${machineIntakeGaps === 1 ? "" : "s"}. Rebuild those rows before sign-off (MB2-14).`,
      );
      setSaved(false);
      return;
    }
    if (!ready) {
      setNotice("Choose Yes or Not yet, then press Sign off.");
      setSaved(false);
      return;
    }
    setNotice("Saving…");
    try {
      const stored = await api<HumanReview>("/api/desk/reviews", { method: "POST", json: review });
      setReview({
        id: caseId,
        answer: stored.answer === "yes" || stored.answer === "not-yet" ? stored.answer : "unset",
        questions: typeof stored.questions === "string" ? stored.questions : "",
      });
      setSaved(true);
      setNotice("Signed off in this app. No gap was cleared, and the library was not changed.");
      onSignedOff?.();
    } catch (e) {
      setSaved(false);
      setNotice(e instanceof Error ? e.message : "Sign-off was not saved");
    }
  }

  return (
    <section className={styles.signoff} aria-label="Sign-off">
      <h2>Sign off</h2>
      <p className={styles.detail}>Have you reviewed these findings? This does not publish the library.</p>
      {!machineGreen && (
        <p className={styles.notice} role="status">
          {intakeAudioError
            ? "Story audio could not be loaded — intake is not graded. Sign in to desk, run npm run dev locally, then refresh. Do not treat the port queue as Shipped/Green until audio loads."
            : machineIntakeGaps === null
              ? "Checking machine intake… Principal sign-off stays off until every intake row passes (D-056)."
              : `Not ready for principal review — ${machineIntakeGaps} machine intake gap${machineIntakeGaps === 1 ? "" : "s"} remain. Fix them in Intake above first.`}
        </p>
      )}
      <div className={styles.choices}>
        <button
          type="button"
          disabled={!machineGreen}
          aria-pressed={review.answer === "yes"}
          className={review.answer === "yes" ? styles.stepOn : styles.step}
          onClick={() => {
            setSaved(false);
            setNotice("");
            setReview((current) => ({ ...current, answer: "yes" }));
          }}
        >
          Yes
        </button>
        <button
          type="button"
          disabled={!machineGreen}
          aria-pressed={review.answer === "not-yet"}
          className={review.answer === "not-yet" ? styles.stepOn : styles.step}
          onClick={() => {
            setSaved(false);
            setNotice("");
            setReview((current) => ({ ...current, answer: "not-yet" }));
          }}
        >
          Not yet
        </button>
      </div>
      <label className={styles.block}>
        <span>Questions, if you have any</span>
        <textarea
          rows={2}
          value={review.questions}
          placeholder="Optional."
          onChange={(e) => setReview((current) => ({ ...current, questions: e.target.value }))}
        />
      </label>
      {notice && <p className={saved ? styles.saved : styles.notice}>{notice}</p>}
      <button type="button" className={styles.primary} disabled={!machineGreen} onClick={() => void record()}>
        {saved ? "Signed off" : "Sign off"}
      </button>
    </section>
  );
}
