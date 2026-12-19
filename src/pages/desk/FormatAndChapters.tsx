import { useEffect, useState } from "react";
import { hasDrivingAgeFormat } from "../../desk/builtFormat";
import { chaptersForDeskCase, machineIntakeRows } from "../../desk/machineIntake";
import {
  DRIVING_AGE_STEPS,
  gradeFormat,
  tabsFromPublishedHtml,
  type FormatGrade,
} from "../../desk/formatCheck";
import { api } from "../../lib/api";
import styles from "./CaseDesk.module.css";

export function FormatAndChapters({ caseId }: { caseId: string }) {
  const [clips, setClips] = useState<string[] | null>(null);
  const [audioError, setAudioError] = useState("");
  const [format, setFormat] = useState<FormatGrade | null>(
    hasDrivingAgeFormat(caseId) ? gradeFormat([...DRIVING_AGE_STEPS]) : null,
  );

  useEffect(() => {
    if (hasDrivingAgeFormat(caseId)) {
      setFormat(gradeFormat([...DRIVING_AGE_STEPS]));
      return;
    }
    let live = true;
    setFormat(null);
    api<{ html: string }>(`/api/desk/case-page/${caseId}`)
      .then((page) => {
        if (!live) return;
        setFormat(gradeFormat(tabsFromPublishedHtml(page.html)));
      })
      .catch(() => {
        if (!live) return;
        setFormat({
          status: "not-recorded",
          detail: "The published page is not on file, so the format was not compared.",
          found: [],
          missing: [...DRIVING_AGE_STEPS],
          extra: [],
        });
      });
    return () => {
      live = false;
    };
  }, [caseId]);

  useEffect(() => {
    let live = true;
    setClips(null);
    setAudioError("");
    api<{ clips: string[] }>(`/api/desk/story-audio/${caseId}`)
      .then((payload) => {
        if (live) setClips(payload.clips ?? []);
      })
      .catch(() => {
        if (!live) return;
        setAudioError("Story audio could not be loaded from the server. Intake is not graded until this succeeds (sign in, keep npm run dev running).");
        setClips(null);
      });
    return () => {
      live = false;
    };
  }, [caseId]);

  const clipNames = clips ?? [];
  const intake = clips === null ? null : machineIntakeRows(caseId, clipNames);
  const chapters = clips === null ? null : chaptersForDeskCase(caseId, clipNames);

  return (
    <>
      <h2>Intake</h2>
      {clips === null ? (
        <p className={styles.detail}>{audioError || "Checking the story audio…"}</p>
      ) : intake ? (
        <ul className={styles.chapters}>
          {intake.map((row) => (
            <li key={row.id} className={styles.chapter}>
              <span className={`${styles.badge} ${badgeClass(row.status)}`}>{badgeWord(row.status)}</span>
              <span>{row.label}</span>
              <p className={styles.chapterReason}>{row.detail}</p>
            </li>
          ))}
        </ul>
      ) : null}
      <p className={styles.detail}>
        One intake cycle reads the case, rebuilds every red row, then returns with the walk. It does not stop at the first gap. A published figure that was cut out of the rebuild is a fail.
      </p>

      <h2>Format</h2>
      {!format ? (
        <p className={styles.detail}>Checking the published page…</p>
      ) : (
        <ul className={styles.chapters}>
          <li className={styles.chapter} title="The steps must match Driving Age, in the same order.">
            <span className={`${styles.badge} ${badgeClass(format.status)}`}>{badgeWord(format.status)}</span>
            <span>Matches Driving Age</span>
            <p className={styles.chapterReason}>{format.detail}</p>
          </li>
        </ul>
      )}

      <h2>Chapter checks</h2>
      {clips === null ? (
        <p className={styles.detail}>{audioError || "Checking the story audio…"}</p>
      ) : !format && caseId !== "driving-age" ? (
        <p className={styles.detail}>Waiting on the format check.</p>
      ) : chapters ? (
        <ul className={styles.chapters}>
          {chapters.map((row) => (
            <li key={row.id} className={styles.chapter} title={row.rule}>
              <span className={`${styles.badge} ${badgeClass(row.status)}`}>{badgeWord(row.status)}</span>
              <span>{row.label}</span>
              <p className={styles.chapterReason}>{row.detail}</p>
            </li>
          ))}
        </ul>
      ) : null}
      <p className={styles.detail}>
        The format check compares the page with Driving Age. A chapter is a gap when that step is missing. Green means the Driving Age rubric passed. A published page is not a pass.
      </p>
    </>
  );
}

function badgeWord(status: "pass" | "gap" | "fail" | "not-recorded"): string {
  if (status === "pass") return "Pass";
  if (status === "gap") return "Gap";
  if (status === "fail") return "Fail";
  return "—";
}

function badgeClass(status: "pass" | "gap" | "fail" | "not-recorded"): string {
  if (status === "pass") return styles.pass;
  if (status === "fail") return styles.fail;
  if (status === "gap") return styles.gap;
  return styles.notMeasured;
}