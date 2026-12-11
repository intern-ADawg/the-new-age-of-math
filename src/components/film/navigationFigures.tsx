/**
 * Photo film for Navigation overview (6 beats) and twist (2 beats).
 * One distinct still per beat (D-055).
 */

import {
  NAVIGATION_FILM_ASSETS,
  NAVIGATION_OVERVIEW_BEAT_PHOTOS,
  NAVIGATION_TWIST_BEAT_PHOTOS,
} from "../../data/navigationFilm";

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

export function NavigationBeat({ index }: { index: number }) {
  const asset = NAVIGATION_OVERVIEW_BEAT_PHOTOS[index] ?? NAVIGATION_OVERVIEW_BEAT_PHOTOS[0];
  switch (index) {
    case 1:
      return <HospitalLabor asset={asset} />;
    case 2:
      return <TwentyYears asset={asset} />;
    case 3:
      return <BackSeat asset={asset} />;
    case 4:
      return <SundayMirrors asset={asset} />;
    case 5:
      return <SpeedLimit asset={asset} />;
    default:
      return <CurbsideStop asset={asset} />;
  }
}

export function NavigationTwistBeat({ index }: { index: number }) {
  const asset = NAVIGATION_TWIST_BEAT_PHOTOS[index] ?? NAVIGATION_TWIST_BEAT_PHOTOS[0];
  return index === 1 ? <TwistSixtyNav asset={asset} /> : <RouteNineClosed asset={asset} />;
}

function CurbsideStop({ asset }: { asset: (typeof NAVIGATION_OVERVIEW_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="150" fill="#0f172a" opacity="0.84" />
      <text x="48" y="64" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        Filberto · taxi · hospital
      </text>
      <text x="48" y="100" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Three blocks from home — pull to the curb anyway.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function HospitalLabor({ asset }: { asset: (typeof NAVIGATION_OVERVIEW_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={-20} y={0} width={1000} height={540} />
      </g>
      <rect y="350" width="960" height="190" fill="#0f172a" opacity="0.88" />
      <text x="48" y="394" fill="#fef3c7" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Rachel · Thomas · labor
      </text>
      <text x="48" y="430" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Baby could come any minute — counted breaths under the awning.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function TwentyYears({ asset }: { asset: (typeof NAVIGATION_OVERVIEW_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <text x="48" y="72" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        twenty years · taxi
      </text>
      <text x="48" y="108" fill="#cbd5e1" fontSize="17" fontFamily="sans-serif">
        Never once said no to a hospital run — door pops open.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function BackSeat({ asset }: { asset: (typeof NAVIGATION_OVERVIEW_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="140" fill="#0f172a" opacity="0.82" />
      <text x="48" y="64" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Thomas · Rachel · back seat
      </text>
      <text x="48" y="100" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Hands locked — it is going to be okay, honey.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function SundayMirrors({ asset }: { asset: (typeof NAVIGATION_OVERVIEW_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <text x="48" y="72" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        mirrors · Sunday · empty street
      </text>
      <text x="48" y="108" fill="#cbd5e1" fontSize="17" fontFamily="sans-serif">
        Foot hovers — already doing the speed limit.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function SpeedLimit({ asset }: { asset: (typeof NAVIGATION_OVERVIEW_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-knock">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
        <rect x="680" y="120" width="200" height="200" rx="100" fill="#dc2626" opacity="0.92" />
        <text x="728" y="228" fill="#fff" fontSize="42" fontFamily="sans-serif" fontWeight="800">
          25
        </text>
      </g>
      <text x="48" y="480" fill="#f8fafc" fontSize="20" fontFamily="sans-serif" fontWeight="700">
        speed limit · Clean Run baseline
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function RouteNineClosed({ asset }: { asset: (typeof NAVIGATION_TWIST_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="200" fill="#0f172a" opacity="0.88" />
      <text x="48" y="56" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Route 9 · closed · Fifth · Ridge
      </text>
      <text x="48" y="92" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Detour replaces the highway — both runs slow down; frame shows detour only.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}

function TwistSixtyNav({ asset }: { asset: (typeof NAVIGATION_TWIST_BEAT_PHOTOS)[number] }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-pulse">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect y="340" width="960" height="200" fill="#0f172a" opacity="0.9" />
      <text x="48" y="384" fill="#fef3c7" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        sixty seconds · balance cap
      </text>
      <text x="48" y="420" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Recompute with closure — changing your run or not? No Hot/Clean winner printed.
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}