import { createClerkClient, verifyToken } from "@clerk/backend";
import { getLearnerEmail } from "./db.js";

let clerk = null;
function clerkClient() {
  if (!clerk && process.env.CLERK_SECRET_KEY) {
    clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
  }
  return clerk;
}

async function resolveUserEmail(userId, payload) {
  const fromToken =
    payload?.email ||
    payload?.primary_email_address ||
    payload?.primaryEmailAddress ||
    payload?.email_address;
  if (fromToken) return String(fromToken).trim().toLowerCase();
  const emails = payload?.email_addresses;
  if (Array.isArray(emails) && emails[0]) {
    const first = emails[0];
    const addr = typeof first === "string" ? first : first?.email_address || first?.emailAddress;
    if (addr) return String(addr).trim().toLowerCase();
  }
  try {
    const fromDb = await getLearnerEmail(userId);
    if (fromDb) return String(fromDb).trim().toLowerCase();
  } catch {
    /* Neon optional during first sign-in */
  }
  try {
    const client = clerkClient();
    if (client) {
      const user = await client.users.getUser(userId);
      const primary = user.emailAddresses?.find((e) => e.id === user.primaryEmailAddressId);
      if (primary?.emailAddress) return primary.emailAddress.trim().toLowerCase();
    }
  } catch {
    /* clerk lookup failed */
  }
  return null;
}

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!token) {
      res.status(401).json({ error: "Sign in required" });
      return;
    }
    if (!process.env.CLERK_SECRET_KEY) {
      res.status(500).json({ error: "CLERK_SECRET_KEY missing" });
      return;
    }
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
    });
    req.userId = payload.sub;
    req.auth = payload;
    req.userEmail = await resolveUserEmail(payload.sub, payload);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired session" });
  }
}
