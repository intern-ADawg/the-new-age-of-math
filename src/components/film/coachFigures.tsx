/**
 * Photo film for A Coach's Dilemma overview and twist.
 * Mix of credited photographs, generated stills, and SVG overlays.
 */

import { COACH_FILM_ASSETS } from "../../data/coachFilm";

function Shot({ href, x, y, width, height }: { href: string; x: number; y: number; width: number; height: number }) {
  return <image href={href} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />;
}

export function CoachBeat({ index }: { index: number }) {
  if (index === 1) return <HackStakes />;
  if (index === 2) return <TwoMemos />;
  if (index === 3) return <WaitingKnock />;
  return <LockerCopier />;
}

export function CoachTwistBeat({ index }: { index: number }) {
  if (index === 1) return <OneNightSample />;
  if (index === 2) return <ProcessOutcome />;
  return <GameFourNight />;
}

function LockerCopier() {
  const asset = COACH_FILM_ASSETS.lockerRoom;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className="film-drift">
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect width="960" height="200" fill="#0f172a" opacity="0.78" />
      <rect y="340" width="960" height="200" fill="#0f172a" opacity="0.85" />
      <text x="56" y="72" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Priya Shah · analytics coordinator
      </text>
      <text x="56" y="108" fill="#fdba74" fontSize="17" fontFamily="sans-serif" fontWeight="700">
        Two hours before tip-off · visiting locker room
      </text>
      <text x="56" y="144" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        The printout has been through the copier twice. The numbers have not changed.
      </text>
      <text x="56" y="400" fill="#f8fafc" fontSize="20" fontFamily="sans-serif" fontWeight="700">
        Down the hall, Kevin McHale is on the whiteboard.
      </text>
      <text x="56" y="434" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Her math has to survive being asked about — not being liked.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        {asset.credit}
      </text>
    </svg>
  );
}

function HackStakes() {
  const coach = COACH_FILM_ASSETS.mchale;
  const jordan = COACH_FILM_ASSETS.jordanFt;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={coach.src} x={0} y={0} width={480} height={300} />
      <Shot href={jordan.src} x={480} y={0} width={480} height={300} />
      <rect y="278" width="960" height="44" fill="#0f172a" opacity="0.75" />
      <rect y="322" width="960" height="218" fill="#0f172a" />
      <text x="56" y="358" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        Down two games to one · second round
      </text>
      <text x="56" y="396" fill="#fdba74" fontSize="17" fontFamily="sans-serif" fontWeight="700">
        Hack-a-Jordan or play him straight
      </text>
      <text x="56" y="428" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        The number on the line is a free-throw percentage — not on the whiteboard.
      </text>
      <text x="56" y="472" fill="#cbd5e1" fontSize="15" fontFamily="sans-serif">
        Rim protection versus two foul shots you think you can live with.
      </text>
      <text x="16" y="298" fill="#f8fafc" fontSize="11" fontFamily="sans-serif">
        {coach.credit}
      </text>
      <text x="496" y="298" fill="#f8fafc" fontSize="11" fontFamily="sans-serif">
        {jordan.credit}
      </text>
    </svg>
  );
}

function TwoMemos() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <rect width="960" height="540" fill="#1e1b4b" />
      <g className="film-pulse">
        <rect x="150" y="100" width="260" height="340" rx="8" fill="#fef3c7" transform="rotate(-7 280 270)" />
        <rect x="550" y="100" width="260" height="340" rx="8" fill="#e0f2fe" transform="rotate(7 680 270)" />
      </g>
      <text x="200" y="280" fill="#92400e" fontSize="28" fontFamily="sans-serif" fontWeight="800">
        Hack him
      </text>
      <text x="600" y="280" fill="#1e3a8a" fontSize="28" fontFamily="sans-serif" fontWeight="800">
        Don&apos;t
      </text>
      <rect y="400" width="960" height="140" fill="#0f172a" opacity="0.9" />
      <text x="56" y="448" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Both memos already written
      </text>
      <text x="56" y="484" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        She built the case for each answer before she trusted herself to pick one.
      </text>
      <text x="56" y="518" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        SVG illustration · four minutes until someone asks which folder
      </text>
    </svg>
  );
}

function WaitingKnock() {
  const door = COACH_FILM_ASSETS.arenaDoor;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={door.src} x={0} y={0} width={960} height={540} />
      <rect width="960" height="180" fill="#0f172a" opacity="0.55" />
      <rect y="360" width="960" height="180" fill="#0f172a" opacity="0.88" />
      <g className="film-knock">
        <circle cx="700" cy="270" r="14" fill="#fbbf24" stroke="#fff" strokeWidth="3" />
      </g>
      <text x="56" y="72" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Which folder does she hand over?
      </text>
      <text x="56" y="400" fill="#f8fafc" fontSize="20" fontFamily="sans-serif" fontWeight="700">
        Two folders squared on the table. She waits for the knock.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        {door.credit}
      </text>
    </svg>
  );
}

function GameFourNight() {
  const arena = COACH_FILM_ASSETS.staplesPlayoffs;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={arena.src} x={0} y={0} width={960} height={400} />
      <rect y="360" width="960" height="180" fill="#0f172a" />
      <text x="56" y="404" fill="#f8fafc" fontSize="24" fontFamily="sans-serif" fontWeight="800">
        Game 4 · May 10, 2015
      </text>
      <text x="56" y="442" fill="#fdba74" fontSize="17" fontFamily="sans-serif" fontWeight="700">
        Houston ran Hack-a-Jordan hard that night
      </text>
      <text x="56" y="478" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        This case is still the planning scene before tip-off.
      </text>
      <text x="56" y="518" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        {arena.credit}
      </text>
    </svg>
  );
}

function OneNightSample() {
  const jordan = COACH_FILM_ASSETS.jordanFt;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={jordan.src} x={0} y={0} width={960} height={320} />
      <rect y="300" width="960" height="240" fill="#0f172a" />
      <g className="film-pulse">
        <text x="56" y="352" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
          34 times at the line · fouled out in 18:22
        </text>
      </g>
      <text x="56" y="392" fill="#fecaca" fontSize="18" fontFamily="sans-serif" fontWeight="700">
        Clippers 128 · Rockets 95 · lost by 33
      </text>
      <text x="56" y="428" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        One game is a small sample. An edge is not a guarantee.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        {jordan.credit}
      </text>
    </svg>
  );
}

function ProcessOutcome() {
  const houston = COACH_FILM_ASSETS.toyotaCenter;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={houston.src} x={0} y={0} width={480} height={300} />
      <rect x="480" y={0} width={480} height={300} fill="#312e81" />
      <text x="520" y="120" fill="#fde68a" fontSize="20" fontFamily="sans-serif" fontWeight="800">
        Outcome
      </text>
      <text x="520" y="168" fill="#fff" fontSize="32" fontFamily="sans-serif" fontWeight="800">
        lost by 33
      </text>
      <text x="520" y="210" fill="#c7d2fe" fontSize="15" fontFamily="sans-serif">
        one night in Los Angeles
      </text>
      <rect x="520" y="228" width="400" height="4" fill="#64748b" />
      <text x="520" y="264" fill="#86efac" fontSize="20" fontFamily="sans-serif" fontWeight="800">
        process
      </text>
      <text x="520" y="300" fill="#fff" fontSize="28" fontFamily="sans-serif" fontWeight="800">
        series 4-3
      </text>
      <text x="520" y="336" fill="#bbf7d0" fontSize="15" fontFamily="sans-serif">
        Games 5, 6, and 7 to Houston
      </text>
      <rect y="320" width="960" height="220" fill="#0f172a" />
      <text x="56" y="368" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Separate what you could know before Game 4 from how one night landed
      </text>
      <text x="56" y="408" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Not needed for the arithmetic in your notebook.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        {houston.credit}
      </text>
    </svg>
  );
}