/**
 * Narrate Navigation with Eleven v4 Turbo.
 * Usage: node scripts/narrate-navigation.mjs
 * Audio lands in public/audio/navigation/.
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NARRATION_VOICE_ID } from "../src/data/drivingAgeNarration.ts";
import { NAVIGATION_SPOKEN, NAVIGATION_TWIST_SPOKEN } from "../src/data/navigationNarration.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
dotenv.config({ path: path.join(ROOT, ".env.local") });

const MODEL = process.env.ELEVENLABS_MODEL || "eleven_v4_turbo";
const VOICE = process.env.ELEVENLABS_VOICE_ID || NARRATION_VOICE_ID;
const OUT = path.join(ROOT, "public", "audio", "navigation");

const clips = [
  ...NAVIGATION_SPOKEN.map((text, i) => ({ file: `overview-${i}.mp3`, text })),
  ...NAVIGATION_TWIST_SPOKEN.map((text, i) => ({ file: `twist-${i}.mp3`, text })),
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
    }, 300000);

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

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const todo = only.length ? clips.filter((c) => only.includes(c.file)) : clips;
  for (const clip of todo) {
    const dest = path.join(OUT, clip.file);
    process.stdout.write(`writing ${clip.file}… `);
    const buf = await synthesize(clip.text);
    fs.writeFileSync(dest, buf);
    console.log(buf.length);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});