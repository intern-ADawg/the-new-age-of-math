import type { CaseTerm } from "../data/caseTerms";

function isWordChar(ch: string | undefined): boolean {
  return !!ch && /[A-Za-z0-9]/.test(ch);
}

type Needle = { alias: string; term: CaseTerm };

function needlesFor(terms: CaseTerm[]): Needle[] {
  return terms
    .flatMap((term) => [term.label, ...(term.aliases ?? [])].map((alias) => ({ alias, term })))
    .filter((item) => item.alias.trim().length >= 2)
    .sort((a, b) => b.alias.length - a.alias.length);
}

export function splitTermText(text: string, terms: CaseTerm[]): { text: string; term?: CaseTerm }[] {
  if (!text || terms.length === 0) return [{ text }];
  const needles = needlesFor(terms);
  const lower = text.toLowerCase();
  const hits: { start: number; end: number; term: CaseTerm }[] = [];

  for (const { alias, term } of needles) {
    const needle = alias.toLowerCase();
    let from = 0;
    while (from < lower.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      const before = at === 0 ? undefined : text[at - 1];
      const after = text[at + needle.length];
      const overlaps = hits.some((hit) => at < hit.end && at + needle.length > hit.start);
      if (!isWordChar(before) && !isWordChar(after) && !overlaps) {
        hits.push({ start: at, end: at + needle.length, term });
      }
      from = at + 1;
    }
  }

  hits.sort((a, b) => a.start - b.start);
  const parts: { text: string; term?: CaseTerm }[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.start > cursor) parts.push({ text: text.slice(cursor, hit.start) });
    parts.push({ text: text.slice(hit.start, hit.end), term: hit.term });
    cursor = hit.end;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts.length > 0 ? parts : [{ text }];
}
