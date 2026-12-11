import { useEffect, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import styles from "./ConsentR5.module.css";

type Consent = {
  parent_consent?: boolean;
  learner_ack?: boolean;
  guardian_name?: string;
  consented_at?: string;
};

export function ConsentR5() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [guardian, setGuardian] = useState("");
  const [parentOk, setParentOk] = useState(false);
  const [learnerOk, setLearnerOk] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    api<{ consent: Consent }>("/api/student/consent")
      .then((data) => {
        setConsent(data.consent);
        setParentOk(!!data.consent.parent_consent);
        setLearnerOk(!!data.consent.learner_ack);
        setGuardian(data.consent.guardian_name || "");
      })
      .catch(() => setConsent({}));
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const out = await api<{ consent: Consent }>("/api/student/consent", {
        method: "POST",
        json: {
          parent_consent: parentOk,
          learner_ack: learnerOk,
          guardian_name: guardian,
        },
      });
      setConsent(out.consent);
      setMsg("Consent saved. Coach is available when parent/guardian consent is on.");
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Could not save");
    }
  }

  if (consent === null) return <p className={styles.sub}>Loading consent…</p>;

  return (
    <form className={styles.card} onSubmit={(e) => void save(e)}>
      <h2>Consent (R5)</h2>
      <p className={styles.sub}>
        Parent or guardian consent is required before using Coach.AI with a minor. Data sent to the model uses an opaque id only — no name or school in prompts.
      </p>
      {consent.consented_at && (
        <p className={styles.ok}>Recorded {new Date(consent.consented_at).toLocaleString()}</p>
      )}
      <label className={styles.check}>
        <input type="checkbox" checked={parentOk} onChange={(e) => setParentOk(e.target.checked)} />
        Parent or guardian consents to AI coaching for this learner
      </label>
      <label className={styles.check}>
        <input type="checkbox" checked={learnerOk} onChange={(e) => setLearnerOk(e.target.checked)} />
        Learner acknowledges the studio rules
      </label>
      <label className={styles.field}>
        Guardian name (optional)
        <input value={guardian} onChange={(e) => setGuardian(e.target.value)} />
      </label>
      {msg && <p className={styles.ok}>{msg}</p>}
      {err && <p className={styles.err}>{err}</p>}
      <button type="submit" className={styles.btn}>
        Save consent
      </button>
    </form>
  );
}