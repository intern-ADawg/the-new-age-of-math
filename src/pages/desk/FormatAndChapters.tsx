import { useEffect, useState } from "react";
import { hasDrivingAgeFormat } from "../../desk/builtFormat";
import { chapterChecks } from "../../desk/chapterChecks";
import { atcPresentationGaps } from "../../data/atcCase";
import { actonChapterChecks } from "../../desk/actonChapters";
import { atcChapterChecks } from "../../desk/atcChapters";
import { coachChapterChecks } from "../../desk/coachChapters";
import { codebreakerChapterChecks } from "../../desk/codebreakerChapters";
import { coldChainChapterChecks } from "../../desk/coldChainChapters";
import { navigationChapterChecks } from "../../desk/navigationChapters";
import { actonPresentationGaps } from "../../data/actonCase";
import { codebreakerPresentationGaps } from "../../data/codebreakerCase";
import { coldChainPresentationGaps } from "../../data/coldChainCase";
import { navigationPresentationGaps } from "../../data/navigationCase";
import { intakeChecklist } from "../../desk/intakeChecklist";
import { ATC_STORY, ATC_TWIST } from "../../data/atcStory";
import { ACTON_STORY, ACTON_TWIST } from "../../data/actonStory";
import { COACH_STORY, COACH_TWIST } from "../../data/coachStory";
import { CODEBREAKER_STORY, CODEBREAKER_TWIST } from "../../data/codebreakerStory";
import { COLD_CHAIN_STORY, COLD_CHAIN_TWIST } from "../../data/coldChainStory";
import { NAVIGATION_STORY, NAVIGATION_TWIST } from "../../data/navigationStory";
import { OVERVIEW_PARAS, TWIST_PARAS } from "../../data/drivingAgeStory";
import { uatWalk } from "../../desk/uatWalk";
import {
  DRIVING_AGE_STEPS,
  chaptersForFormat,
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
    const names = expectedClips(caseId);
    if (names.length === 0) {
      setClips([]);
      return;
    }
    // The player loads these files directly. A failed directory listing is not a missing story.
    Promise.all(names.map((name) => clipIfPresent(caseId, name)))
      .then((found) => {
        if (live) setClips(found.filter((name): name is string => name !== null));
      })
      .catch(() => {
        if (!live) return;
        setAudioError("The story files could not be read. This is not a missing-narration gap.");
      });
    return () => {
      live = false;
    };
  }, [caseId]);

  const beats =
    caseId === "a-coachs-dilemma"
      ? COACH_STORY.length
      : caseId === "air-traffic-controller"
        ? ATC_STORY.length
        : caseId === "acton-survey"
          ? ACTON_STORY.length
          : caseId === "codebreaker"
            ? CODEBREAKER_STORY.length
            : caseId === "cold-chain"
              ? COLD_CHAIN_STORY.length
              : caseId === "navigation"
                ? NAVIGATION_STORY.length
            : caseId === "driving-age"
              ? OVERVIEW_PARAS.length
              : 0;
  const animated =
    caseId === "a-coachs-dilemma" ||
    caseId === "air-traffic-controller" ||
    caseId === "acton-survey" ||
    caseId === "codebreaker" ||
    caseId === "cold-chain" ||
    caseId === "navigation" ||
    caseId === "driving-age";
  const clipNames = clips ?? [];
  const chapters =
    caseId === "driving-age"
      ? chapterChecks(caseId)
      : caseId === "a-coachs-dilemma"
        ? coachChapterChecks({ clipNames, animated })
        : caseId === "air-traffic-controller"
          ? atcChapterChecks({ clipNames, animated })
          : caseId === "acton-survey"
            ? actonChapterChecks({ clipNames, animated })
            : caseId === "codebreaker"
              ? codebreakerChapterChecks({ clipNames, animated })
              : caseId === "cold-chain"
                ? coldChainChapterChecks({ clipNames, animated })
                : caseId === "navigation"
                  ? navigationChapterChecks({ clipNames, animated })
                  : format
                    ? chaptersForFormat(format)
                    : [];

  const intake = intakeChecklist({
    caseId,
    formatBuilt: hasDrivingAgeFormat(caseId),
    beats,
    clipNames,
    animated,
    chapters,
    uat: uatWalk(caseId),
    presentation:
      caseId === "air-traffic-controller"
        ? atcPresentationGaps().length === 0
          ? "pass"
          : "gap"
        : caseId === "driving-age" || caseId === "a-coachs-dilemma"
          ? "not-recorded"
          : caseId === "acton-survey"
            ? actonPresentationGaps().length === 0
              ? "pass"
              : "gap"
            : caseId === "codebreaker"
              ? codebreakerPresentationGaps().length === 0
                ? "pass"
                : "gap"
              : caseId === "cold-chain"
                ? coldChainPresentationGaps().length === 0
                  ? "pass"
                  : "gap"
                : caseId === "navigation"
                  ? navigationPresentationGaps().length === 0
                    ? "pass"
                    : "gap"
                  : "gap",
  });

  return (
    <>
      <h2>Intake</h2>
      {clips === null ? (
        <p className={styles.detail}>{audioError || "Checking the story audio…"}</p>
      ) : (
        <ul className={styles.chapters}>
          {intake.map((row) => (
            <li key={row.id} className={styles.chapter}>
              <span className={`${styles.badge} ${badgeClass(row.status)}`}>{badgeWord(row.status)}</span>
              <span>{row.label}</span>
              <p className={styles.chapterReason}>{row.detail}</p>
            </li>
          ))}
        </ul>
      )}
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
      ) : (
        <ul className={styles.chapters}>
          {chapters.map((row) => (
            <li key={row.id} className={styles.chapter} title={row.rule}>
              <span className={`${styles.badge} ${badgeClass(row.status)}`}>{badgeWord(row.status)}</span>
              <span>{row.label}</span>
              <p className={styles.chapterReason}>{row.detail}</p>
            </li>
          ))}
        </ul>
      )}
      <p className={styles.detail}>
        The format check compares the page with Driving Age. A chapter is a gap when that step is missing. Green means the Driving Age rubric passed. A published page is not a pass.
      </p>
    </>
  );
}

function expectedClips(caseId: string): string[] {
  if (caseId === "a-coachs-dilemma") {
    return [
      ...COACH_STORY.map((_, index) => `overview-${index}.mp3`),
      ...COACH_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  if (caseId === "air-traffic-controller") {
    return [
      ...ATC_STORY.map((_, index) => `overview-${index}.mp3`),
      ...ATC_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  if (caseId === "acton-survey") {
    return [
      ...ACTON_STORY.map((_, index) => `overview-${index}.mp3`),
      ...ACTON_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  if (caseId === "codebreaker") {
    return [
      ...CODEBREAKER_STORY.map((_, index) => `overview-${index}.mp3`),
      ...CODEBREAKER_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  if (caseId === "cold-chain") {
    return [
      ...COLD_CHAIN_STORY.map((_, index) => `overview-${index}.mp3`),
      ...COLD_CHAIN_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  if (caseId === "navigation") {
    return [
      ...NAVIGATION_STORY.map((_, index) => `overview-${index}.mp3`),
      ...NAVIGATION_TWIST.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  if (caseId === "driving-age") {
    return [
      ...OVERVIEW_PARAS.map((_, index) => `overview-${index}.mp3`),
      ...TWIST_PARAS.map((_, index) => `twist-${index}.mp3`),
    ];
  }
  return [];
}

async function clipIfPresent(caseId: string, name: string): Promise<string | null> {
  const res = await fetch(`/audio/${caseId}/${name}`, { method: "HEAD" });
  return res.ok ? name : null;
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
