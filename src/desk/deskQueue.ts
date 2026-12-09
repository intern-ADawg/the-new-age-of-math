/** Queue groups. Derived from what is already stored. This does not move a case. */

export type QueueAnswer = "yes" | "not-yet" | "unset";

export type QueueCase = {
  id: string;
  title: string;
  openLabel: string;
};

export function splitDesk(cases: QueueCase[], answers: Record<string, QueueAnswer>) {
  const waiting: QueueCase[] = [];
  const signed: QueueCase[] = [];
  for (const row of cases) {
    if (answers[row.id] === "yes") signed.push(row);
    else waiting.push(row);
  }
  return { waiting, signed };
}
