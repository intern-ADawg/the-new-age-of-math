/**
 * Labeled figures for the Air Traffic Controller story.
 * Each frame teaches the beat. None of them states the fuel remaining.
 */

const READINGS = [0.736, 0.95, 1.4, 2.61, 3.5, 3.71, 3.75, 3.73, 3.76];

export const ATC_FIGURE_LINES = [
  "ASA862",
  "one engine out",
  "twelve hundred miles northeast of OGG",
  "gal/mi",
  "plateau",
  "leak",
  "1,200 mi back to OGG",
  "1,214 mi on to SFO",
  "storm on the return",
  "clear air to SFO",
  "D1–D5 unchanged",
  "Desirae",
  "open ocean",
  "on the radio",
];

/** Real places and the published reason. A word in place of a photograph fails. */
export const ATC_PLACE_LINES = [
  "/images/air-traffic-controller/kahului-airport.jpg",
  "/images/air-traffic-controller/sea-tac-tower.jpg",
  "/images/air-traffic-controller/ogg-sea-track.png",
  "/images/air-traffic-controller/alaska-737.jpg",
  "/images/air-traffic-controller/sfo-airport.jpg",
  "/images/air-traffic-controller/pacific-typhoons.png",
  "139 passengers",
  "Kahului Airport (OGG)",
  "Seattle-Tacoma (SEA)",
  "hail at the edge of an approaching typhoon",
  "one engine erupted in flames",
  "Typhoon Ignacio is fictional and differently dated",
];

export function atcFigureText(): string {
  return [...ATC_FIGURE_LINES, ...ATC_PLACE_LINES].join("\n");
}

/** Missing a teaching line, or printing a fuel remainder, fails the figure. */
export function atcFigureGaps(picture: string): string[] {
  if (picture.includes("933.2") || picture.includes("881.4")) return ["a fuel remainder is on the frame"];
  return ATC_FIGURE_LINES.filter((line) => !picture.includes(line));
}

/** A worksheet title can teach the fact and still fail. The student has to be in the moment. */
export function atcEngagementGaps(picture: string): string[] {
  const gaps: string[] = [];
  if (/Beat \d|notebook work/i.test(picture)) gaps.push("the frame reads like a worksheet");
  if (!picture.includes("Desirae")) gaps.push("Desirae is not in the frame");
  if (!picture.includes("open ocean")) gaps.push("the open ocean is not in the frame");
  if (!picture.includes("on the radio")) gaps.push("the radio call is not in the frame");
  return gaps;
}

/** A city named in type, with no photograph, is not publication grade. */
export function atcPlaceGaps(picture: string): string[] {
  return ATC_PLACE_LINES.filter((line) => !picture.includes(line));
}

/** The twist uses the same bar: a real place, the published fact, no fuel remainder. */
export const ATC_TWIST_LINES = [
  "/images/air-traffic-controller/sfo-airport.jpg",
  "/images/air-traffic-controller/kahului-airport.jpg",
  "/images/air-traffic-controller/ogg-sea-track.png",
  "five organs",
  "three hearts, a liver, and a kidney",
  "already on a clock",
  "same-night chance",
  "no same-night path from Kahului",
  "San Francisco",
  "D1–D5 unchanged",
];

export function atcTwistText(): string {
  return ATC_TWIST_LINES.join("\n");
}

export function atcTwistGaps(picture: string): string[] {
  if (picture.includes("933.2") || picture.includes("881.4")) return ["a fuel remainder is on the twist"];
  return ATC_TWIST_LINES.filter((line) => !picture.includes(line));
}

export function AtcBeat({ index }: { index: number }) {
  if (index === 1) return <Readings />;
  if (index === 2) return <Failure />;
  if (index >= 3) return <Fork />;
  return <Call />;
}

export function AtcTwistBeat({ index }: { index: number }) {
  return index === 0 ? <OrganClock /> : <StillNumbers />;
}

function Shot({ href, x, y, width, height }: { href: string; x: number; y: number; width: number; height: number }) {
  return <image href={href} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />;
}

function Call() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={ATC_PLACE_LINES[0]} x={0} y={0} width={480} height={300} />
      <Shot href={ATC_PLACE_LINES[1]} x={480} y={0} width={480} height={300} />
      <rect y="258" width="960" height="42" fill="#071422" opacity="0.72" />
      <rect y="300" width="960" height="240" fill="#071422" />
      <text x="56" y="338" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        {ATC_FIGURE_LINES[11]} is {ATC_FIGURE_LINES[13]}
      </text>
      <text x="56" y="368" fill="#fdba74" fontSize="16" fontFamily="sans-serif">
        {ATC_FIGURE_LINES[0]} · {ATC_FIGURE_LINES[1]} · {ATC_FIGURE_LINES[2]}
      </text>
      <text x="56" y="400" fill="#f8fafc" fontSize="16" fontFamily="sans-serif">
        {ATC_PLACE_LINES[7]} to {ATC_PLACE_LINES[8]}, {ATC_PLACE_LINES[6]}.
      </text>
      <text x="56" y="428" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        {ATC_PLACE_LINES[9]}. {ATC_PLACE_LINES[10]}. They shut it down.
      </text>
      <text x="56" y="456" fill="#cbd5e1" fontSize="15" fontFamily="sans-serif">
        One green dot over {ATC_FIGURE_LINES[12]}.
      </text>
      <text x="16" y="292" fill="#f8fafc" fontSize="12" fontFamily="sans-serif">
        Kahului, 2021. Larry D. Moore, CC BY 4.0.
      </text>
      <text x="496" y="292" fill="#f8fafc" fontSize="12" fontFamily="sans-serif">
        Sea-Tac tower, 2006. Walter Siegmund, CC BY-SA 3.0.
      </text>
    </svg>
  );
}

function Readings() {
  const left = 120;
  const right = 860;
  const top = 160;
  const bottom = 400;
  const max = 4;
  const points = READINGS.map((value, index) => {
    const x = left + (index * (right - left)) / (READINGS.length - 1);
    const y = bottom - (value / max) * (bottom - top);
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={ATC_PLACE_LINES[2]} x={0} y={0} width={960} height={540} />
      <rect width="960" height="540" fill="#071422" opacity="0.72" />
      <text x="56" y="72" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        {ATC_FIGURE_LINES[11]} watches the fuel numbers
      </text>
      <line x1={left} y1={top} x2={left} y2={bottom} stroke="#e2e8f0" strokeWidth="2" />
      <line x1={left} y1={bottom} x2={right} y2={bottom} stroke="#e2e8f0" strokeWidth="2" />
      <text x="64" y="188" fill="#94a3b8" fontSize="14" fontFamily="sans-serif">
        4
      </text>
      <text x="64" y="278" fill="#94a3b8" fontSize="14" fontFamily="sans-serif">
        2
      </text>
      <text x="64" y="150" fill="#fdba74" fontSize="14" fontFamily="sans-serif">
        {ATC_FIGURE_LINES[3]}
      </text>
      <rect x="560" y="150" width="280" height="230" fill="#78350f" opacity="0.45" />
      <text x="620" y="186" fill="#fdba74" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        {ATC_FIGURE_LINES[4]}
      </text>
      <polyline points={points} fill="none" stroke="#38bdf8" strokeWidth="4" />
      <text x="120" y="430" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        failure
      </text>
      <text x="760" y="430" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        7 min
      </text>
      <text x="56" y="470" fill="#e2e8f0" fontSize="18" fontFamily="sans-serif">
        They climb, then sit. She does not have the average yet.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        A real OGG to SEA track. It does not show the SFO diversion.
      </text>
    </svg>
  );
}

function Failure() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={ATC_PLACE_LINES[3]} x={0} y={0} width={960} height={540} />
      <rect y="300" width="960" height="240" fill="#071422" opacity="0.88" />
      <rect x="250" y="160" width="460" height="80" rx="40" fill="#1e293b" stroke="#e2e8f0" strokeWidth="3" />
      <circle cx="340" cy="200" r="30" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
      <text x="316" y="206" fill="#e2e8f0" fontSize="13" fontFamily="sans-serif" fontWeight="700">
        OUT
      </text>
      <g className="film-pulse">
        <circle cx="620" cy="200" r="30" fill="#7f1d1d" stroke="#fecaca" strokeWidth="3" />
      </g>
      <text x="596" y="206" fill="#fecaca" fontSize="13" fontFamily="sans-serif" fontWeight="700">
        {ATC_FIGURE_LINES[5]}
      </text>
      <text x="56" y="360" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="700">
        Captain Carter, quieter now. An unusual drop in fuel.
      </text>
      <text x="56" y="430" fill="#cbd5e1" fontSize="18" fontFamily="sans-serif">
        The engine is already out. The leak is the new problem.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        Alaska Airlines 737-800. Aero Icarus, CC BY-SA 2.0.
      </text>
    </svg>
  );
}

function Fork() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={ATC_PLACE_LINES[5]} x={0} y={0} width={480} height={280} />
      <Shot href={ATC_PLACE_LINES[4]} x={480} y={0} width={480} height={280} />
      <rect y="280" width="960" height="260" fill="#071422" />
      <text x="56" y="318" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        {ATC_FIGURE_LINES[11]}'s hand is on the strip
      </text>
      <text x="56" y="360" fill="#fdba74" fontSize="18" fontFamily="sans-serif" fontWeight="700">
        OGG · {ATC_FIGURE_LINES[8]}
      </text>
      <text x="56" y="388" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        {ATC_FIGURE_LINES[6]}
      </text>
      <text x="520" y="360" fill="#7dd3fc" fontSize="18" fontFamily="sans-serif" fontWeight="700">
        SFO · {ATC_FIGURE_LINES[9]}
      </text>
      <text x="520" y="388" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        {ATC_FIGURE_LINES[7]}
      </text>
      <text x="56" y="440" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        Two airports are within reach. Neither one is close.
      </text>
      <text x="56" y="478" fill="#94a3b8" fontSize="14" fontFamily="sans-serif">
        {ATC_PLACE_LINES[11]}.
      </text>
      <text x="56" y="512" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        Storm photo, August 2015. SFO, 2013, Ken Lund, CC BY-SA 2.0.
      </text>
    </svg>
  );
}

function OrganClock() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={ATC_TWIST_LINES[0]} x={0} y={0} width={480} height={280} />
      <Shot href={ATC_TWIST_LINES[1]} x={480} y={0} width={480} height={280} />
      <rect y="248" width="960" height="32" fill="#071422" opacity="0.72" />
      <rect y="280" width="960" height="260" fill="#071422" />
      <text x="56" y="318" fill="#f8fafc" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        {ATC_TWIST_LINES[3]} just came in
      </text>
      <text x="56" y="352" fill="#fdba74" fontSize="16" fontFamily="sans-serif">
        {ATC_TWIST_LINES[4]}, {ATC_TWIST_LINES[5]}.
      </text>
      <text x="56" y="388" fill="#7dd3fc" fontSize="16" fontFamily="sans-serif">
        {ATC_TWIST_LINES[8]}: a {ATC_TWIST_LINES[6]} to Seattle.
      </text>
      <text x="56" y="422" fill="#e2e8f0" fontSize="16" fontFamily="sans-serif">
        Kahului: {ATC_TWIST_LINES[7]}.
      </text>
      <text x="56" y="460" fill="#cbd5e1" fontSize="15" fontFamily="sans-serif">
        A chance, not an order. {ATC_FIGURE_LINES[11]} still has to speak.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        SFO, 2013, Ken Lund, CC BY-SA 2.0. Kahului, 2021, Larry D. Moore, CC BY 4.0.
      </text>
    </svg>
  );
}

function StillNumbers() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <Shot href={ATC_TWIST_LINES[2]} x={0} y={0} width={960} height={300} />
      <rect y="260" width="960" height="40" fill="#071422" opacity="0.72" />
      <rect y="300" width="960" height="240" fill="#071422" />
      <text x="56" y="350" fill="#f8fafc" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        {ATC_TWIST_LINES[9]}
      </text>
      <text x="56" y="396" fill="#e2e8f0" fontSize="18" fontFamily="sans-serif">
        The fuel numbers on the board are still the fuel numbers.
      </text>
      <text x="56" y="436" fill="#cbd5e1" fontSize="16" fontFamily="sans-serif">
        What changes is what those numbers are worth.
      </text>
      <text x="56" y="508" fill="#94a3b8" fontSize="12" fontFamily="sans-serif">
        A real OGG to SEA track. It does not show the SFO diversion.
      </text>
    </svg>
  );
}
