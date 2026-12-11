/**
 * Photo film for Codebreaker overview (6 beats) and twist (2 beats).
 */

import { CODEBREAKER_FILM_ASSETS } from "../../data/codebreakerFilm";

function Shot({ href, x, y, width, height }: { href: string; x: number; y: number; width: number; height: number }) {
  return <image href={href} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />;
}

function Credit({ text }: { text: string }) {
  return (
    <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
      {text}
    </text>
  );
}

export function CodebreakerBeat({ index }: { index: number }) {
  switch (index) {
    case 1:
      return <HandwrittenDrop />;
    case 2:
      return <KlausRisk />;
    case 3:
      return <TwoCiphers />;
    case 4:
      return <LondonCable />;
    case 5:
      return <CipherFork />;
    default:
      return <RieterparkMeet />;
  }
}

export function CodebreakerTwistBeat({ index }: { index: number }) {
  return index === 1 ? <TwistSixtySeconds /> : <FrequencyPile />;
}

function RieterparkMeet() {
  const asset = CODEBREAKER_FILM_ASSETS.parkBench;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="168" fill="#0f172a" opacity="0.84" />
      <text x="48" y="56" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Rieterpark · Klaus Muller · dead drops
      </text>
      <text x="48" y="96" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Hat and book on the bench — the two signals, both correct.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function HandwrittenDrop() {
  const asset = CODEBREAKER_FILM_ASSETS.zurichLake;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect y="360" width="960" height="180" fill="#0f172a" opacity="0.86" />
      <text x="48" y="404" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        handwritten · Bahnhofstrasse
      </text>
      <text x="48" y="440" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Photographs in the coat. Next traffic goes in a coffee cup by the tram stop.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function KlausRisk() {
  const asset = CODEBREAKER_FILM_ASSETS.parkBench;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={-40} y={-20} width={1040} height={580} />
      </g>
      <rect width="960" height="140" fill="#0f172a" opacity="0.82" />
      <text x="48" y="64" fill="#fef3c7" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Klaus is not a trained cryptographer
      </text>
      <text x="48" y="100" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Six months on the dark web — every ciphertext is another bet on privacy.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function TwoCiphers() {
  const asset = CODEBREAKER_FILM_ASSETS.zurichLake;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <text x="48" y="72" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        What code?
      </text>
      <text x="48" y="108" fill="#cbd5e1" fontSize="17" fontFamily="sans-serif">
        Two ciphers wait — London's metric is still ahead in the notebook.
      </text>
      <g className="film-knock">
        <rect x="720" y="380" width="180" height="100" rx="8" fill="#334155" opacity="0.85" />
        <text x="740" y="432" fill="#f8fafc" fontSize="14" fontFamily="sans-serif">
          Alphanumeric · Circle Shift
        </text>
      </g>
      <Credit text={asset.credit} />
    </svg>
  );
}

function LondonCable() {
  const asset = CODEBREAKER_FILM_ASSETS.berlin;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="190" fill="#0f172a" opacity="0.85" />
      <text x="48" y="56" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        Agent 008 · Berlin · London
      </text>
      <text x="48" y="92" fill="#fde68a" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        zero errors
      </text>
      <text x="48" y="124" fill="#e2e8f0" fontSize="15" fontFamily="sans-serif">
        Wrong message ends the operation — not a message eventually guessed.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function CipherFork() {
  const asset = CODEBREAKER_FILM_ASSETS.enigma;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect y="320" width="960" height="220" fill="#0f172a" opacity="0.88" />
      <text x="48" y="360" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Alphanumeric · Circle Shift · Appendix C
      </text>
      <text x="48" y="396" fill="#cbd5e1" fontSize="15" fontFamily="sans-serif">
        Same two messages, Convention 4 error rate — D7 not D3 alone governs London's question.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function FrequencyPile() {
  const asset = CODEBREAKER_FILM_ASSETS.enigma;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
        <rect x="100" y="160" width="760" height="200" rx="10" fill="#0f172a" opacity="0.55" />
        {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
          <rect key={bar} x={140 + bar * 88} y={300 - bar * 22} width="36" height={60 + bar * 22} fill="#c4a484" opacity="0.9" />
        ))}
      </g>
      <text x="48" y="64" fill="#fef3c7" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        frequency analysis · six months
      </text>
      <text x="48" y="100" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Same key, many messages — pattern before brute force.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function TwistSixtySeconds() {
  const asset = CODEBREAKER_FILM_ASSETS.berlin;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="200" fill="#0f172a" opacity="0.86" />
      <text x="48" y="56" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        monoalphabetic · sixty seconds
      </text>
      <text x="48" y="92" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Does frequency leakage change your D8 framing? The film does not pick A or B.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}