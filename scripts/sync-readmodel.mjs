#!/usr/bin/env node
/**
 * Copy core readmodel JSON into content/readmodel/ for cloud deploy (D-060 Cloud-1).
 * Read-only — never writes to Math Builder source.
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(REPO_ROOT, ".env.local") });
dotenv.config({ path: path.join(REPO_ROOT, ".env") });
const DEST = path.join(REPO_ROOT, "content", "readmodel");

const CORE_FILES = [
  "curriculum_tree.json",
  "domains.json",
  "cases_index.json",
  "standards_spine.json",
  "domain_coverage.json",
];

function resolveSource() {
  if (process.env.MATH_BUILDER_READMODEL) {
    return path.resolve(process.env.MATH_BUILDER_READMODEL);
  }
  const candidates = [
    path.resolve(REPO_ROOT, "..", "Claude", "Projects", "Math Builder", "readmodel"),
    path.resolve(REPO_ROOT, "..", "Math Builder", "readmodel"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "cases_index.json"))) return dir;
  }
  return null;
}

const src = resolveSource();
if (!src) {
  console.error(
    "Set MATH_BUILDER_READMODEL to your Math Builder readmodel/ folder, or place Math Builder beside this repo.",
  );
  process.exit(1);
}

fs.mkdirSync(DEST, { recursive: true });
let bytes = 0;
let copied = 0;
for (const name of CORE_FILES) {
  const from = path.join(src, name);
  if (!fs.existsSync(from)) {
    console.warn(`skip missing: ${name}`);
    continue;
  }
  const buf = fs.readFileSync(from);
  fs.writeFileSync(path.join(DEST, name), buf);
  bytes += buf.length;
  copied += 1;
  console.log(`copied ${name} (${buf.length} bytes)`);
}

console.log(`\nDone: ${copied} files, ${bytes} bytes → content/readmodel/`);
if (copied < 3) {
  console.error("Expected at least curriculum_tree, domains, cases_index.");
  process.exit(1);
}