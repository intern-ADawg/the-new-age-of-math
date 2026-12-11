/** Cases that passed desk intake and closed the per-case Neon ops gate (D-042 Modified A). */

export const SHIPPED_CASES = [
  {
    id: "driving-age",
    title: "Driving Age",
    route: "/case/driving-age",
    studentSubmit: true,
  },
  {
    id: "air-traffic-controller",
    title: "Air Traffic Controller",
    route: "/case/air-traffic-controller",
    studentSubmit: true,
  },
  {
    id: "a-coachs-dilemma",
    title: "A Coach's Dilemma",
    route: "/case/a-coachs-dilemma",
    studentSubmit: true,
  },
  {
    id: "acton-survey",
    title: "Acton Survey",
    route: "/case/acton-survey",
    studentSubmit: true,
  },
];

/** Desk rebuild in progress — not assignable until intake + ops gate pass. */
export const PORT_IN_PROGRESS = [
  {
    id: "codebreaker",
    title: "Codebreaker",
    route: "/case/codebreaker",
  },
  {
    id: "cold-chain",
    title: "Cold Chain",
    route: "/case/cold-chain",
  },
  {
    id: "navigation",
    title: "Navigation",
    route: "/case/navigation",
  },
];

const BY_ID = new Map(SHIPPED_CASES.map((c) => [c.id, c]));
const PORT_BY_ID = new Map(PORT_IN_PROGRESS.map((c) => [c.id, c]));

export function isShippedCaseId(caseId) {
  return BY_ID.has(caseId);
}

export function shippedCase(caseId) {
  return BY_ID.get(caseId) ?? null;
}

export function interactiveHref(caseId) {
  return BY_ID.get(caseId)?.route ?? null;
}

export function isPortInProgressCaseId(caseId) {
  return PORT_BY_ID.has(caseId);
}

export function portInProgressRoute(caseId) {
  return PORT_BY_ID.get(caseId)?.route ?? null;
}