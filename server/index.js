import dotenv from "dotenv";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import app from "./app.js";
import { coachLabel } from "./coach.js";
import { ensureSchema } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(ROOT, ".env.local") });
dotenv.config({ path: path.join(ROOT, ".env") });

/** Single dev/prod listen port — API + SPA on the same origin. */
const PORT = Number(process.env.PORT || 5173);

async function attachFrontend() {
  const dist = path.join(ROOT, "dist");
  const useBuilt = process.env.NODE_ENV === "production" || process.env.SERVE_STATIC === "1";

  if (useBuilt && fs.existsSync(path.join(dist, "index.html"))) {
    app.use(express.static(dist));
    app.get(/^(?!\/api).*/, (req, res) => {
      if (req.path.startsWith("/audio/")) {
        res.status(404).type("text/plain").send("Not found");
        return;
      }
      res.sendFile(path.join(dist, "index.html"));
    });
    return "static";
  }

  const { createServer } = await import("vite");
  const vite = await createServer({
    configFile: path.join(ROOT, "vite.config.ts"),
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
  return "vite";
}

async function boot() {
  try {
    if (process.env.DATABASE_URL) await ensureSchema();
  } catch (e) {
    console.error("DB schema:", e instanceof Error ? e.message : e);
  }

  const frontend = await attachFrontend();
  app.listen(PORT, "127.0.0.1", () => {
    console.log(`Math Builder http://127.0.0.1:${PORT} (${frontend} + api)`);
    console.log(`Coach: ${coachLabel()}`);
    console.log(`DB: ${process.env.DATABASE_URL ? "Neon" : "missing"}`);
    console.log(`Clerk: ${process.env.CLERK_SECRET_KEY ? "configured" : "missing"}`);
  });
}

boot();