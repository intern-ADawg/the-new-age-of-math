/**
 * Photo film for Cold Chain overview (6 beats) and twist (3 beats).
 * One Wikimedia still per beat (D-055).
 */

import { COLD_CHAIN_FILM_ASSETS, COLD_CHAIN_OVERVIEW_BEAT_PHOTOS, COLD_CHAIN_TWIST_BEAT_PHOTOS } from "../../data/coldChainFilm";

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

export function ColdChainBeat({ index }: { index: number }) {
  switch (index) {
    case 1:
      return <VaccineQuiet />;
    case 2:
      return <DriversSoon />;
    case 3:
      return <TwoOrders />;
    case 4:
      return <TruckLimit />;
    case 5:
      return <YardEngines />;
    default:
      return <GeneratorRain />;
  }
}

export function ColdChainTwistBeat({ index }: { index: number }) {
  if (index === 1) return <ThirtyOneCases />;
  if (index === 2) return <SixtySecondsCold />;
  return <BridgeDetour />;
}

function GeneratorRain() {
  const asset = COLD_CHAIN_OVERVIEW_BEAT_PHOTOS[0];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="168" fill="#0f172a" opacity="0.86" />
      <text x="48" y="56" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Adaeze · 4:40 · generator · rain
      </text>
      <text x="48" y="96" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Tin roof — sudden quiet when the backup dies.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function VaccineQuiet() {
  const asset = COLD_CHAIN_OVERVIEW_BEAT_PHOTOS[1];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={-20} y={-10} width={1000} height={560} />
      </g>
      <rect y="360" width="960" height="180" fill="#0f172a" opacity="0.88" />
      <text x="48" y="404" fill="#fef3c7" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        walk-in refrigerator · measles vaccine
      </text>
      <text x="48" y="440" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Quarter doses late — mothers already walking from six villages.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function DriversSoon() {
  const asset = COLD_CHAIN_OVERVIEW_BEAT_PHOTOS[2];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <text x="48" y="72" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        twenty-two minutes
      </text>
      <text x="48" y="108" fill="#cbd5e1" fontSize="17" fontFamily="sans-serif">
        Drivers arrive — bad road turns to soup in rain like this.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function TwoOrders() {
  const asset = COLD_CHAIN_OVERVIEW_BEAT_PHOTOS[3];
  const moto = COLD_CHAIN_FILM_ASSETS.bodaBodaMove;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="200" fill="#0f172a" opacity="0.85" />
      <text x="48" y="56" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        purchase order · four small cold boxes
      </text>
      <text x="48" y="92" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        motorcycle · footpaths · Bulera · Nyamirama — or truck boxes too heavy to strap.
      </text>
      <g className="film-knock">
        <image href={moto.src} x="640" y="280" width="260" height="200" preserveAspectRatio="xMidYMid slice" opacity={0.92} />
        <rect x="720" y="360" width="180" height="100" rx="8" fill="#334155" opacity="0.9" />
        <text x="740" y="408" fill="#f8fafc" fontSize="14" fontFamily="sans-serif">
          Exactly one stamped PO
        </text>
      </g>
      <Credit text={asset.credit} />
    </svg>
  );
}

function TruckLimit() {
  const asset = COLD_CHAIN_OVERVIEW_BEAT_PHOTOS[4];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <text x="48" y="80" fill="#fef3c7" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        truck · Bulera · Nyamirama
      </text>
      <text x="48" y="118" fill="#e2e8f0" fontSize="17" fontFamily="sans-serif">
        The truck cannot reach Bulera — never reached Nyamirama.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function YardEngines() {
  const asset = COLD_CHAIN_OVERVIEW_BEAT_PHOTOS[5];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect y="320" width="960" height="220" fill="#0f172a" opacity="0.88" />
      <text x="48" y="360" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Adaeze · both forms · yard
      </text>
      <text x="48" y="396" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        First engine turns over — decision before drivers load.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function BridgeDetour() {
  const asset = COLD_CHAIN_TWIST_BEAT_PHOTOS[0];
  const moto = COLD_CHAIN_FILM_ASSETS.bodaBodaMove;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="190" fill="#0f172a" opacity="0.86" />
      <text x="48" y="56" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        hour 96 · bridge · nine hours detour
      </text>
      <text x="48" y="92" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Motorcycle still gets through — not by the direct route.
      </text>
      <image href={moto.src} x="760" y="220" width="160" height="120" preserveAspectRatio="xMidYMid slice" opacity={0.85} />
      <Credit text={asset.credit} />
    </svg>
  );
}

function ThirtyOneCases() {
  const asset = COLD_CHAIN_TWIST_BEAT_PHOTOS[1];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={-30} y={0} width={1020} height={540} />
      </g>
      <text x="48" y="72" fill="#fef3c7" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        thirty-one · excursions
      </text>
      <text x="48" y="108" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Nyamirama calls in — motorcycle stops are excursions; doses slip out of spec.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function SixtySecondsCold() {
  const asset = COLD_CHAIN_TWIST_BEAT_PHOTOS[2];
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-knock">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
        <circle cx="780" cy="160" r="70" fill="#1e293b" opacity="0.9" />
        <text x="748" y="172" fill="#f8fafc" fontSize="28" fontFamily="sans-serif" fontWeight="800">
          60s
        </text>
      </g>
      <rect y="360" width="960" height="180" fill="#0f172a" opacity="0.88" />
      <text x="48" y="404" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        sixty seconds · detour
      </text>
      <text x="48" y="440" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Are you changing your plan — or not? Frame does not pick Order A or B.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}