/**
 * The desk format is the Driving Age student path.
 * A published page passes only when its tabs are those steps, in that order.
 * A missing step is a gap. It is not a pass, and it is not left unrecorded.
 */

import { CHAPTER_RUBRIC, type ChapterGrade } from "./chapterRubric";

export const DRIVING_AGE_STEPS = [
  "Story",
  "Warm-up",
  "Dilemma",
  "Data",
  "Notebook",
  "Twist",
  "Submit",
] as const;

export type FormatGrade = {
  status: "pass" | "gap" | "not-recorded";
  detail: string;
  found: string[];
  missing: string[];
  extra: string[];
};

export function tabsFromPublishedHtml(html: string): string[] | null {
  const nav = html.match(/<nav\s+class="tabs"[\s\S]*?<\/nav>/i);
  if (!nav) return null;
  const labels = [...nav[0].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((match) =>
    match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
  );
  return labels.length > 0 ? labels : null;
}

export function gradeFormat(found: string[] | null): FormatGrade {
  if (!found) {
    return {
      status: "not-recorded",
      detail: "The published page has no tab list, so the format was not compared.",
      found: [],
      missing: [...DRIVING_AGE_STEPS],
      extra: [],
    };
  }
  const required = [...DRIVING_AGE_STEPS];
  const missing = required.filter((step) => !found.includes(step));
  const extra = found.filter((step) => !required.includes(step as (typeof DRIVING_AGE_STEPS)[number]));
  const sameOrder = found.length === required.length && found.every((step, index) => step === required[index]);
  if (sameOrder) {
    return {
      status: "pass",
      detail: "The steps are Story, Warm-up, Dilemma, Data, Notebook, Twist, and Submit.",
      found,
      missing: [],
      extra: [],
    };
  }
  const parts: string[] = [];
  if (missing.length > 0) parts.push(`Missing ${missing.join(", ")}.`);
  if (extra.length > 0) parts.push(`This page uses ${extra.join(", ")} instead.`);
  if (missing.length === 0 && extra.length === 0) parts.push("The steps are present in a different order.");
  parts.push(`Found ${found.join(", ")}.`);
  return { status: "gap", detail: parts.join(" "), found, missing, extra };
}

/** Chapter rows after the format check. A library page never receives a content pass. */
export function chaptersForFormat(grade: FormatGrade): ChapterGrade[] {
  return CHAPTER_RUBRIC.map((spec) => {
    if (grade.status === "not-recorded") {
      return {
        ...spec,
        status: "not-recorded",
        detail: "The format check has no page, so this chapter was not graded.",
      };
    }
    if (spec.id === "coaching") {
      return {
        ...spec,
        status: "gap",
        detail: "No coach rules are stored for this case. The Driving Age coaching check was not applied.",
      };
    }
    if (spec.id === "math") {
      return {
        ...spec,
        status: "gap",
        detail: "No case model is stored for this case. The Driving Age math check was not applied.",
      };
    }
    if (grade.missing.includes(spec.label)) {
      return {
        ...spec,
        status: "gap",
        detail: `No ${spec.label} step. The format check has the full list.`,
      };
    }
    if (grade.status === "pass") {
      return {
        ...spec,
        status: "gap",
        detail: "The step is on the page. This desk has no content rubric for this case, so it is not a pass.",
      };
    }
    return {
      ...spec,
      status: "gap",
      detail: `The page has a ${spec.label} step. The format check has the full list.`,
    };
  });
}
