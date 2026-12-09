/**
 * Narrate A Coach's Dilemma with Eleven v4 Turbo.
 * Usage: node scripts/narrate-coach.mjs
 * The key stays in .env.local. Audio lands in public/audio/a-coachs-dilemma/.
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NARRATION_VOICE_ID } from "../src/data/drivingAgeNarration.ts";
import { COACH_SPOKEN, COACH_TWIST_SPOKEN } from "../src/data/coachNarration.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
dotenv.config({ path: path.join(ROOT, ".env.local") });

const MODEL = process.env.ELEVENLABS_MODEL || "eleven_v4_turbo";
const VOICE = process.env.ELEVENLABS_VOICE_ID || NARRATION_VOICE_ID;
const OUT = path.join(ROOT, "public", "audio", "a-coachs-dilemma");

const clips = [
  ...COACH_SPOKEN.map((text, i) => ({ file: `overview-${i}.mp3`, text })),
  ...COACH_TWIST_SPOKEN.map((text, i) => ({ file: `twist-${i}.mp3`, text })),
];
const only = process.argv.slice(2);

function synthesize(text) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is missing");
  const url =
    "wss://api.elevenlabs.io/v1/text-to-dialogue/stream-input" +
    `?model_id=${encodeURIComponent(MODEL)}&output_format=mp3_44100_128`;

  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url, { headers: { "xi-api-key": key } });
    const chunks = [];
    const timer = setTimeout(() => {
      ws.close();
      reject(new Error("timed out"));
    }, 90000);

    ws.addEventListener("error", () => {
      clearTimeout(timer);
      reject(new Error("websocket failed"));
    });

    ws.addEventListener("open", () => {
      ws.send(JSON.stringify({ voices: [VOICE], voice_settings: { stability: 0.42, similarity_boost: 0.78 } }));
      ws.send(JSON.stringify({ inputs: [{ text, voice_id: VOICE, new_turn: true }] }));
      ws.send(JSON.stringify({ flush: true }));
      ws.send(JSON.stringify({ close_socket: true }));
    });

    ws.addEventListener("message", (ev) => {
      const raw = typeof ev.data === "string" ? ev.data : Buffer.from(ev.data).toString("utf8");
      let msg;
      try {
        msg = JSON.parse(raw);
      } catch {
        return;
      }
      if (msg.error) {
        clearTimeout(timer);
        reject(new Error(typeof msg.error === "string" ? msg.error : "voice request failed"));
        return;
      }
      if (msg.audio) chunks.push(Buffer.from(msg.audio, "base64"));
      if (msg.is_final) {
        clearTimeout(timer);
        resolve(Buffer.concat(chunks));
      }
    });
  });
}

fs.mkdirSync(OUT, { recursive: true });

for (const clip of clips) {
  if (only.length && !only.includes(clip.file)) continue;
  let audio;
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      audio = await synthesize(clip.text);
      if (audio.length < 800) throw new Error(`clip too small (${audio.length} bytes)`);
      break;
    } catch (error) {
      lastError = error;
      console.error(`${clip.file} attempt ${attempt} failed`);
      await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
    }
  }
  if (!audio || audio.length < 800) {
    throw lastError instanceof Error ? lastError : new Error(`failed ${clip.file}`);
  }
  fs.writeFileSync(path.join(OUT, clip.file), audio);
  console.log(`${clip.file} ${audio.length} bytes`);
}
