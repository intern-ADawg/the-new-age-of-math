import fs from "node:fs";
import path from "node:path";

/** Reviews live only under desk-reviews/ in this app. They are not the case library. */

const ANSWERS = new Set(["yes", "not-yet"]);

export function reviewPath(root, id) {
  if (typeof id !== "string" || !/^[a-z0-9-]{1,80}$/.test(id)) {
    throw new Error("Review id is not allowed");
  }
  const dir = path.resolve(root, "desk-reviews");
  const dest = path.resolve(dir, `${id}.json`);
  if (!dest.startsWith(dir + path.sep)) throw new Error("Review path escaped");
  return dest;
}

export function saveReview(root, body) {
  if (!body || typeof body !== "object") throw new Error("Review is missing");
  if (body.libraryWrite) throw new Error("This desk does not write the library");
  if (!ANSWERS.has(body.answer)) throw new Error("Sign-off must be yes or not yet");
  if (body.questions != null && typeof body.questions !== "string") {
    throw new Error("Questions must be text");
  }
  const dest = reviewPath(root, body.id);
  const stored = {
    id: body.id,
    answer: body.answer,
    questions: typeof body.questions === "string" ? body.questions : "",
  };
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(stored, null, 2));
  return stored;
}

export function readReview(root, id) {
  const dest = reviewPath(root, id);
  if (!fs.existsSync(dest)) return null;
  return JSON.parse(fs.readFileSync(dest, "utf8"));
}
