/**
 * Curriculum coverage read-model for /guide/curriculum — same spine as dashboard.html
 * (curriculum_tree + domain_coverage + cases_index + standards_spine). Read-only.
 */

import { loadReadmodel, corpusAvailable } from "./corpus.js";
import { SHIPPED_CASES } from "./shippedCases.js";
import { buildApprovedCaseLibrary } from "./approvedCaseLibrary.js";

const SHIPPED_IDS = new Set(SHIPPED_CASES.map((c) => c.id));

function normalizeTitle(t) {
  return String(t || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function indexCases(casesIndex) {
  const byTitle = new Map();
  const byId = new Map();
  for (const row of casesIndex?.cases || []) {
    byId.set(row.id, row);
    byTitle.set(normalizeTitle(row.title || row.id), row);
  }
  return { byTitle, byId };
}

function matchCase(title, idx) {
  const exact = idx.byTitle.get(normalizeTitle(title));
  if (exact) return exact;
  const n = normalizeTitle(title);
  for (const [key, row] of idx.byTitle) {
    if (key.includes(n) || n.includes(key)) return row;
  }
  return null;
}

function buildSkillIndex(spine) {
  const byId = new Map();
  for (const dom of spine?.domains || []) {
    for (const g of dom.groups || []) {
      for (const s of g.skills || []) {
        byId.set(s.id, {
          id: s.id,
          label: s.label,
          domain: dom.domain,
          group: g.group,
          n: s.n ?? (s.covered_by || []).length,
        });
      }
    }
  }
  return byId;
}

function buildSkillsByDomain(spine) {
  const skillsByDomain = {};
  for (const dom of spine?.domains || []) {
    const dskills = [];
    for (const g of dom.groups || []) {
      for (const s of g.skills || []) {
        dskills.push({
          id: s.id,
          label: s.label,
          n: s.n ?? (s.covered_by || []).length,
        });
      }
    }
    skillsByDomain[dom.domain] = dskills;
  }
  return skillsByDomain;
}

function spineDomainRows(actonDomains, skillsByDomain) {
  return (actonDomains || []).map((domain) => {
    const skills = skillsByDomain[domain] || [];
    const nCovered = skills.filter((s) => s.n > 0).length;
    const nSkills = skills.length;
    return {
      domain,
      n_skills: nSkills,
      n_covered: nCovered,
      uncovered: nSkills ? nSkills - nCovered : 0,
      pct: nSkills ? Math.round((1000 * nCovered) / nSkills) / 10 : null,
    };
  });
}

function branchSkillCoverage(tree, spine) {
  const skillsByDomain = buildSkillsByDomain(spine);

  const branches = [];
  for (const b of tree?.branches || []) {
    const doms = b.acton_domains || [];
    if (!doms.length) {
      branches.push({
        id: b.id,
        branch: b.branch,
        band: b.band,
        phase: b.phase,
        description: b.description,
        acton_domains: [],
        spine_by_domain: [],
        coverage: {
          state: "unmapped",
          n_skills: null,
          n_covered: null,
          pct: null,
          uncovered: null,
        },
      });
      continue;
    }
    const spineByDomain = spineDomainRows(doms, skillsByDomain);
    const sk = [];
    for (const d of doms) {
      const block = skillsByDomain[d];
      if (block) sk.push(...block);
    }
    const nCov = sk.filter((s) => s.n > 0).length;
    const nSkills = sk.length;
    branches.push({
      id: b.id,
      branch: b.branch,
      band: b.band,
      phase: b.phase,
      description: b.description,
      acton_domains: doms,
      spine_by_domain: spineByDomain,
      coverage: {
        state: nSkills ? "mapped" : "unmapped",
        n_skills: nSkills || null,
        n_covered: nSkills ? nCov : null,
        pct: nSkills ? Math.round((1000 * nCov) / nSkills) / 10 : null,
        uncovered: nSkills ? nSkills - nCov : null,
      },
    });
  }
  return branches;
}

function indexInterestDomains(domainsDoc) {
  const byId = new Map();
  for (const row of domainsDoc?.domains || []) {
    byId.set(row.id, row.name || row.id);
  }
  return byId;
}

function aggregateCaseTouch(cases, idx) {
  const domainCounts = new Map();
  const primarySkillCounts = new Map();
  const tiers = {};

  let nIndexed = 0;
  for (const c of cases) {
    if (!c.case_id) continue;
    const meta = idx.byId.get(c.case_id);
    if (!meta) continue;
    nIndexed += 1;
    for (const d of meta.domains_touched || []) {
      domainCounts.set(d, (domainCounts.get(d) || 0) + 1);
    }
    const ps = meta.primary_skill;
    if (ps) {
      primarySkillCounts.set(ps, (primarySkillCounts.get(ps) || 0) + 1);
    }
    if (meta.tier) {
      tiers[meta.tier] = (tiers[meta.tier] || 0) + 1;
    }
  }

  const sortByCount = (map) =>
    [...map.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([key, n]) => ({ label: key, n }));

  return {
    n_indexed: nIndexed,
    domains_touched: sortByCount(domainCounts),
    primary_skills: sortByCount(primarySkillCounts),
    tiers,
  };
}

function feedingDomains(row, domainNames) {
  const ids = row.domains || [];
  return {
    n_feeding: row.n_domains ?? ids.length,
    n_cases_in_feeders: row.n_existing_cases_in_those_domains ?? null,
    high_priority: (row.high_priority_domains || []).map((id) => ({
      id,
      name: domainNames.get(id) || id,
    })),
    domains: ids.map((id) => ({
      id,
      name: domainNames.get(id) || id,
    })),
    signature_skills_reachable: row.n_signature_skills_reachable ?? null,
    uncovered_signature_skills: row.n_uncovered_signature_skills_reachable ?? null,
    starvation_reasons: row.starvation_reasons || [],
  };
}

function buildSkillHeat(spine) {
  const domains = [];
  let totalSkills = 0;
  let totalUncovered = 0;
  const uncoveredSamples = [];

  for (const dom of spine?.domains || []) {
    const groups = [];
    let dskills = [];
    for (const g of dom.groups || []) {
      const sk = (g.skills || []).map((s) => ({
        id: s.id,
        label: s.label,
        n: s.n ?? (s.covered_by || []).length,
        case_count: (s.covered_by || []).length,
      }));
      groups.push({
        group: g.group,
        n: sk.length,
        uncovered: sk.filter((x) => x.n === 0).length,
      });
      dskills = dskills.concat(sk);
    }
    const uncovered = dskills.filter((s) => s.n === 0);
    totalSkills += dskills.length;
    totalUncovered += uncovered.length;
    for (const s of uncovered.slice(0, 5)) {
      uncoveredSamples.push({ domain: dom.domain, id: s.id, label: s.label });
    }
    domains.push({
      domain: dom.domain,
      n: dskills.length,
      uncovered: uncovered.length,
      thin: dskills.filter((s) => s.n >= 1 && s.n <= 2).length,
      healthy: dskills.filter((s) => s.n >= 3).length,
      groups,
    });
  }

  return {
    domains,
    totals: {
      skills: totalSkills,
      uncovered: totalUncovered,
      uncovered_pct: totalSkills ? Math.round((1000 * totalUncovered) / totalSkills) / 10 : null,
    },
    uncovered_samples: uncoveredSamples.slice(0, 40),
  };
}

function resolveCaseRefs(titles, idx) {
  return (titles || []).map((title) => {
    const meta = matchCase(title, idx);
    const id = meta?.id ?? null;
    return {
      title,
      case_id: id,
      shipped_in_hero_app: id ? SHIPPED_IDS.has(id) : false,
    };
  });
}

/** Khan-style expandable spine: domain → group → skill, each skill lists corpus cases. */
function buildSpineExplorer(spine, idx) {
  const domains = [];
  for (const dom of spine?.domains || []) {
    const groups = [];
    let nSkills = 0;
    let nCovered = 0;
    for (const g of dom.groups || []) {
      const skills = (g.skills || []).map((s) => {
        const n = s.n ?? (s.covered_by || []).length;
        return {
          id: s.id,
          label: s.label,
          kind: s.kind ?? null,
          n,
          status: n === 0 ? "uncovered" : n <= 2 ? "thin" : "healthy",
          cases: resolveCaseRefs(s.covered_by, idx),
        };
      });
      const gCovered = skills.filter((x) => x.n > 0).length;
      nSkills += skills.length;
      nCovered += gCovered;
      groups.push({
        group: g.group,
        n_skills: skills.length,
        n_covered: gCovered,
        pct: skills.length ? Math.round((1000 * gCovered) / skills.length) / 10 : null,
        skills,
      });
    }
    domains.push({
      domain: dom.domain,
      n_skills: nSkills,
      n_covered: nCovered,
      uncovered: nSkills - nCovered,
      pct: nSkills ? Math.round((1000 * nCovered) / nSkills) / 10 : null,
      groups,
    });
  }
  return { domains };
}

function mapSignatureSkills(ids, skillIndex) {
  return (ids || []).map((id) => {
    const meta = skillIndex.get(id);
    return {
      id,
      label: meta?.label ?? id,
      domain: meta?.domain ?? null,
      n: meta?.n ?? null,
      uncovered: meta ? meta.n === 0 : null,
    };
  });
}

/** Interest domains (Phase 4 roots): clusters, careers, cases, math branch links. */
function buildInterestExplorer(domainsDoc, idx, skillIndex) {
  const clusterOrder = (domainsDoc?.clusters || []).map((c) => c.name);
  const byCluster = new Map();
  for (const name of clusterOrder) byCluster.set(name, []);
  const other = [];

  for (const d of domainsDoc?.domains || []) {
    const sigIds = d.signature_skills || [];
    const uncIds = d.uncovered_signature_skills || [];
    const row = {
      id: d.id,
      name: d.name,
      cluster: d.cluster || "Other",
      one_line: d.one_line ?? null,
      why_it_engages: d.why_it_engages ?? null,
      authoring_priority: d.authoring_priority ?? null,
      math_branches: d.math_branches || [],
      n_signature_skills: d.n_signature_skills ?? sigIds.length,
      n_uncovered_signature_skills: d.n_uncovered_signature_skills ?? uncIds.length ?? null,
      signature_skills: mapSignatureSkills(sigIds, skillIndex),
      uncovered_signature_skills: mapSignatureSkills(uncIds, skillIndex),
      cases: resolveCaseRefs(d.existing_cases, idx),
      careers: (d.careers || []).map((c) => ({
        title: c.title,
        math_used: c.math_used ?? null,
        entry_path: c.entry_path ?? null,
      })),
    };
    const bucket = byCluster.get(row.cluster);
    if (bucket) bucket.push(row);
    else other.push(row);
  }

  const clusters = clusterOrder
    .map((name) => ({ name, domains: byCluster.get(name) || [] }))
    .filter((c) => c.domains.length > 0);
  if (other.length) clusters.push({ name: "Other", domains: other });

  return { clusters, domain_count: (domainsDoc?.domains || []).length };
}

export function buildCurriculumMap() {
  if (!corpusAvailable()) {
    return { available: false, reason: "readmodel_missing" };
  }

  const tree = loadReadmodel("curriculum_tree.json");
  const dcov = loadReadmodel("domain_coverage.json");
  const casesIndex = loadReadmodel("cases_index.json");
  const spine = loadReadmodel("standards_spine.json");
  const domainsDoc = loadReadmodel("domains.json");
  const idx = indexCases(casesIndex);
  const domainNames = indexInterestDomains(domainsDoc);

  const spineBranches = branchSkillCoverage(tree, spine);
  const coverageByBranch = new Map((dcov?.by_branch || []).map((b) => [b.branch, b]));

  const branches = spineBranches.map((b) => {
    const row = coverageByBranch.get(b.id) || {};
    const titles = row.existing_cases || [];
    const cases = titles.map((title) => {
      const meta = matchCase(title, idx);
      const id = meta?.id || null;
      const isHeroGap =
        id &&
        !SHIPPED_IDS.has(id) &&
        (meta?.status === "published" || meta?.status === "legacy");
      return {
        title,
        case_id: id,
        tier: meta?.tier ?? null,
        status: meta?.status ?? null,
        domains_touched: meta?.domains_touched || [],
        shipped_in_hero_app: id ? SHIPPED_IDS.has(id) : false,
        hero_gap: !!isHeroGap,
      };
    });
    const caseTouch = aggregateCaseTouch(cases, idx);
    const heroShipped = cases.filter((c) => c.shipped_in_hero_app);
    const heroGaps = cases.filter((c) => c.hero_gap);
    return {
      ...b,
      domain_starved: !!row.domain_starved,
      case_starved: !!row.case_starved,
      n_existing_cases: titles.length,
      n_domains: row.n_domains ?? null,
      feeding: coverageByBranch.has(b.id) ? feedingDomains(row, domainNames) : null,
      case_touch: caseTouch,
      existing_cases: cases,
      hero_shipped: heroShipped,
      hero_gaps: heroGaps,
      hero_shipped_count: heroShipped.length,
      hero_gap_count: heroGaps.length,
    };
  });

  const skillHeat = buildSkillHeat(spine);
  const skillIndex = buildSkillIndex(spine);
  const spineExplorer = buildSpineExplorer(spine, idx);
  const interestExplorer = buildInterestExplorer(domainsDoc, idx, skillIndex);
  const approvedLibrary = buildApprovedCaseLibrary();

  return {
    available: true,
    generated_at: dcov?._generated_at || null,
    explorer: {
      spine: spineExplorer,
      interests: interestExplorer,
      model:
        "Khan-style Common Core spine (domains → skills) with Math Builder cases as mastery evidence; curriculum branches and interest domains link careers to the same labels.",
    },
    pedagogy: {
      spine: "standards_spine.json — Khan Academy–aligned skill labels (Case Study Standards spreadsheet).",
      khan_sync:
        "Each case links terms and “how to…” lines to Khan (and allowlisted) lessons in Appendix G / warm-ups — same spine labels the dashboard uses.",
      application:
        "Cases are the real-world layer: a skill is “covered” when corpus cases tag it in covered_by[]; Hero 2.0 ships the seven-step player for assigned cases.",
      branches:
        "curriculum_tree.json — 10 MS→HS branches; acton_domains connect interests and careers to the skill spine.",
    },
    skill_heat: skillHeat,
    approved_library: {
      total: approvedLibrary.total,
      published: approvedLibrary.published,
      legacy: approvedLibrary.legacy,
      shipped_in_hero_app: approvedLibrary.shipped_in_hero_app,
    },
    headline: {
      corpus_cases: approvedLibrary.total || dcov?.totals?.corpus_cases || null,
      approved_cases: approvedLibrary.total,
      branches: branches.length,
      case_starved_branches: branches.filter((b) => b.case_starved).length,
      domain_starved_branches: branches.filter((b) => b.domain_starved).length,
      spine_skills: skillHeat.totals.skills ?? dcov?.totals?.spine_skills ?? null,
      spine_uncovered: skillHeat.totals.uncovered ?? dcov?.totals?.spine_skills_uncovered ?? null,
      spine_uncovered_pct: skillHeat.totals.uncovered_pct,
      hero_shipped_total: SHIPPED_CASES.length,
      hero_shipped_ids: [...SHIPPED_IDS],
    },
    phases: tree?.phases || [],
    branches,
    ensure_coverage: {
      rule_skill_spine:
        "Every spine skill should have n≥1 case in covered_by[] — assign or author cases on uncovered skills (Khan lesson + case application).",
      rule_case_starved:
        "Fewer than 10 corpus cases reach this branch via its domains (domain_coverage.json).",
      rule_domain_starved:
        "Branch has fewer than 6 feeding domains or no HIGH-priority domain.",
      rule_hero_app:
        "Published/legacy cases should ship in Math Builder 2.0 (seven-step format) to close hero_gap_count.",
      rule_khan:
        "In each case, Appendix G / gterm links must stay on allowlisted domains (Khan first) so Heroes can sync video practice with in-case work.",
    },
  };
}