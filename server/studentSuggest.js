import {
  corpusAvailable,
  curriculumBranches,
  interestClusters,
  loadReadmodel,
} from "./corpus.js";
import { completedCaseIds, getSelfAssessment } from "./db.js";
import { suggestCases } from "./suggestCases.js";

export function corpusMeta() {
  return {
    available: corpusAvailable(),
    clusters: corpusAvailable() ? interestClusters() : [],
    branches: corpusAvailable() ? curriculumBranches() : [],
  };
}

export async function suggestForUser(userId, limit = 5) {
  if (!corpusAvailable()) {
    return { suggestions: [], reason: "corpus_unavailable", corpus: false };
  }
  const selfAssessment = await getSelfAssessment(userId);
  const completed = await completedCaseIds(userId);
  const result = suggestCases({
    selfAssessment,
    completedCaseIds: completed,
    domainsDoc: loadReadmodel("domains.json"),
    casesIndex: loadReadmodel("cases_index.json"),
    curriculumTree: loadReadmodel("curriculum_tree.json"),
    limit,
  });
  return { ...result, corpus: true };
}