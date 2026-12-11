import { isShippedCaseId } from "./shippedCases.js";

/** Port of admin_core._match_score + suggest_cases (read-only corpus). */

export const GRADE_TO_TIER = { 6: 1, 7: 1, 8: 2, 9: 2, 10: 3, 11: 3, 12: 4 };
export const TIER_NUM = { T1: 1, T2: 2, T3: 3, T4: 4 };

export function matchScore(caseRow, domPriority, learnerBranchDomains, gradeLevel) {
  const breakdown = {};
  const domainPts = { HIGH: 30, MEDIUM: 20, LOW: 10 }[domPriority] || 10;
  breakdown["Matches a priority interest area"] = domainPts;

  const touched = new Set(caseRow.domains_touched || []);
  const overlap =
    learnerBranchDomains && learnerBranchDomains.size
      ? [...touched].filter((d) => learnerBranchDomains.has(d)).length
      : 0;
  const skillsPts =
    learnerBranchDomains && learnerBranchDomains.size ? Math.min(30, overlap * 10) : 15;
  breakdown[
    learnerBranchDomains && learnerBranchDomains.size
      ? "Overlaps their current course"
      : "Current course not on file"
  ] = skillsPts;

  const tier = caseRow.tier;
  const tierNum = TIER_NUM[tier];
  let tierPts;
  if (tierNum && gradeLevel && gradeLevel in GRADE_TO_TIER) {
    const dist = Math.abs(tierNum - GRADE_TO_TIER[gradeLevel]);
    tierPts = { 0: 40, 1: 20, 2: 5 }[dist] ?? 0;
    breakdown[
      dist === 0
        ? `${tier} fits grade ${gradeLevel}`
        : `${tier} vs. expected tier for grade ${gradeLevel}`
    ] = tierPts;
  } else if (tierNum) {
    tierPts = 20;
    breakdown[`${tier}, real difficulty rating (grade not on file to check fit)`] = tierPts;
  } else {
    tierPts = 5;
    breakdown["No tier yet — older, unvetted case"] = tierPts;
  }

  return [domainPts + skillsPts + tierPts, breakdown];
}

/**
 * @param {object} input
 * @param {object} input.selfAssessment
 * @param {Set<string>} input.completedCaseIds
 * @param {object} input.domainsDoc
 * @param {object} input.casesIndex
 * @param {object} input.curriculumTree
 * @param {number} [input.limit]
 */
export function suggestCases(input) {
  const sa = input.selfAssessment;
  if (!sa?.reviewed_by_guide || !sa.interests?.length) {
    return { suggestions: [], reason: "needs_reviewed_self_assessment" };
  }

  const domainsDoc = input.domainsDoc;
  const idToName = Object.fromEntries((domainsDoc.clusters || []).map((c) => [c.id, c.name]));
  const wantedClusterNames = new Set(
    sa.interests.filter((i) => idToName[i]).map((i) => idToName[i]),
  );

  const byTitle = Object.fromEntries(
    (input.casesIndex.cases || [])
      .filter((c) => c.status === "published" || c.status === "legacy")
      .map((c) => [c.title, c]),
  );

  const already = input.completedCaseIds || new Set();

  let learnerBranchDomains = new Set();
  if (sa.current_branch && input.curriculumTree?.branches) {
    const branch = input.curriculumTree.branches.find((b) => b.id === sa.current_branch);
    if (branch?.acton_domains) learnerBranchDomains = new Set(branch.acton_domains);
  }
  const gradeLevel = sa.grade_level;

  const priorityRank = { HIGH: 0, MEDIUM: 1, LOW: 2 };
  const matchingDomains = (domainsDoc.domains || [])
    .filter((d) => wantedClusterNames.has(d.cluster))
    .sort(
      (a, b) =>
        (priorityRank[a.authoring_priority] ?? 3) - (priorityRank[b.authoring_priority] ?? 3),
    );

  const seen = new Set();
  const candidates = [];
  for (const dom of matchingDomains) {
    for (const title of dom.existing_cases || []) {
      const caseRow = byTitle[title];
      if (!caseRow || already.has(caseRow.id) || seen.has(caseRow.id)) continue;
      seen.add(caseRow.id);
      const career = (dom.careers || [{}])[0];
      const [score, breakdown] = matchScore(
        caseRow,
        dom.authoring_priority,
        learnerBranchDomains,
        gradeLevel,
      );
      candidates.push({
        case_id: caseRow.id,
        title: caseRow.title || caseRow.id,
        tier: caseRow.tier,
        band: caseRow.band || [],
        domain: dom.name,
        why_it_engages: dom.why_it_engages,
        career_title: career.title,
        domains_touched: caseRow.domains_touched || [],
        standards_count: caseRow.standards_count,
        primary_metric: caseRow.primary_metric,
        match_score: score,
        match_breakdown: breakdown,
        shipped_in_app: isShippedCaseId(caseRow.id),
      });
    }
  }

  candidates.sort((a, b) => b.match_score - a.match_score);
  const limit = Math.min(Math.max(input.limit ?? 5, 1), 10);
  return { suggestions: candidates.slice(0, limit), reason: null };
}