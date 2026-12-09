/**
 * First 10 library cases by id, read on 26 Nov 2026.
 * Rule: published or legacy, an interactive page in the case folder, not Driving Age.
 * Counts are from pipeline_status.json generated 2026-11-24.
 * 175 cases matched. This is the first 10 by id, not a priority ranking.
 * verified is true only when a classroom run is filed. None of these have one.
 * This snapshot does not copy the cases.
 */

export type LibraryRow = {
  id: string;
  title: string;
  blockers: number;
  gaps: number;
  verified: false;
};

export const LIBRARY_BATCH: LibraryRow[] = [
  { id: "a-coachs-dilemma", title: "A Coach's Dilemma", blockers: 0, gaps: 5, verified: false },
  { id: "acton-survey", title: "Acton Survey", blockers: 0, gaps: 7, verified: false },
  { id: "air-traffic-controller", title: "Air Traffic Controller", blockers: 0, gaps: 9, verified: false },
  { id: "airbnb-or-landlord", title: "AirBnb Or Landlord", blockers: 0, gaps: 7, verified: false },
  { id: "airplane-manufacturer", title: "Airplane Manufacturer", blockers: 0, gaps: 9, verified: false },
  { id: "airstrike", title: "Airstrike", blockers: 0, gaps: 6, verified: false },
  { id: "alert-curve", title: "The Alert Curve", blockers: 0, gaps: 4, verified: false },
  { id: "apron-order", title: "Apron Order", blockers: 0, gaps: 2, verified: false },
  { id: "archery-camp", title: "Archery Camp", blockers: 0, gaps: 7, verified: false },
  { id: "baseball-lineup", title: "Baseball Lineup", blockers: 0, gaps: 5, verified: false },
];
