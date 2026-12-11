/**
 * Photo film for Acton Survey overview (8 beats) and twist (2 beats).
 */

import { ACTON_FILM_ASSETS } from "../../data/actonFilm";

function Shot({ href, x, y, width, height }: { href: string; x: number; y: number; width: number; height: number }) {
  return <image href={href} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />;
}

export function ActonBeat({ index }: { index: number }) {
  switch (index) {
    case 1:
      return <JeffSpreadsheet />;
    case 2:
      return <RosterScroll />;
    case 3:
      return <MascotMission />;
    case 4:
      return <CampusSizes />;
    case 5:
      return <ClockRunway />;
    case 6:
      return <SimpleFairPad />;
    case 7:
      return <JeffWaiting />;
    default:
      return <StudioRing />;
  }
}

export function ActonTwistBeat({ index }: { index: number }) {
  return index === 1 ? <AppendixRange /> : <TwentyMinuteCalls />;
}

function StudioRing() {
  const asset = ACTON_FILM_ASSETS.austin;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="160" fill="#0f172a" opacity="0.82" />
      <text x="48" y="64" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Xander Morgan · studio clean-up · 4:47
      </text>
      <text x="48" y="104" fill="#fdba74" fontSize="17" fontFamily="sans-serif" fontWeight="700">
        Jeff is on the line before hello
      </text>
      <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function JeffSpreadsheet() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <rect width="960" height="540" fill="#1e1b4b" />
      <g className="film-pulse">
        <rect x="280" y="120" width="400" height="300" rx="12" fill="#0f172a" stroke="#6366f1" strokeWidth="3" />
        <rect x="300" y="160" width="360" height="220" rx="6" fill="#111827" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={310} y={170 + i * 36} width={320 - i * 20} height={10} rx={3} fill="#334155" />
        ))}
      </g>
      <text x="48" y="72" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        &ldquo;Got the spreadsheet in front of you, son?&rdquo;
      </text>
      <text x="48" y="480" fill="#c7d2fe" fontSize="15" fontFamily="sans-serif">
        Jeff · Texas drawl · the mascot survey
      </text>
    </svg>
  );
}

function RosterScroll() {
  const asset = ACTON_FILM_ASSETS.houston;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      <rect y="0" width="960" height="180" fill="#0f172a" opacity="0.85" />
      <rect y="360" width="960" height="180" fill="#0f172a" opacity="0.9" />
      <text x="48" y="64" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        ID numbers · campus names · ages four to eighteen
      </text>
      <text x="48" y="400" fill="#e2e8f0" fontSize="17" fontFamily="sans-serif">
        1,420 learners across fifty campuses on the roster
      </text>
      <text x="48" y="512" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function MascotMission() {
  const asset = ACTON_FILM_ASSETS.dc;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="200" fill="#0f172a" opacity="0.88" />
      <text x="48" y="56" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        A real mascot · chosen by real data
      </text>
      <text x="48" y="96" fill="#fdba74" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        Laura and Jeff step back — Xander builds the survey
      </text>
      <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function CampusSizes() {
  const asset = ACTON_FILM_ASSETS.grandRapids;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      <rect y="300" width="960" height="240" fill="#0f172a" opacity="0.9" />
      <text x="48" y="348" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Campus after campus — some huge, some a dozen learners
      </text>
      <text x="48" y="388" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Every site expects Jeff&apos;s call · stratified vs simple matters
      </text>
      <text x="48" y="512" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function ClockRunway() {
  const asset = ACTON_FILM_ASSETS.wichita;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      <rect width="960" height="150" fill="#0f172a" opacity="0.85" />
      <text x="48" y="64" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        Three-month runway · every last call has to fit
      </text>
      <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function SimpleFairPad() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <rect width="960" height="540" fill="#134e4a" />
      <g className="film-pulse">
        <rect x="120" y="100" width="320" height="360" rx="8" fill="#fef9c3" transform="rotate(-4 280 280)" />
        <rect x="520" y="100" width="320" height="360" rx="8" fill="#dbeafe" transform="rotate(4 680 280)" />
      </g>
      <text x="200" y="280" fill="#854d0e" fontSize="32" fontFamily="sans-serif" fontWeight="800">
        Simple
      </text>
      <text x="580" y="280" fill="#1e3a8a" fontSize="32" fontFamily="sans-serif" fontWeight="800">
        Fair
      </text>
      <rect y="420" width="960" height="120" fill="#0f172a" opacity="0.92" />
      <text x="48" y="468" fill="#f8fafc" fontSize="20" fontFamily="sans-serif" fontWeight="700">
        Legal pad beside the laptop — neither column circled yet
      </text>
    </svg>
  );
}

function JeffWaiting() {
  const asset = ACTON_FILM_ASSETS.irving;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      <rect width="960" height="160" fill="#0f172a" opacity="0.88" />
      <text x="48" y="72" fill="#f8fafc" fontSize="28" fontFamily="sans-serif" fontWeight="800">
        &ldquo;Well? Which way you calling this?&rdquo;
      </text>
      <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function TwentyMinuteCalls() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <rect width="960" height="540" fill="#312e81" />
      <circle cx="320" cy="260" r="100" fill="#fff" />
      <text x="268" y="272" fill="#1e1b4b" fontSize="36" fontFamily="sans-serif" fontWeight="800">
        20m
      </text>
      <text x="480" y="120" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        Coordination calls at the top of the range
      </text>
      <text x="480" y="220" fill="#fde68a" fontSize="18" fontFamily="sans-serif" fontWeight="700">
        60 seconds to recompute total hours
      </text>
      <text x="480" y="280" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Does the comparison flip — or hold?
      </text>
    </svg>
  );
}

function AppendixRange() {
  const asset = ACTON_FILM_ASSETS.guatemala;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="200" fill="#0f172a" opacity="0.9" />
      <text x="48" y="56" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Appendix A: 15–20 minutes per coordination call
      </text>
      <text x="48" y="96" fill="#c7d2fe" fontSize="16" fontFamily="sans-serif">
        MA1 moves from fifteen to twenty — still inside the stated range
      </text>
      <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}