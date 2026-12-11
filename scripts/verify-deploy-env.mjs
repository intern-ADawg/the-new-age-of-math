#!/usr/bin/env node
/**
 * Pre-deploy env check (Cloud-2). Read-only; does not print secret values.
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(ROOT, ".env.local") });
dotenv.config({ path: path.join(ROOT, ".env") });

const REQUIRED = [
  "DATABASE_URL",
  "CLERK_SECRET_KEY",
  "VITE_CLERK_PUBLISHABLE_KEY",
  "OPENROUTER_API_KEY",
];

const bundled = path.join(ROOT, "content", "readmodel", "cases_index.json");
let missing = REQUIRED.filter((k) => !(process.env[k] || "").trim());
const hasBundled = fs.existsSync(bundled);
if (!process.env.MATH_BUILDER_READMODEL?.trim() && !hasBundled) {
  console.error(
    "Missing corpus: set MATH_BUILDER_READMODEL or run npm run sync:readmodel and commit content/readmodel/",
  );
  missing.push("MATH_BUILDER_READMODEL|content/readmodel");
}

if (missing.length) {
  console.error("Deploy env check FAILED. Missing:");
  for (const k of missing) console.error(`  - ${k}`);
  process.exit(1);
}

console.log("Deploy env check OK.");
console.log(`  corpus: ${hasBundled ? "bundled readmodel" : "MATH_BUILDER_READMODEL env"}`);
console.log(`  APP_URL: ${(process.env.APP_URL || "(set on Vercel)").slice(0, 60)}`);
process.exit(0);