/**
 * Full approved case library for guide views.
 * Approved = published or legacy in cases_index.json (same rule as admin_core assignable catalogue).
 * Read-only (D-015).
 */

import { corpusAvailable, loadReadmodel } from "./corpus.js";
import {
  SHIPPED_CASES,
  PORT_IN_PROGRESS,
  isShippedCaseId,
  isPortInProgressCaseId,
  interactiveHref,
  portInProgressRoute,
} from "./shippedCases.js";

export const APPROVED_STATUSES = new Set(["published", "legacy"]);

export function isApprovedCaseStatus(status) {
  return APPROVED_STATUSES.has(status);
}

function bandKey(band) {
  return [...(band || [])].sort().join(",");
}

function toLibraryRow(c) {
  const id = c.id;
  const shipped = isShippedCaseId(id);
  const inProgress = isPortInProgressCaseId(id);
  return {
    id,
    title: c.title || id,
    status: c.status,
    tier: c.tier ?? null,
    band: c.band || [],
    studio: c.studio ?? null,
    domains_touched: c.domains_touched || [],
    standards_count: c.standards_count ?? null,
    complexity: c.complexity ?? null,
    primary_skill: c.primary_skill ?? null,
    shipped_in_hero_app: shipped,
    port_in_progress: inProgress,
    assignable: shipped,
    hero_route: shipped ? interactiveHref(id) : inProgress ? portInProgressRoute(id) : null,
    preview_route: `/guide/library/${id}`,
  };
}

export function listApprovedCases(casesIndex) {
  const rows = (casesIndex?.cases || []).filter((c) => isApprovedCaseStatus(c.status)).map(toLibraryRow);
  rows.sort((a, b) => {
    if (a.status !== b.status) return a.status === "published" ? -1 : 1;
    const bandCmp = bandKey(a.band).localeCompare(bandKey(b.band));
    if (bandCmp) return bandCmp;
    return a.title.localeCompare(b.title);
  });
  return rows;
}

export function buildApprovedCaseLibrary() {
  if (!corpusAvailable()) {
    return {
      available: false,
      reason: "readmodel_missing",
      total: 0,
      published: 0,
      legacy: 0,
      shipped_in_hero_app: SHIPPED_CASES.length,
      cases: [],
    };
  }

  const cases = listApprovedCases(loadReadmodel("cases_index.json"));
  return {
    available: true,
    total: cases.length,
    published: cases.filter((c) => c.status === "published").length,
    legacy: cases.filter((c) => c.status === "legacy").length,
    shipped_in_hero_app: cases.filter((c) => c.shipped_in_hero_app).length,
    port_in_progress: PORT_IN_PROGRESS.length,
    cases,
  };
}

export function getApprovedCase(caseId) {
  const library = buildApprovedCaseLibrary();
  if (!library.available) return { available: false, reason: library.reason, case: null };
  const row = library.cases.find((c) => c.id === caseId) || null;
  return { available: true, case: row };
}
