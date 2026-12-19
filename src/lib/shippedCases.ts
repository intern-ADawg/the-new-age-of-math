/** Mirror of server/shippedCases.js — cases assignable in the Hero app. */

export type ShippedCase = {
  id: string;
  title: string;
  route: string;
  studentSubmit: boolean;
};

export const SHIPPED_CASES: ShippedCase[] = [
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
  {
    id: "codebreaker",
    title: "Codebreaker",
    route: "/case/codebreaker",
    studentSubmit: true,
  },
  {
    id: "cold-chain",
    title: "Cold Chain",
    route: "/case/cold-chain",
    studentSubmit: true,
  },
  {
    id: "navigation",
    title: "Navigation",
    route: "/case/navigation",
    studentSubmit: true,
  },
  {
    id: "robotics-engineer",
    title: "Robotics Engineer",
    route: "/case/robotics-engineer",
    studentSubmit: true,
  },
  {
    id: "airplane-manufacturer",
    title: "Airplane Manufacturer",
    route: "/case/airplane-manufacturer",
    studentSubmit: true,
  },
  {
    id: "electoral-college",
    title: "Electoral College",
    route: "/case/electoral-college",
    studentSubmit: true,
  },
  {
    id: "gerrymandering",
    title: "Gerrymandering",
    route: "/case/gerrymandering",
    studentSubmit: true,
  },
  {
    id: "family-trip",
    title: "Family Trip",
    route: "/case/family-trip",
    studentSubmit: true,
  },
  {
    id: "wildfire",
    title: "Wildfire",
    route: "/case/wildfire",
    studentSubmit: true,
  },
  {
    id: "payroll-2-0",
    title: "Payroll 2.0",
    route: "/case/payroll-2-0",
    studentSubmit: true,
  },
  {
    id: "nuclear-waste",
    title: "Nuclear Waste",
    route: "/case/nuclear-waste",
    studentSubmit: true,
  },
  {
    id: "house-plans",
    title: "House Plans",
    route: "/case/house-plans",
    studentSubmit: true,
  },
  {
    id: "travel-planner",
    title: "Travel Planner",
    route: "/case/travel-planner",
    studentSubmit: true,
  },
  {
    id: "cinema",
    title: "Cinema",
    route: "/case/cinema",
    studentSubmit: true,
  },
];

export const PORT_IN_PROGRESS: Pick<ShippedCase, "id" | "title" | "route">[] = [];

const BY_ID = new Map(SHIPPED_CASES.map((c) => [c.id, c]));
const PORT_BY_ID = new Map(PORT_IN_PROGRESS.map((c) => [c.id, c]));

export function isShippedCaseId(caseId: string): boolean {
  return BY_ID.has(caseId);
}

export function shippedCase(caseId: string): ShippedCase | undefined {
  return BY_ID.get(caseId);
}

export function interactiveHrefFor(caseId: string): string | null {
  return BY_ID.get(caseId)?.route ?? null;
}

export function isPortInProgressCaseId(caseId: string): boolean {
  return PORT_BY_ID.has(caseId);
}

export function portInProgressRoute(caseId: string): string | null {
  return PORT_BY_ID.get(caseId)?.route ?? null;
}