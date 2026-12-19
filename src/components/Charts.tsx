import type { ReactNode } from "react";
import { CaseTerms } from "./TermText";
import styles from "./Charts.module.css";

export type BarItem = { label: string; value: number; display?: string };

type LineProps = {
  labels: string[];
  series: { name: string; color: string; values: number[] }[];
  xLabel: string;
  yLabel: string;
  note: ReactNode;
};

export function LineChart({ labels, series, xLabel, yLabel, note }: LineProps) {
  const w = 640;
  const h = 320;
  const left = 58;
  const right = 16;
  const top = 16;
  const bottom = 48;
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const yMax = niceMax(max);
  const innerW = w - left - right;
  const innerH = h - top - bottom;
  const xAt = (i: number) =>
    labels.length === 1 ? left + innerW / 2 : left + (i / (labels.length - 1)) * innerW;
  const yAt = (v: number) => top + innerH - (v / yMax) * innerH;
  const ticks = [0, yMax / 2, yMax];

  return (
    <figure className={styles.figure}>
      <svg viewBox={`0 0 ${w} ${h}`} className={styles.svg} role="img" aria-label={typeof note === "string" ? note : "Chart"}>
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={left}
              x2={w - right}
              y1={yAt(t)}
              y2={yAt(t)}
              stroke="#e6e8f0"
            />
            <text x={left - 8} y={yAt(t) + 4} textAnchor="end" className={styles.tick}>
              {formatTick(t)}
            </text>
          </g>
        ))}
        <line x1={left} y1={top} x2={left} y2={top + innerH} stroke="#5b6472" />
        <line
          x1={left}
          y1={top + innerH}
          x2={w - right}
          y2={top + innerH}
          stroke="#5b6472"
        />
        {series.map((s) => {
          const pts = s.values.map((v, i) => `${xAt(i)},${yAt(v)}`).join(" ");
          return (
            <g key={s.name}>
              <polyline points={pts} fill="none" stroke={s.color} strokeWidth="2.5" />
              {s.values.map((v, i) => (
                <circle key={labels[i]} cx={xAt(i)} cy={yAt(v)} r="4.5" fill={s.color} />
              ))}
            </g>
          );
        })}
        {labels.map((label, i) => (
          <text key={label} x={xAt(i)} y={h - 22} textAnchor="middle" className={styles.tick}>
            {label}
          </text>
        ))}
        <text x={16} y={top + innerH / 2} className={styles.axis} transform={`rotate(-90 16 ${top + innerH / 2})`}>
          {yLabel}
        </text>
        <text x={left + innerW / 2} y={h - 4} textAnchor="middle" className={styles.axis}>
          {xLabel}
        </text>
      </svg>
      <figcaption className={styles.legend}>
        {series.map((s) => (
          <span key={s.name}>
            <i style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </figcaption>
      <figcaption className={styles.note}>{note}</figcaption>
    </figure>
  );
}

type BarProps = {
  items: BarItem[];
  yLabel: string;
  note: ReactNode;
  color?: string;
};

export function BarChart({ items, yLabel, note, color = "#4338ca" }: BarProps) {
  const w = 640;
  const h = 300;
  const left = 52;
  const right = 16;
  const top = 28;
  const bottom = 64;
  const max = Math.max(1, ...items.map((i) => i.value));
  const yMax = niceMax(max);
  const innerW = w - left - right;
  const innerH = h - top - bottom;
  const gap = 16;
  const barW = Math.min(72, (innerW - gap * items.length) / items.length);
  const yAt = (v: number) => top + innerH - (v / yMax) * innerH;

  return (
    <figure className={styles.figure}>
      <svg viewBox={`0 0 ${w} ${h}`} className={styles.svg} role="img" aria-label={typeof note === "string" ? note : "Chart"}>
        <line x1={left} y1={top} x2={left} y2={top + innerH} stroke="#5b6472" />
        <line x1={left} y1={top + innerH} x2={w - right} y2={top + innerH} stroke="#5b6472" />
        {items.map((item, i) => {
          const x = left + gap + i * ((innerW - gap) / items.length);
          const y = yAt(item.value);
          const bh = top + innerH - y;
          return (
            <g key={item.label}>
              <rect x={x} y={y} width={barW} height={Math.max(bh, 0)} rx="6" fill={color} />
              <text x={x + barW / 2} y={y - 8} textAnchor="middle" className={styles.tick}>
                {item.display ?? formatTick(item.value)}
              </text>
              <text
                x={x + barW / 2}
                y={top + innerH + 18}
                textAnchor="middle"
                className={styles.tick}
              >
                {wrapLabel(item.label)[0]}
              </text>
              {wrapLabel(item.label)[1] && (
                <text
                  x={x + barW / 2}
                  y={top + innerH + 32}
                  textAnchor="middle"
                  className={styles.tick}
                >
                  {wrapLabel(item.label)[1]}
                </text>
              )}
            </g>
          );
        })}
        <text x={14} y={top + 12} className={styles.axis}>
          {yLabel}
        </text>
      </svg>
      <figcaption className={styles.note}>{note}</figcaption>
    </figure>
  );
}

export function UnitCard({
  kicker,
  value,
  unit,
  detail,
}: {
  kicker: string;
  value: string;
  unit: ReactNode;
  detail: ReactNode;
}) {
  return (
    <div className={styles.unit}>
      <p className={styles.kicker}>{kicker}</p>
      <p className={styles.value}>{value}</p>
      <p className={styles.unitLabel}>{unit}</p>
      <p className={styles.detail}>{detail}</p>
    </div>
  );
}

export function StudentBars({ a, b }: { a: string; b: string }) {
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isFinite(na) || !Number.isFinite(nb)) return null;
  return (
    <BarChart
      items={[
        { label: "Your Option A", value: na, display: money(na) },
        { label: "Your Option B", value: nb, display: money(nb) },
      ]}
      yLabel="Dollars you entered"
      note={<CaseTerms caseId="driving-age" text="These bars are the two totals you typed. They are not a verdict, and they are not checked until you press Check." />}
      color="#6d28d9"
    />
  );
}

export type ScatterPoint = { x: number; y: number };

const D1_AGES = [14, 15, 16, 17, 18, 19] as const;

/** Ages with a finite typed rate. Blank and non-numeric boxes are omitted. */
export function pointsFromAgeRates(
  rates: Record<number, string>,
  ages: readonly number[] = D1_AGES,
): ScatterPoint[] {
  const points: ScatterPoint[] = [];
  for (const age of ages) {
    const raw = rates[age];
    if (typeof raw !== "string" || raw.trim() === "") continue;
    const y = Number(raw);
    if (Number.isFinite(y)) points.push({ x: age, y });
  }
  return points;
}

export function scatterYDomain(values: number[]): { yMin: number; yMax: number } {
  if (values.length === 0) return { yMin: 0, yMax: 10 };
  const rawMax = Math.max(...values);
  const rawMin = Math.min(...values);
  const yMax = niceMax(Math.max(rawMax, 1));
  const yMin = rawMin < 0 ? -niceMax(Math.abs(rawMin)) : 0;
  return { yMin, yMax };
}

const SCATTER_W = 640;
const SCATTER_H = 320;
const SCATTER_LEFT = 78;
const SCATTER_RIGHT = 16;
const SCATTER_TOP = 16;
const SCATTER_BOTTOM = 48;

/** Pixel positions for the scatter dots. Dots only — no segments between points. */
export function scatterLayout(points: ScatterPoint[], xMin: number, xMax: number) {
  const { yMin, yMax } = scatterYDomain(points.map((p) => p.y));
  const innerW = SCATTER_W - SCATTER_LEFT - SCATTER_RIGHT;
  const innerH = SCATTER_H - SCATTER_TOP - SCATTER_BOTTOM;
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;
  const xAt = (x: number) => SCATTER_LEFT + ((x - xMin) / xSpan) * innerW;
  const yAt = (v: number) => SCATTER_TOP + innerH - ((v - yMin) / ySpan) * innerH;
  return {
    yMin,
    yMax,
    xAt,
    yAt,
    dots: points.map((p) => ({ x: p.x, y: p.y, cx: xAt(p.x), cy: yAt(p.y) })),
  };
}

type ScatterProps = {
  points: ScatterPoint[];
  xMin: number;
  xMax: number;
  xTicks: number[];
  xLabel: string;
  yLabel: string;
  note: ReactNode;
  color?: string;
};

export function ScatterChart({
  points,
  xMin,
  xMax,
  xTicks,
  xLabel,
  yLabel,
  note,
  color = "#4338ca",
}: ScatterProps) {
  const layout = scatterLayout(points, xMin, xMax);
  const yTicks = [
    ...new Set(
      layout.yMin < 0 ? [layout.yMin, 0, layout.yMax / 2, layout.yMax] : [0, layout.yMax / 2, layout.yMax],
    ),
  ];
  const noteLabel = typeof note === "string" ? note : "Scatter plot";
  const summary =
    points.length === 0
      ? `${noteLabel} Horizontal axis ${xLabel}, ${xMin} through ${xMax}. Vertical axis ${yLabel}.`
      : `${noteLabel} ${points.map((p) => `age ${p.x}: ${p.y}`).join(", ")}.`;

  return (
    <figure className={styles.figure}>
      <svg viewBox={`0 0 ${SCATTER_W} ${SCATTER_H}`} className={styles.svg} role="img" aria-label={summary}>
        {yTicks.map((t) => (
          <g key={t}>
            <line
              x1={SCATTER_LEFT}
              x2={SCATTER_W - SCATTER_RIGHT}
              y1={layout.yAt(t)}
              y2={layout.yAt(t)}
              stroke="#e6e8f0"
            />
            <text x={SCATTER_LEFT - 8} y={layout.yAt(t) + 4} textAnchor="end" className={styles.tick}>
              {formatTick(t)}
            </text>
          </g>
        ))}
        <line
          x1={SCATTER_LEFT}
          y1={SCATTER_TOP}
          x2={SCATTER_LEFT}
          y2={SCATTER_TOP + (SCATTER_H - SCATTER_TOP - SCATTER_BOTTOM)}
          stroke="#5b6472"
        />
        <line
          x1={SCATTER_LEFT}
          y1={layout.yAt(0)}
          x2={SCATTER_W - SCATTER_RIGHT}
          y2={layout.yAt(0)}
          stroke="#5b6472"
        />
        {layout.dots.map((d) => (
          <circle key={d.x} cx={d.cx} cy={d.cy} r="5" fill={color} data-age={d.x} data-rate={d.y}>
            <title>{`Age ${d.x}: ${d.y} deaths per 100,000 people`}</title>
          </circle>
        ))}
        {xTicks.map((tick) => (
          <text key={tick} x={layout.xAt(tick)} y={SCATTER_H - 22} textAnchor="middle" className={styles.tick}>
            {tick}
          </text>
        ))}
        <text
          x={22}
          y={SCATTER_TOP + (SCATTER_H - SCATTER_TOP - SCATTER_BOTTOM) / 2}
          textAnchor="middle"
          className={styles.axis}
          transform={`rotate(-90 22 ${SCATTER_TOP + (SCATTER_H - SCATTER_TOP - SCATTER_BOTTOM) / 2})`}
        >
          {yLabel}
        </text>
        <text
          x={SCATTER_LEFT + (SCATTER_W - SCATTER_LEFT - SCATTER_RIGHT) / 2}
          y={SCATTER_H - 4}
          textAnchor="middle"
          className={styles.axis}
        >
          {xLabel}
        </text>
      </svg>
      <figcaption className={styles.legend}>
        <span>
          <i className={styles.dot} style={{ background: color }} />
          Points you entered
        </span>
      </figcaption>
      <figcaption className={styles.note}>{note}</figcaption>
    </figure>
  );
}

export function StudentScatter({ rates }: { rates: Record<number, string> }) {
  const points = pointsFromAgeRates(rates);
  const note =
    points.length === 0
      ? "No points yet. Each age with a number you type becomes one dot. Empty boxes stay off the plot. This is not a fitted line."
      : "These dots are the points you entered. They are not connected, and this is not a line of best fit.";
  return (
    <ScatterChart
      points={points}
      xMin={14}
      xMax={19}
      xTicks={[14, 15, 16, 17, 18, 19]}
      xLabel="Age (years)"
      yLabel="Deaths per 100,000 people"
      note={<CaseTerms caseId="driving-age" text={note} />}
    />
  );
}

function niceMax(n: number) {
  if (n <= 10) return Math.ceil(n);
  if (n <= 100) return Math.ceil(n / 10) * 10;
  if (n <= 1000) return Math.ceil(n / 100) * 100;
  return Math.ceil(n / 1000) * 1000;
}

function formatTick(n: number) {
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(1);
}

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function wrapLabel(label: string): [string, string?] {
  const parts = label.split(" ");
  if (parts.length < 3) return [label];
  const mid = Math.ceil(parts.length / 2);
  return [parts.slice(0, mid).join(" "), parts.slice(mid).join(" ")];
}
