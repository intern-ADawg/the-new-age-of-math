import { useEffect, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { useStudent } from "../lib/StudentContext";
import styles from "../pages/Profile.module.css";

type Cluster = { id: string; name: string };
type Branch = { id: string; branch: string; band?: string };

export function JourneyInterests() {
  const { state, refresh } = useStudent();
  const sa = state?.learner.self_assessment;
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [grade, setGrade] = useState(String(sa?.grade_level ?? ""));
  const [branch, setBranch] = useState(sa?.current_branch ?? "");
  const [picked, setPicked] = useState<string[]>(sa?.interests ?? []);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    void api<{ clusters: Cluster[]; branches: Branch[]; available: boolean }>("/api/corpus/meta").then(
      (meta) => {
        setClusters(meta.clusters || []);
        setBranches(meta.branches || []);
      },
      () => setMsg("Curriculum data is not on this server yet."),
    );
  }, []);

  useEffect(() => {
    if (!sa) return;
    setGrade(sa.grade_level != null ? String(sa.grade_level) : "");
    setBranch(sa.current_branch ?? "");
    setPicked(sa.interests ?? []);
  }, [sa]);

  function toggleInterest(id: string) {
    setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      await api("/api/student/self-assessment", {
        method: "POST",
        json: {
          grade_level: grade ? Number(grade) : null,
          current_branch: branch || null,
          interests: picked,
        },
      });
      await refresh();
      setMsg("Saved. Your guide confirms interests before ranked suggestions appear on Home.");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={styles.card} style={{ marginTop: 16 }}>
      <h2>Journey interests</h2>
      <p className={styles.sub}>
        Same fields the curriculum dashboard uses for case matching — stored on your account only (Neon).
      </p>
      {sa?.reviewed_by_guide ? (
        <p className={styles.sub}>Guide-reviewed — recommendations are active.</p>
      ) : sa?.interests?.length ? (
        <p className={styles.sub}>Waiting on guide review of your interests.</p>
      ) : null}
      <form onSubmit={save}>
        <label className={styles.sub}>
          Grade level (6–12)
          <select className={styles.input} value={grade} onChange={(e) => setGrade(e.target.value)}>
            <option value="">—</option>
            {[6, 7, 8, 9, 10, 11, 12].map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.sub}>
          Current math branch
          <select className={styles.input} value={branch} onChange={(e) => setBranch(e.target.value)}>
            <option value="">—</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.branch} ({b.band || "—"})
              </option>
            ))}
          </select>
        </label>
        <fieldset style={{ border: 0, margin: "12px 0", padding: 0 }}>
          <legend className={styles.sub}>Interest areas (pick a few)</legend>
          <ul className={styles.list}>
            {clusters.map((c) => (
              <li key={c.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={picked.includes(c.id)}
                    onChange={() => toggleInterest(c.id)}
                  />{" "}
                  {c.name}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
        <button type="submit" className={styles.btn} disabled={busy || !clusters.length}>
          {busy ? "Saving…" : "Save journey"}
        </button>
      </form>
      {msg && <p className={styles.sub}>{msg}</p>}
    </section>
  );
}