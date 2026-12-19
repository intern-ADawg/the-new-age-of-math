import type { ReactNode } from "react";
import { ActonBeat, ActonTwistBeat } from "./actonFigures";
import { AtcBeat, AtcTwistBeat } from "./atcFigures";
import { CoachBeat, CoachTwistBeat } from "./coachFigures";
import { CodebreakerBeat, CodebreakerTwistBeat } from "./codebreakerFigures";
import { ColdChainBeat, ColdChainTwistBeat } from "./coldChainFigures";
import { NavigationBeat, NavigationTwistBeat } from "./navigationFigures";
import { RoboticsEngineerBeat, RoboticsEngineerTwistBeat } from "./roboticsEngineerFigures";
import { AirplaneManufacturerBeat, AirplaneManufacturerTwistBeat } from "./airplaneManufacturerFigures";
import { ElectoralCollegeBeat, ElectoralCollegeTwistBeat } from "./electoralCollegeFigures";
import { GerrymanderingBeat, GerrymanderingTwistBeat } from "./gerrymanderingFigures";
import { FamilyTripBeat, FamilyTripTwistBeat } from "./familyTripFigures";
import { WildfireBeat, WildfireTwistBeat } from "./wildfireFigures";
import { Payroll20Beat, Payroll20TwistBeat } from "./payroll20Figures";
import { NuclearWasteBeat, NuclearWasteTwistBeat } from "./nuclearWasteFigures";
import { HousePlansBeat, HousePlansTwistBeat } from "./housePlansFigures";
import { TravelPlannerBeat, TravelPlannerTwistBeat } from "./travelPlannerFigures";
import { CinemaBeat, CinemaTwistBeat } from "./cinemaFigures";

function Adult({
  x,
  y,
  scale = 1,
  jacket = "#312e81",
  shirt = "#f4efe6",
  hair = "#3b2414",
  skin = "#e8c4a8",
}: {
  x: number;
  y: number;
  scale?: number;
  jacket?: string;
  shirt?: string;
  hair?: string;
  skin?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="118" rx="46" ry="10" fill="rgba(0,0,0,0.18)" />
      <path
        d="M-34 36 C-58 48 -62 86 -46 102 C-36 108 -28 88 -26 68 C-24 50 -28 40 -34 36Z"
        fill={jacket}
      />
      <path
        d="M34 36 C58 50 60 88 44 104 C34 110 26 90 24 70 C22 52 28 40 34 36Z"
        fill={jacket}
      />
      <path
        d="M-42 28 C-48 78 -30 124 -6 128 L8 128 C32 122 46 78 40 28 C28 42 14 34 0 36 C-14 34 -28 42 -42 28Z"
        fill={jacket}
      />
      <path d="M-14 24 L0 72 L14 24 C8 32 4 34 0 34 C-4 34 -8 32 -14 24Z" fill={shirt} />
      <path d="M-8 52 L0 78 L8 52" fill="#c4a484" />
      <circle cx="-46" cy="104" r="8" fill={skin} />
      <circle cx="44" cy="106" r="8" fill={skin} />
      <path d="M-22 -8 C-30 -48 30 -50 24 0 C14 -16 4 -4 -22 -8Z" fill={hair} />
      <ellipse cx="0" cy="-4" rx="20" ry="24" fill={skin} />
      <path d="M-16 -20 C-4 -38 18 -36 20 -12 C10 -24 -2 -16 -16 -20Z" fill={hair} />
      <ellipse cx="-7" cy="-6" rx="2.1" ry="2.5" fill="#2a2118" />
      <ellipse cx="7" cy="-6" rx="2.1" ry="2.5" fill="#2a2118" />
      <path d="M-5 6 Q0 10 6 6" fill="none" stroke="#a56b52" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

function Room({ children, sky }: { children: ReactNode; sky: string }) {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky} />
          <stop offset="1" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill="url(#sky)" />
      {children}
    </svg>
  );
}

export function SceneArt({
  index,
  film,
}: {
  index: number;
  film:
    | "overview"
    | "twist"
    | "coach"
    | "coach-twist"
    | "atc"
    | "atc-twist"
    | "acton"
    | "acton-twist"
    | "codebreaker"
    | "codebreaker-twist"
    | "cold-chain"
    | "cold-chain-twist"
    | "navigation"
    | "navigation-twist"
    | "robotics-engineer"
    | "robotics-engineer-twist"
    | "airplane-manufacturer"
    | "airplane-manufacturer-twist"
    | "electoral-college"
    | "electoral-college-twist"
    | "gerrymandering"
    | "gerrymandering-twist"
    | "family-trip"
    | "family-trip-twist"
    | "wildfire"
    | "wildfire-twist"
    | "payroll-2-0"
    | "payroll-2-0-twist"
    | "nuclear-waste"
    | "nuclear-waste-twist"
    | "house-plans"
    | "house-plans-twist"
    | "travel-planner"
    | "travel-planner-twist"
    | "cinema"
    | "cinema-twist";
}) {
  if (film === "payroll-2-0") return <Payroll20Beat index={index} />;
  if (film === "payroll-2-0-twist") return <Payroll20TwistBeat index={index} />;
  if (film === "nuclear-waste") return <NuclearWasteBeat index={index} />;
  if (film === "nuclear-waste-twist") return <NuclearWasteTwistBeat index={index} />;
  if (film === "house-plans") return <HousePlansBeat index={index} />;
  if (film === "house-plans-twist") return <HousePlansTwistBeat index={index} />;
  if (film === "travel-planner") return <TravelPlannerBeat index={index} />;
  if (film === "travel-planner-twist") return <TravelPlannerTwistBeat index={index} />;
  if (film === "cinema") return <CinemaBeat index={index} />;
  if (film === "cinema-twist") return <CinemaTwistBeat index={index} />;
  if (film === "robotics-engineer") return <RoboticsEngineerBeat index={index} />;
  if (film === "robotics-engineer-twist") return <RoboticsEngineerTwistBeat index={index} />;
  if (film === "airplane-manufacturer") return <AirplaneManufacturerBeat index={index} />;
  if (film === "airplane-manufacturer-twist") return <AirplaneManufacturerTwistBeat index={index} />;
  if (film === "electoral-college") return <ElectoralCollegeBeat index={index} />;
  if (film === "electoral-college-twist") return <ElectoralCollegeTwistBeat index={index} />;
  if (film === "gerrymandering") return <GerrymanderingBeat index={index} />;
  if (film === "gerrymandering-twist") return <GerrymanderingTwistBeat index={index} />;
  if (film === "family-trip") return <FamilyTripBeat index={index} />;
  if (film === "family-trip-twist") return <FamilyTripTwistBeat index={index} />;
  if (film === "wildfire") return <WildfireBeat index={index} />;
  if (film === "wildfire-twist") return <WildfireTwistBeat index={index} />;
  if (film === "codebreaker") return <CodebreakerBeat index={index} />;
  if (film === "codebreaker-twist") return <CodebreakerTwistBeat index={index} />;
  if (film === "cold-chain") return <ColdChainBeat index={index} />;
  if (film === "cold-chain-twist") return <ColdChainTwistBeat index={index} />;
  if (film === "navigation") return <NavigationBeat index={index} />;
  if (film === "navigation-twist") return <NavigationTwistBeat index={index} />;
  if (film === "acton") return <ActonBeat index={index} />;
  if (film === "acton-twist") return <ActonTwistBeat index={index} />;
  if (film === "atc") return <AtcBeat index={index} />;
  if (film === "atc-twist") return <AtcTwistBeat index={index} />;
  if (film === "coach") return <CoachBeat index={index} />;
  if (film === "coach-twist") return <CoachTwistBeat index={index} />;
  if (film === "twist") {
    if (index === 0) return <Denominators />;
    if (index === 1) return <Opposite />;
    return <Sixty />;
  }
  const scenes = [Chamber, Phone, Split, Speaker, Tally, Clock, Folder];
  const Scene = scenes[Math.min(index, scenes.length - 1)];
  return <Scene />;
}

function Chamber() {
  return (
    <Room sky="#2a2468">
      <rect x="0" y="390" width="960" height="150" fill="#6b4a2e" />
      <rect x="0" y="390" width="960" height="8" fill="#8a6240" />
      {[80, 250, 620, 800].map((x) => (
        <g key={x} opacity="0.55">
          <rect x={x} y="300" width="120" height="14" rx="3" fill="#4a3424" />
          <rect x={x + 20} y="314" width="8" height="70" fill="#3a2818" />
          <rect x={x + 92} y="314" width="8" height="70" fill="#3a2818" />
        </g>
      ))}
      <rect x="330" y="318" width="300" height="18" rx="4" fill="#5c3d28" />
      <rect x="360" y="336" width="12" height="70" fill="#3a2818" />
      <rect x="588" y="336" width="12" height="70" fill="#3a2818" />
      <rect x="390" y="292" width="70" height="28" rx="3" fill="#f4efe6" />
      <rect x="398" y="298" width="54" height="3" fill="#c4b5a0" />
      <rect x="398" y="304" width="40" height="3" fill="#c4b5a0" />
      <rect x="560" y="286" width="36" height="58" rx="6" fill="#111827" />
      <rect x="564" y="292" width="28" height="40" rx="2" fill="#60a5fa" />
      <text x="568" y="314" fill="#fff" fontSize="7" fontFamily="sans-serif">
        mom
      </text>
      <g className="film-gavel">
        <rect x="500" y="300" width="46" height="8" rx="3" fill="#d4a574" />
        <rect x="520" y="292" width="8" height="28" rx="2" fill="#a16207" />
      </g>
      <Adult x={470} y={210} scale={1.05} />
      <g opacity="0.85" transform="translate(760 250) scale(0.72)">
        <Adult x={0} y={0} jacket="#44403c" hair="#1c1917" />
        <rect x="40" y="40" width="36" height="48" fill="#f8f5ef" />
        <rect x="44" y="8" width="36" height="48" fill="#fff" />
      </g>
      <rect x="80" y="70" width="180" height="120" rx="8" fill="#93c5fd" opacity="0.35" />
    </Room>
  );
}

function Phone() {
  return (
    <Room sky="#312e81">
      <rect x="300" y="40" width="360" height="460" rx="36" fill="#111827" />
      <rect x="324" y="78" width="312" height="380" rx="8" fill="#f8fafc" />
      <rect x="430" y="52" width="100" height="16" rx="8" fill="#0f172a" />
      <g className="film-bubble">
        <rect x="360" y="140" width="230" height="86" rx="18" fill="#4338ca" />
        <text x="378" y="176" fill="#fff" fontSize="20" fontFamily="sans-serif" fontWeight="700">
          mom did u vote yet
        </text>
        <text x="378" y="204" fill="#c7d2fe" fontSize="13" fontFamily="sans-serif">
          kitchen table · 400 miles south
        </text>
      </g>
      <circle cx="400" cy="280" r="28" fill="#e8c4a8" />
      <path d="M378 268 C384 248 420 246 424 270 C412 258 392 260 378 268Z" fill="#3b2414" />
      <text x="444" y="286" fill="#1e2235" fontSize="16" fontFamily="sans-serif">
        age 14 · counting down
      </text>
      <text x="360" y="360" fill="#646b80" fontSize="15" fontFamily="sans-serif">
        A learner’s permit, not a vote.
      </text>
    </Room>
  );
}

function Split() {
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <rect width="480" height="540" fill="#7c9a62" />
      <rect y="360" width="480" height="180" fill="#6b7280" />
      <rect x="40" y="300" width="400" height="16" fill="#57534e" />
      <circle cx="90" cy="90" r="36" fill="#fbbf24" />
      <rect x="70" y="180" width="90" height="70" fill="#f5f0e6" />
      <polygon points="60,180 115,130 170,180" fill="#7f1d1d" />
      <rect x="250" y="210" width="140" height="80" fill="#fef3c7" />
      <text x="28" y="40" fill="#1c1917" fontSize="18" fontFamily="sans-serif" fontWeight="700">
        Coolidge · no bus, no sidewalk
      </text>
      <rect x="480" width="480" height="540" fill="#e0e7ff" />
      <rect x="560" y="160" width="320" height="220" rx="12" fill="#fff" />
      <rect x="590" y="200" width="120" height="16" rx="4" fill="#fecaca" />
      <rect x="590" y="230" width="200" height="10" fill="#e5e7eb" />
      <rect x="590" y="250" width="160" height="10" fill="#e5e7eb" />
      <circle cx="760" cy="250" r="28" fill="#f43f5e" opacity="0.85" />
      <rect x="748" y="238" width="24" height="6" fill="#fff" />
      <rect x="757" y="229" width="6" height="24" fill="#fff" />
      <text x="508" y="40" fill="#312e81" fontSize="18" fontFamily="sans-serif" fontWeight="700">
        Banner Hospital · night shift
      </text>
      <line x1="480" y1="0" x2="480" y2="540" stroke="#fff" strokeWidth="6" />
    </svg>
  );
}

function Speaker() {
  return (
    <Room sky="#1e1b4b">
      <rect x="250" y="250" width="460" height="180" rx="8" fill="#5c3d28" />
      <rect x="430" y="160" width="100" height="110" fill="#3f2a1d" />
      <Adult x={480} y={40} jacket="#1e1b4b" shirt="#fff" />
      <rect x="455" y="250" width="50" height="10" rx="3" fill="#d4a574" className="film-gavel" />
      <text x="180" y="470" fill="#f8f5ef" fontSize="26" fontFamily="sans-serif" fontWeight="700">
        “The House recognizes the gentlewoman from Queen Creek.”
      </text>
    </Room>
  );
}

function Tally() {
  return (
    <Room sky="#312e81">
      <rect x="180" y="50" width="600" height="280" rx="16" fill="#0f172a" />
      <rect x="200" y="70" width="560" height="240" rx="8" fill="#111827" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect
          key={i}
          x={230 + (i % 4) * 130}
          y={100 + Math.floor(i / 4) * 90}
          width="100"
          height="60"
          rx="8"
          fill="#1e293b"
          stroke="#334155"
        />
      ))}
      <text x="330" y="400" fill="#f8f5ef" fontSize="22" fontFamily="sans-serif" fontWeight="700">
        The tally board is still blank.
      </text>
      <text x="300" y="440" fill="#c7d2fe" fontSize="16" fontFamily="sans-serif">
        Every member is watching which way she stands.
      </text>
    </Room>
  );
}

function Clock() {
  return (
    <Room sky="#4338ca">
      <circle cx="300" cy="250" r="120" fill="#fff" />
      <circle cx="300" cy="250" r="108" fill="none" stroke="#1e1b4b" strokeWidth="8" />
      <line x1="300" y1="250" x2="300" y2="170" stroke="#1e1b4b" strokeWidth="6" strokeLinecap="round" />
      <line
        x1="300"
        y1="250"
        x2="360"
        y2="250"
        stroke="#b45309"
        strokeWidth="4"
        strokeLinecap="round"
        className="film-hand"
      />
      <text x="250" y="430" fill="#fff" fontSize="28" fontFamily="sans-serif" fontWeight="800">
        Forty seconds.
      </text>
      <g transform="translate(620 180)">
        <rect x="0" y="20" width="140" height="170" rx="6" fill="#f4efe6" />
        <rect x="16" y="48" width="108" height="6" fill="#d6d3d1" />
        <rect x="16" y="66" width="90" height="6" fill="#d6d3d1" />
        <rect x="16" y="84" width="100" height="6" fill="#d6d3d1" />
        <text x="16" y="150" fill="#312e81" fontSize="14" fontFamily="sans-serif" fontWeight="700">
          the folder
        </text>
      </g>
    </Room>
  );
}

function Folder() {
  return (
    <Room sky="#1e1b4b">
      <g className="film-folder">
        <rect x="250" y="160" width="460" height="280" rx="10" fill="#d6b48a" />
        <rect x="270" y="120" width="180" height="60" rx="8" fill="#c4a574" />
        <rect x="280" y="200" width="400" height="200" rx="6" fill="#fffef8" />
        <rect x="310" y="230" width="250" height="8" fill="#e7e5e4" />
        <rect x="310" y="252" width="220" height="8" fill="#e7e5e4" />
        <rect x="310" y="274" width="280" height="8" fill="#e7e5e4" />
        <rect x="310" y="310" width="120" height="50" rx="4" fill="#eef0ff" />
        <rect x="450" y="310" width="120" height="50" rx="4" fill="#fff7e6" />
      </g>
      <text x="300" y="80" fill="#f8f5ef" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        She opens the folder.
      </text>
    </Room>
  );
}

function Denominators() {
  return (
    <Room sky="#1e1b4b">
      <text x="70" y="70" fill="#f8f5ef" fontSize="22" fontFamily="sans-serif" fontWeight="800">
        Same ages. Two different denominators.
      </text>
      <rect x="70" y="120" width="380" height="280" rx="16" fill="#312e81" />
      <text x="96" y="170" fill="#fde68a" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        per 100,000 people
      </text>
      <text x="96" y="230" fill="#fff" fontSize="42" fontFamily="sans-serif" fontWeight="800">
        3.5
      </text>
      <text x="96" y="270" fill="#c7d2fe" fontSize="16" fontFamily="sans-serif">
        age 16 · Appendix B
      </text>
      <text x="96" y="330" fill="#fff" fontSize="42" fontFamily="sans-serif" fontWeight="800">
        7.0
      </text>
      <text x="96" y="366" fill="#c7d2fe" fontSize="16" fontFamily="sans-serif">
        age 18 · lower at 16
      </text>
      <rect x="510" y="120" width="380" height="280" rx="16" fill="#7c2d12" />
      <text x="536" y="170" fill="#ffedd5" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        per mile driven
      </text>
      <text x="536" y="250" fill="#fff" fontSize="32" fontFamily="sans-serif" fontWeight="800">
        16–17
      </text>
      <text x="536" y="300" fill="#fff" fontSize="22" fontFamily="sans-serif">
        nearly 2× ages 18–19
      </text>
      <text x="536" y="350" fill="#fed7aa" fontSize="15" fontFamily="sans-serif">
        S8 · AAA Foundation
      </text>
    </Room>
  );
}

function Opposite() {
  return (
    <Room sky="#312e81">
      <text x="180" y="90" fill="#fff" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Two real statistics. Opposite directions.
      </text>
      <polygon points="160,220 420,220 390,250 420,280 160,280 190,250" fill="#86efac" />
      <text x="210" y="258" fill="#14532d" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        population rate rises with age
      </text>
      <polygon points="800,340 540,340 570,310 540,280 800,280 770,310" fill="#fecaca" />
      <text x="560" y="318" fill="#7f1d1d" fontSize="16" fontFamily="sans-serif" fontWeight="700">
        per-mile rate is higher when younger
      </text>
      <text x="150" y="450" fill="#c7d2fe" fontSize="16" fontFamily="sans-serif">
        Neither band is an exact 15½-versus-18 match.
      </text>
    </Room>
  );
}

function Sixty() {
  return (
    <Room sky="#4338ca">
      <circle cx="480" cy="230" r="110" fill="#fff" />
      <text x="430" y="246" fill="#1e1b4b" fontSize="48" fontFamily="sans-serif" fontWeight="800">
        60s
      </text>
      <text x="180" y="420" fill="#fff" fontSize="26" fontFamily="sans-serif" fontWeight="800">
        Does this change your vote — or not?
      </text>
    </Room>
  );
}
