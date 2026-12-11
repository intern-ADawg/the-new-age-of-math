import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { caseLibraryRoot } from "./casePage.js";

/** Read-only Math Builder readmodel. Never writes (D-015, D-043). */

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUNDLED_READMODEL = path.join(REPO_ROOT, "content", "readmodel");

function bundledReadmodelReady() {
  return (
    fs.existsSync(path.join(BUNDLED_READMODEL, "cases_index.json")) &&
    fs.existsSync(path.join(BUNDLED_READMODEL, "domains.json")) &&
    fs.existsSync(path.join(BUNDLED_READMODEL, "curriculum_tree.json"))
  );
}

/** env → bundled git snapshot → legacy sibling of case library (dev). */
export function readmodelRoot() {
  const fromEnv = process.env.MATH_BUILDER_READMODEL;
  if (fromEnv) return path.resolve(fromEnv);
  if (bundledReadmodelReady()) return BUNDLED_READMODEL;
  const lib = caseLibraryRoot();
  if (lib) return path.resolve(lib, "..", "readmodel");
  return BUNDLED_READMODEL;
}

/** For health checks — no full path leak required. */
export function readmodelSourceKind() {
  if (process.env.MATH_BUILDER_READMODEL) return "env";
  if (bundledReadmodelReady()) return "bundled";
  const lib = caseLibraryRoot();
  if (lib && fs.existsSync(path.join(path.resolve(lib, "..", "readmodel"), "cases_index.json"))) {
    return "legacy";
  }
  return "missing";
}

function loadJsonFile(root, name) {
  if (!/^[a-z0-9_.-]+\.json$/i.test(name)) {
    throw new Error("Readmodel filename is not allowed");
  }
  const file = path.resolve(root, name);
  if (!file.startsWith(root + path.sep)) throw new Error("Readmodel path escaped");
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

let cache = null;

export function loadReadmodel(name) {
  const root = readmodelRoot();
  if (!cache) cache = new Map();
  const key = `${root}:${name}`;
  if (!cache.has(key)) {
    const doc = loadJsonFile(root, name);
    cache.set(key, doc);
  }
  return cache.get(key);
}

export function corpusAvailable() {
  const root = readmodelRoot();
  return (
    fs.existsSync(path.join(root, "cases_index.json")) &&
    fs.existsSync(path.join(root, "domains.json")) &&
    fs.existsSync(path.join(root, "curriculum_tree.json"))
  );
}

export function interestClusters() {
  const domains = loadReadmodel("domains.json");
  if (!domains?.clusters) return [];
  return domains.clusters.map((c) => ({ id: c.id, name: c.name }));
}

export function curriculumBranches() {
  const tree = loadReadmodel("curriculum_tree.json");
  if (!tree?.branches) return [];
  return tree.branches.map((b) => ({
    id: b.id,
    branch: b.branch,
    band: b.band,
    phase: b.phase,
  }));
}