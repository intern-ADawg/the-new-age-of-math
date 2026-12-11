import fs from "node:fs";
import path from "node:path";

/** Read the published student page. This does not write the library. */

const DEFAULT_CASES = "/Users/manan/Documents/Claude/Projects/Math Builder/cases";

export function readCasePage(root, id) {
  if (!root) return null;
  if (typeof id !== "string" || !/^[a-z0-9-]{1,80}$/.test(id)) {
    throw new Error("Case id is not allowed");
  }
  const cases = path.resolve(root);
  const dir = path.resolve(cases, id, "published");
  if (!dir.startsWith(cases + path.sep)) throw new Error("Case path escaped");
  if (!fs.existsSync(dir)) return null;
  const name = fs.readdirSync(dir).find((file) => file.endsWith("Interactive.html"));
  if (!name) return null;
  const dest = path.resolve(dir, name);
  if (!dest.startsWith(dir + path.sep)) throw new Error("Case path escaped");
  return fs.readFileSync(dest, "utf8");
}

export function caseLibraryRoot() {
  if (process.env.MATH_BUILDER_CASES) return process.env.MATH_BUILDER_CASES;
  if (process.env.VERCEL) return null;
  return DEFAULT_CASES;
}
