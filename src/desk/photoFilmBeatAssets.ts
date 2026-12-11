/**
 * Per-beat photo film integrity (D-055). Teaching-line gaps alone can pass while every beat reuses one still.
 */

export function beatPhotoFilmReuseGaps(beatSrcs: readonly string[]): string[] {
  const bySrc = new Map<string, number[]>();
  beatSrcs.forEach((src, index) => {
    const hits = bySrc.get(src) ?? [];
    hits.push(index);
    bySrc.set(src, hits);
  });
  const gaps: string[] = [];
  for (const [src, indices] of bySrc) {
    if (indices.length > 1) {
      gaps.push(`beats ${indices.join(", ")} reuse the same photograph (${src})`);
    }
  }
  return gaps;
}