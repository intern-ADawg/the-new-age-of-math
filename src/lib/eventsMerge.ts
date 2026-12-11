/** Remote wins on id collision (Neon authoritative when signed in). */
export function mergeEvents<T extends { id: string; ts: string }>(local: T[], remote: T[]): T[] {
  const byId = new Map<string, T>();
  for (const e of local) byId.set(e.id, e);
  for (const e of remote) byId.set(e.id, e);
  return [...byId.values()].sort((a, b) => a.ts.localeCompare(b.ts)).slice(-500);
}