import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LearnerPathway, type PathwayCase } from "../../components/LearnerPathway";
import { api } from "../../lib/api";
import styles from "./GuideHome.module.css";

type RecordResponse = {
  learner: {
    id: string;
    display_name: string;
    email?: string | null;
    weekly_goal?: string;
    self_assessment?: { interests?: string[]; grade_level?: number | null; current_branch?: string | null } | null;
  };
  cases: PathwayCase[];
};

export function GuideLearner() {
  const { learnerId = "" } = useParams();
  const [record, setRecord] = useState<RecordResponse | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancel = false;
    api<RecordResponse>(`/api/guide/learners/${encodeURIComponent(learnerId)}`)
      .then((data) => {
        if (!cancel) setRecord(data);
      })
      .catch((e) => {
        if (!cancel) setErr(e instanceof Error ? e.message : "Could not load this profile");
      });
    return () => {
      cancel = true;
    };
  }, [learnerId]);

  return (
    <div className={styles.page}>
      <p className={styles.kicker}>Child profile</p>
      <p className={styles.sub}>
        <Link to="/guide">← Guide operations</Link>
      </p>
      {err && <p className={styles.err}>{err}</p>}
      {!record && !err && <p className={styles.sub}>Loading profile…</p>}
      {record && (
        <>
          <h1>{record.learner.display_name}</h1>
          <p className={styles.lede}>
            {record.learner.email || "No email on file"}
            {record.learner.weekly_goal ? ` · Goal: ${record.learner.weekly_goal}` : ""}
            {record.learner.self_assessment?.current_branch
              ? ` · ${record.learner.self_assessment.current_branch}`
              : ""}
          </p>
          <LearnerPathway cases={record.cases} audience="guide" />
        </>
      )}
    </div>
  );
}
