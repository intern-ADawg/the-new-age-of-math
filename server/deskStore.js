import fs from "node:fs";
import path from "node:path";

/** Drafts live only under desk-drafts/ inside this app. Driving Age cannot be overwritten. */
export function draftPath(root, id) {
  if (typeof id !== "string" || !/^[a-z0-9-]{1,80}$/.test(id)) {
    throw new Error("Draft id is not allowed");
  }
  if (id === "driving-age") {
    throw new Error("Driving Age is read-only");
  }
  const dir = path.resolve(root, "desk-drafts");
  const dest = path.resolve(dir, `${id}.json`);
  if (!dest.startsWith(dir + path.sep)) throw new Error("Draft path escaped");
  return dest;
}

export function saveDraft(root, draft) {
  if (!draft || typeof draft !== "object") throw new Error("Draft is missing");
  if (draft.libraryWrite) throw new Error("This desk does not write the library");
  if (draft.readOnly) throw new Error("Read-only decks are not saved");
  const dest = draftPath(root, draft.id);
  const stored = { ...draft, libraryWrite: false, readOnly: false };
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(stored, null, 2));
  return stored;
}

export function listDrafts(root) {
  const dir = path.resolve(root, "desk-drafts");
  if (!fs.existsSync(dir)) return [];
  const rows = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".json")) continue;
    const id = name.slice(0, -".json".length);
    try {
      const draft = readDraft(root, id);
      if (!draft || draft.id === "driving-age") continue;
      rows.push({ id: draft.id, title: typeof draft.title === "string" ? draft.title : draft.id });
    } catch {
      continue;
    }
  }
  rows.sort((a, b) => a.id.localeCompare(b.id));
  return rows;
}

export function readDraft(root, id) {
  const dest = draftPath(root, id);
  if (!fs.existsSync(dest)) return null;
  return JSON.parse(fs.readFileSync(dest, "utf8"));
}
