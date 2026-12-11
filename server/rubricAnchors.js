/** K1–K6 anchors (PRD D-023 / RUBRIC proposed). Guide + grader reference only. */

export const RUBRIC_CRITERIA = ["K1", "K2", "K3", "K4", "K5", "K6"];

export const RUBRIC_LEVELS = new Set(["not_yet", "proficient", "exemplary"]);

export const RUBRIC_DESCRIPTORS = {
  K1: "Structure the problem — names the decision metric and variables; sets one given fact aside as irrelevant.",
  K2: "Compute and deliver — every deliverable present; numbers recompute from the model; units carried.",
  K3: "Assumptions and complexity — names assumptions the winner depends on, flexes one, reports if winner changes.",
  K4: "Defend the decision — one side argued from numbers; strongest counter; what would change their mind.",
  K5: "Reflect and revise — names one error or assumption changed, and why.",
  K6: "Field exposure — uses a source a practitioner would use for a number or rule they lacked.",
};