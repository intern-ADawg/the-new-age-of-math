import type { IntakeStatus } from "./intakeChecklist";
import { SHIPPED_CASES } from "../lib/shippedCases";

/** Per-case ops gate (D-042 Modified A). Intake can pass before this row passes. */
export type OpsGateEvidence = {
  caseId: string;
  studentRoute: boolean;
  inCatalog: boolean;
  studentSubmit: boolean;
};

export function opsGateRows(evidence: OpsGateEvidence) {
  const shipped = SHIPPED_CASES.some((c) => c.id === evidence.caseId);
  const rows: { id: string; label: string; status: IntakeStatus; detail: string }[] = [
    {
      id: "ops-route",
      label: "Hero route wired",
      status: evidence.studentRoute ? "pass" : "gap",
      detail: evidence.studentRoute
        ? "This case opens on its own student URL."
        : "Add a /case/… route in App.tsx.",
    },
    {
      id: "ops-catalog",
      label: "Catalog entry",
      status: evidence.inCatalog ? "pass" : "gap",
      detail: evidence.inCatalog
        ? "The case appears in cases.ts for assignment links."
        : "Add metadata to cases.ts.",
    },
    {
      id: "ops-submit",
      label: "Submit on Neon",
      status: evidence.studentSubmit ? "pass" : "gap",
      detail: evidence.studentSubmit
        ? "Submit posts to /api/submit and marks progress submitted."
        : "Wire submit + syncProgress for this case.",
    },
    {
      id: "ops-shipped",
      label: "Assignable in app",
      status: shipped && evidence.studentRoute && evidence.studentSubmit ? "pass" : "gap",
      detail: shipped
        ? "listed in shippedCases — guides and bootstrap can assign it."
        : "Add to server/shippedCases.js after the three rows above pass.",
    },
  ];
  return rows;
}

export function opsGateOpen(rows: ReturnType<typeof opsGateRows>): boolean {
  return rows.some((r) => r.status === "gap");
}