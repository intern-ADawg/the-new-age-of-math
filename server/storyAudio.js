import fs from "node:fs";
import path from "node:path";

export function listStoryAudio(root, id) {
  if (!/^[a-z0-9-]{1,80}$/.test(id)) throw new Error("Case id is not allowed");
  const audioRoot = path.resolve(root, "public", "audio");
  const dir = path.resolve(audioRoot, id);
  if (dir !== audioRoot && !dir.startsWith(audioRoot + path.sep)) throw new Error("Path is not allowed");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".mp3"))
    .sort();
}
