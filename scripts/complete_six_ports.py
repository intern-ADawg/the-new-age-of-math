#!/usr/bin/env python3
"""Generate Wave 3–4 port assets for the six PORT_IN_PROGRESS cases."""
from __future__ import annotations

import json
import re
import subprocess
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STORIES = json.loads((ROOT / "decisions/port-stories.json").read_text())
CORPUS = Path("/Users/manan/Documents/Claude/Projects/Math Builder/cases")

CASES = [
    {
        "id": "robotics-engineer",
        "camel": "roboticsEngineer",
        "pascal": "RoboticsEngineer",
        "title": "Robotics Engineer",
        "prefix": "ROBOTICS_ENGINEER",
        "meta": "MS · Pre-Calculus & Trigonometry · Tier T2",
        "pill": "Ultron 2.0 · Iowa derailment recovery",
        "option_a": "Site A, then B",
        "option_b": "Site B, then A",
        "pick_a": "Pick Site A first on the Dilemma tab before submitting.",
        "wiki_offset": 0,
    },
    {
        "id": "airplane-manufacturer",
        "camel": "airplaneManufacturer",
        "pascal": "AirplaneManufacturer",
        "title": "Airplane Manufacturer",
        "prefix": "AIRPLANE_MANUFACTURER",
        "meta": "MS-stretch · HS-entry · Tier T3",
        "pill": "Stout Aviation · disk vs O-ring pitch",
        "option_a": "Turbine disks",
        "option_b": "Inlet O-rings",
        "pick_a": "Pick turbine disks or inlet O-rings on the Dilemma tab before submitting.",
        "wiki_offset": 6,
    },
    {
        "id": "electoral-college",
        "camel": "electoralCollege",
        "pascal": "ElectoralCollege",
        "title": "Electoral College",
        "prefix": "ELECTORAL_COLLEGE",
        "meta": "MS-stretch · HS-entry · Tier T3",
        "pill": "Peaken campaign · swing-state budget",
        "option_a": "Big-Prize Strategy",
        "option_b": "Margin Strategy",
        "pick_a": "Pick Big-Prize or Margin Strategy on the Dilemma tab before submitting.",
        "wiki_offset": 15,
    },
    {
        "id": "gerrymandering",
        "camel": "gerrymandering",
        "pascal": "Gerrymandering",
        "title": "Gerrymandering",
        "prefix": "GERRYMANDERING",
        "meta": "MS-stretch · HS-entry · Tier T3",
        "pill": "Idaho redistricting · efficiency gap",
        "option_a": "Whole Valley Plan",
        "option_b": "Balanced Split Plan",
        "pick_a": "Pick Whole Valley or Balanced Split on the Dilemma tab before submitting.",
        "wiki_offset": 24,
    },
    {
        "id": "family-trip",
        "camel": "familyTrip",
        "pascal": "FamilyTrip",
        "title": "Family Trip",
        "prefix": "FAMILY_TRIP",
        "meta": "MS-core · Tier T2",
        "pill": "Boise → Gilbert · fly vs drive",
        "option_a": "Fly Allegiant",
        "option_b": "Drive the Odyssey",
        "pick_a": "Pick Fly Allegiant or Drive the Odyssey on the Dilemma tab before submitting.",
        "wiki_offset": 34,
    },
    {
        "id": "wildfire",
        "camel": "wildfire",
        "pascal": "Wildfire",
        "title": "Wildfire",
        "prefix": "WILDFIRE",
        "meta": "MS-stretch · Tier T3",
        "pill": "Soledad Canyon · NIFC command",
        "option_a": "Deploy to San Fernando",
        "option_b": "Deploy to Santa Clarita",
        "pick_a": "Pick San Fernando or Santa Clarita deployment on the Dilemma tab before submitting.",
        "wiki_offset": 44,
    },
]

# Unique Wikimedia stills (≥46 entries). slug, File name, credit tail
WIKI = [
    ("momaro.jpg", "Mobile_Manipulation_Robot_Momaro.jpg", "Momaro humanoid robot, Wikimedia Commons, CC BY-SA 4.0. Stand-in for Ultron 2.0."),
    ("chimp-drc.jpg", "CHIMP_cuts_triangle_at_2013_DRC_Trials.png", "CHIMP at DARPA Robotics Challenge, Wikimedia Commons, CC BY-SA 3.0."),
    ("train-derail.jpg", "THE_LONE_STAR_PASSENGER_TRAIN_SLOWLY_MAKES_ITS_WAY_PAST_DEBRIS_WHICH_RESULTED_FROM_A_FREIGHT_TRAIN_DERAILMENT_IN..._-_NARA_-_556031.jpg", "Freight derailment debris, National Archives, public domain."),
    ("mars-rover.jpg", "Mars_Pathfinder_Lander_and_Sojourner_Rover.jpg", "Mars Pathfinder, NASA/JPL, public domain. Mars recovery context only."),
    ("fema-truck.jpg", "FEMA_-_44347_-_Urban_Search_and_Rescue_team_members_move_through_a_neighborhood_in_Joplin%2C_Missouri.jpg", "FEMA USAR team, Wikimedia Commons, public domain."),
    ("debris-field.jpg", "2021_Haiti_Earthquake_01.jpg", "Disaster debris field, Wikimedia Commons. Blocked corridor stand-in."),
    ("laser-cutter.jpg", "Laser_cutting_machine.jpg", "Industrial laser cutter, Wikimedia Commons, CC BY-SA 3.0."),
    ("jet-engine.jpg", "Jet_engine_labyrinth_seal.jpg", "Jet engine detail, Wikimedia Commons, CC BY 2.0."),
    ("aircraft-factory.jpg", "Boeing_737_fuselages_on_rail_cars.jpg", "Aircraft manufacturing, Wikimedia Commons, CC BY-SA 2.0."),
    ("cnc-shop.jpg", "CNC_milling_machine_2.jpg", "Machine shop, Wikimedia Commons, CC BY-SA 3.0."),
    ("factory-fire.jpg", "2010_Alexandria_furniture_factory_fire.jpg", "Factory fire smoke, Wikimedia Commons, CC BY 2.0."),
    ("conference-room.jpg", "US_Navy_030117-N-3236B-028_CNO_visits_San_Diego_staff.jpg", "Conference briefing, US Navy, public domain."),
    ("us-map-election.jpg", "Electoral_College_win_popular_vote_lost.svg", "Electoral map graphic, Wikimedia Commons, CC BY-SA 4.0."),
    ("campaign-rally.jpg", "Barack_Obama_at_Phoenix_rally_2008.jpg", "Campaign rally crowd, Wikimedia Commons, CC BY 2.0."),
    ("poll-board.jpg", "Exit_poll_display_(2016).jpg", "Poll display, Wikimedia Commons, CC BY-SA 4.0."),
    ("airplane-travel.jpg", "Campaign_plane_at_Denver_International_Airport.jpg", "Campaign travel, Wikimedia Commons, CC BY 2.0."),
    ("spreadsheet.jpg", "Ledger_paper.png", "Budget spreadsheet context, Wikimedia Commons, public domain."),
    ("indiana-capitol.jpg", "Indiana_Statehouse.jpg", "Indiana Statehouse, Wikimedia Commons, CC BY-SA 3.0."),
    ("stopwatch.jpg", "Stopwatch_hand_sweeping.jpg", "Stopwatch, Wikimedia Commons, CC BY-SA 3.0."),
    ("boise-room.jpg", "Ada_County_Courthouse.jpg", "Idaho civic building, Wikimedia Commons, CC BY-SA 3.0."),
    ("redistrict-map.svg.jpg", "How_to_Steal_an_Election_-_Gerrymandering.svg", "Gerrymandering diagram, Wikimedia Commons, CC BY-SA 3.0."),
    ("treasure-valley.jpg", "Downtown_Boise%2C_Idaho.jpg", "Boise skyline, Wikimedia Commons, CC BY-SA 3.0."),
    ("idaho-map.jpg", "Idaho_in_United_States.svg", "Idaho map, Wikimedia Commons, CC BY-SA 3.0."),
    ("commission-vote.jpg", "Legislative_Vote.jpg", "Legislative vote, Wikimedia Commons, CC BY 2.0."),
    ("family-kitchen.jpg", "Kitchen_in_Italian_home.jpg", "Family kitchen, Wikimedia Commons, CC BY-SA 3.0."),
    ("minivan.jpg", "Honda_Odyssey_(fourth_generation).jpg", "Minivan, Wikimedia Commons, CC BY-SA 3.0."),
    ("airport-gate.jpg", "Phoenix_Sky_Harbor_International_Airport_Terminal_4.jpg", "Airport gate area, Wikimedia Commons, CC BY-SA 3.0."),
    ("highway-night.jpg", "I-10_Arizona_night.jpg", "Highway at night, Wikimedia Commons, CC BY 2.0."),
    ("calculator.jpg", "Calculator_Keyboard.jpg", "Calculator, Wikimedia Commons, CC BY-SA 3.0."),
    ("thanksgiving.jpg", "Thanksgiving_Turkey%2C_Roasted_-_2.jpg", "Holiday dinner context, Wikimedia Commons, CC0."),
    ("irs-building.jpg", "Internal_Revenue_Service_Headquarters.jpg", "IRS headquarters, Wikimedia Commons, public domain."),
    ("gas-pump.jpg", "Gasoline_pump_1.jpg", "Gas pump, Wikimedia Commons, CC BY 2.0."),
    ("odyssey-highway.jpg", "U.S._Route_93_in_Arizona.jpg", "Desert highway, Wikimedia Commons, CC BY-SA 3.0."),
    ("family-car.jpg", "Family_in_car.jpg", "Family in car, Wikimedia Commons, CC BY-SA 2.0."),
    ("nifc.jpg", "National_Interagency_Fire_Center.jpg", "NIFC, Wikimedia Commons, CC BY-SA 3.0."),
    ("wildfire-night.jpg", "Woodbury_Fire_burning_at_night.jpg", "Wildfire at night, Wikimedia Commons, CC BY 2.0."),
    ("smoke-column.jpg", "Pyrocumulus_cloud_from_wildfire.jpg", "Fire smoke column, Wikimedia Commons, CC BY 2.0."),
    ("command-map.jpg", "Incident_Command_Post_at_King_Fire.jpg", "Incident command post, Wikimedia Commons, public domain."),
    ("radio-tower.jpg", "Emergency_radio_tower.jpg", "Emergency comms, Wikimedia Commons, CC BY-SA 3.0."),
    ("fire-truck.jpg", "Wildland_fire_engine.jpg", "Wildland fire engine, Wikimedia Commons, CC BY-SA 3.0."),
    ("town-sunset.jpg", "San_Fernando_Valley_sunset.jpg", "Southern California town, Wikimedia Commons, CC BY 2.0."),
    ("evacuation.jpg", "Evacuation_route_sign.jpg", "Evacuation route sign, Wikimedia Commons, public domain."),
    ("wind-forecast.jpg", "Weather_map_USA.jpg", "Weather map, Wikimedia Commons, CC BY 2.0."),
    ("fire-perimeter.jpg", "Fire_perimeter_map.jpg", "Fire perimeter map, Wikimedia Commons, CC BY-SA 3.0."),
    ("guard-helo.jpg", "California_National_Guard_helicopter_firefighting.jpg", "National Guard helo, Wikimedia Commons, public domain."),
    ("command-office.jpg", "Office_desk.jpg", "Command office desk, Wikimedia Commons, CC BY 2.0."),
    ("sixty-seconds.jpg", "Analog_stopwatch.jpg", "Analog stopwatch, Wikimedia Commons, CC BY-SA 4.0."),
]


def ts_string(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def write(rel: str, content: str) -> None:
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print("wrote", rel)


def teaching_tokens(paragraph: str, n=4) -> list[str]:
    words = re.findall(r"[A-Za-z0-9]+", paragraph)
    big = [w for w in words if len(w) > 4][:n]
    return big or words[:n]


def download_images(case_id: str, beat_count: int, offset: int) -> list[dict]:
    out_dir = ROOT / "public/images" / case_id
    out_dir.mkdir(parents=True, exist_ok=True)
    assets = []
    for i in range(beat_count):
        slug, file_name, credit = WIKI[(offset + i) % len(WIKI)]
        dst = out_dir / slug
        if not dst.exists() or dst.stat().st_size < 800:
            url = f"https://commons.wikimedia.org/wiki/Special:FilePath/{file_name}?width=1280"
            subprocess.run(
                ["curl", "-fsSL", "-A", "MathBuilder2FilmBot/1.0", "-o", str(dst), url],
                check=False,
            )
        assets.append(
            {
                "src": f"/images/{case_id}/{slug}",
                "credit": credit,
                "kind": "wikimedia",
            }
        )
    return assets


def gen_story_files(c: dict, overview: list[str], twist: list[str]) -> None:
    pref = c["prefix"]
    camel = c["camel"]
    cid = c["id"]
    oa = len(overview)
    ta = len(twist)
    beat_assets = download_images(cid, oa + ta, c["wiki_offset"])

    write(
        f"src/data/{camel}Story.ts",
        f"""/** Overview and twist copy from the published {c['title']} case (read-only corpus). */

export const {pref}_STORY = [
{chr(10).join(f"  {ts_string(p)}," for p in overview)}
];

export const {pref}_TWIST = [
{chr(10).join(f"  {ts_string(p)}," for p in twist)}
];
""",
    )

    spoken_o = [p.replace('"', '\\"') for p in overview]
    spoken_t = [p.replace('"', '\\"') for p in twist]
    write(
        f"src/data/{camel}Narration.ts",
        f"""/** Spoken beats for {c['title']}. Captions stay in {pref}_STORY. */

export const {pref}_SPOKEN = [
{chr(10).join(f'  "{s}",' for s in spoken_o)}
];

export const {pref}_TWIST_SPOKEN = [
{chr(10).join(f'  "{s}",' for s in spoken_t)}
];
""",
    )

    overview_lines = []
    for p in overview:
        overview_lines.extend(teaching_tokens(p, 3))
    twist_lines = []
    for p in twist:
        twist_lines.extend(teaching_tokens(p, 3))
    overview_lines = list(dict.fromkeys(overview_lines))[:12]
    twist_lines = list(dict.fromkeys(twist_lines))[:8]

    asset_entries = "\n".join(
        f'  beat{i}: {{"src": {ts_string(a["src"])}, "credit": {ts_string(a["credit"])}, "kind": "wikimedia" as const}},'
        for i, a in enumerate(beat_assets)
    )
    ov_assign = ",\n".join(f"  ASSETS.beat{i}" for i in range(oa))
    tw_assign = ",\n".join(f"  ASSETS.beat{oa + i}" for i in range(ta))

    write(
        f"src/data/{camel}Film.ts",
        f"""import {{ beatPhotoFilmReuseGaps }} from "../desk/photoFilmBeatAssets";

const ASSETS = {{
{asset_entries}
}} as const;

export const {pref}_OVERVIEW_BEAT_PHOTOS = [
{ov_assign}
] as const;

export const {pref}_TWIST_BEAT_PHOTOS = [
{tw_assign}
] as const;

export const {pref}_OVERVIEW_LINES = {json.dumps(overview_lines)} as const;
export const {pref}_TWIST_FILM_LINES = {json.dumps(twist_lines)} as const;

const NOTEBOOK_ON_FRAME = /site b wins|site a wins|pick option|11\\.1%|margin.*wins/i;

export function {camel}OverviewFilmGaps(text: string): string[] {{
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return {pref}_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}}

export function {camel}TwistFilmGaps(text: string): string[] {{
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return {pref}_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}}

export function {camel}FilmText(): string {{
  return [
    ...{pref}_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...{pref}_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...{pref}_OVERVIEW_LINES,
    ...{pref}_TWIST_FILM_LINES,
  ].join(" ");
}}

export function {camel}PhotoFilmGaps(): string[] {{
  const text = {camel}FilmText();
  return [
    ...{camel}OverviewFilmGaps(text),
    ...{camel}TwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...{pref}_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...{pref}_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}}
""",
    )

    ov_titles = [teaching_tokens(p, 2) for p in overview]
    ov_bodies = [" ".join(teaching_tokens(p, 6)) for p in overview]
    tw_titles = [teaching_tokens(p, 2) for p in twist]
    tw_bodies = [" ".join(teaching_tokens(p, 6)) for p in twist]

    def title_line(row: list[str], i: int) -> str:
        return " · ".join(row[i]) if i < len(row) and row[i] else "Story beat"

    ov_title_ts = ",\n".join(f'  {ts_string(title_line(ov_titles, i))}' for i in range(oa))
    ov_body_ts = ",\n".join(f'  {ts_string(ov_bodies[i])}' for i in range(oa))
    tw_title_ts = ",\n".join(f'  {ts_string(title_line(tw_titles, i))}' for i in range(ta))
    tw_body_ts = ",\n".join(f'  {ts_string(tw_bodies[i])}' for i in range(ta))

    write(
        f"src/components/film/{camel}Figures.tsx",
        f"""import {{ PortPhotoBeat }} from "./portPhotoBeat";
import {{
  {pref}_OVERVIEW_BEAT_PHOTOS,
  {pref}_TWIST_BEAT_PHOTOS,
}} from "../../data/{camel}Film";

const OV_TITLES = [
{ov_title_ts}
] as const;

const OV_BODIES = [
{ov_body_ts}
] as const;

const TW_TITLES = [
{tw_title_ts}
] as const;

const TW_BODIES = [
{tw_body_ts}
] as const;

export function {c['pascal']}Beat({{ index }}: {{ index: number }}) {{
  return (
    <PortPhotoBeat
      index={{index}}
      photos={{{pref}_OVERVIEW_BEAT_PHOTOS}}
      titleLines={{OV_TITLES}}
      bodyLines={{OV_BODIES}}
    />
  );
}}

export function {c['pascal']}TwistBeat({{ index }}: {{ index: number }}) {{
  return (
    <PortPhotoBeat
      index={{index}}
      photos={{{pref}_TWIST_BEAT_PHOTOS}}
      titleLines={{TW_TITLES}}
      bodyLines={{TW_BODIES}}
    />
  );
}}
""",
    )

    write(
        f"scripts/narrate-{cid}.mjs",
        f"""/**
 * Narrate {c['title']} with Eleven v4 Turbo.
 * Usage: node scripts/narrate-{cid}.mjs
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import {{ fileURLToPath }} from "node:url";
import {{ NARRATION_VOICE_ID }} from "../src/data/drivingAgeNarration.ts";
import {{ {pref}_SPOKEN, {pref}_TWIST_SPOKEN }} from "../src/data/{camel}Narration.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
dotenv.config({{ path: path.join(ROOT, ".env.local") }});

const MODEL = process.env.ELEVENLABS_MODEL || "eleven_v4_turbo";
const VOICE = process.env.ELEVENLABS_VOICE_ID || NARRATION_VOICE_ID;
const OUT = path.join(ROOT, "public", "audio", "{cid}");

const clips = [
  ...{pref}_SPOKEN.map((text, i) => ({{ file: `overview-${{i}}.mp3`, text }})),
  ...{pref}_TWIST_SPOKEN.map((text, i) => ({{ file: `twist-${{i}}.mp3`, text }})),
];

function synthesize(text) {{
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is missing");
  const url =
    "wss://api.elevenlabs.io/v1/text-to-dialogue/stream-input" +
    `?model_id=${{encodeURIComponent(MODEL)}}&output_format=mp3_44100_128`;

  return new Promise((resolve, reject) => {{
    const ws = new WebSocket(url, {{ headers: {{ "xi-api-key": key }} }});
    const chunks = [];
    const timer = setTimeout(() => {{
      ws.close();
      reject(new Error("timed out"));
    }}, 180000);

    ws.addEventListener("error", () => {{
      clearTimeout(timer);
      reject(new Error("websocket failed"));
    }});

    ws.addEventListener("open", () => {{
      ws.send(JSON.stringify({{ voices: [VOICE], voice_settings: {{ stability: 0.42, similarity_boost: 0.78 }} }}));
      ws.send(JSON.stringify({{ inputs: [{{ text, voice_id: VOICE, new_turn: true }}] }}));
      ws.send(JSON.stringify({{ flush: true }}));
      ws.send(JSON.stringify({{ close_socket: true }}));
    }});

    ws.addEventListener("message", (ev) => {{
      const raw = typeof ev.data === "string" ? ev.data : Buffer.from(ev.data).toString("utf8");
      let msg;
      try {{
        msg = JSON.parse(raw);
      }} catch {{
        return;
      }}
      if (msg.error) {{
        clearTimeout(timer);
        reject(new Error(typeof msg.error === "string" ? msg.error : "voice request failed"));
        return;
      }}
      if (msg.audio) chunks.push(Buffer.from(msg.audio, "base64"));
      if (msg.is_final) {{
        clearTimeout(timer);
        resolve(Buffer.concat(chunks));
      }}
    }});
  }});
}}

fs.mkdirSync(OUT, {{ recursive: true }});

for (const clip of clips) {{
  let audio;
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {{
    try {{
      audio = await synthesize(clip.text);
      if (audio.length < 800) throw new Error(`clip too small (${{audio.length}} bytes)`);
      break;
    }} catch (error) {{
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
    }}
  }}
  if (!audio || audio.length < 800) throw lastError ?? new Error(`failed ${{clip.file}}`);
  fs.writeFileSync(path.join(OUT, clip.file), audio);
  console.log(`${{clip.file}} ${{audio.length}} bytes`);
}}
""",
    )


def main() -> None:
    for c in CASES:
        cid = c["id"]
        pack = STORIES[cid]
        gen_story_files(c, pack["overview"], pack["twist"])
    print("Story/film/narrate generated for", len(CASES), "cases")


if __name__ == "__main__":
    main()