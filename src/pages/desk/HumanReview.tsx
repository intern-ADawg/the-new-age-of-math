import { useEffect, useState } from "react";
import { blankReview, reviewReady, type HumanReview, type SignAnswer } from "../../desk/humanReview";
import { api } from "../../lib/api";
import styles from "./CaseDesk.module.css";

export function HumanReviewForm({ caseId, onSignedOff }: { caseId: string; onSignedOff?: () => void }) {
  const [review, setReview] = useState<HumanReview>(blankReview(caseId));
  const [notice, setNotice] = useState("");
  const [saved, setSaved] = useState(false);
  const ready = reviewReady(review);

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
      <div className={styles.choices}>
        <button
          type="button"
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
      <button type="button" className={styles.primary} onClick={() => void record()}>
        {saved ? "Signed off" : "Sign off"}
      </button>
    </section>
  );
}
