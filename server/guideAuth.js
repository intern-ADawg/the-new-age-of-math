/** Guide role: GUIDE_USER_IDS, GUIDE_EMAILS, or publicMetadata.role === 'guide'. Heroes stay on /home. */

function guideIdAllowlist() {
  return (process.env.GUIDE_USER_IDS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function guideEmailAllowlist() {
  return (process.env.GUIDE_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function isGuideUserId(userId, authPayload) {
  if (!userId) return false;
  if (guideIdAllowlist().includes(userId)) return true;
  const meta = authPayload?.public_metadata || authPayload?.publicMetadata;
  if (meta && typeof meta === "object") {
    if (meta.role === "guide" || meta.role === "guide_and_hero") return true;
  }
  return false;
}

export function isGuideEmail(email) {
  if (!email) return false;
  const normalized = String(email).trim().toLowerCase();
  return guideEmailAllowlist().includes(normalized);
}

export function isGuide(userId, authPayload, email) {
  return isGuideUserId(userId, authPayload) || isGuideEmail(email);
}

export function requireGuide(req, res, next) {
  if (!req.userId) {
    res.status(401).json({ error: "Sign in required" });
    return;
  }
  if (isGuide(req.userId, req.auth, req.userEmail)) {
    next();
    return;
  }
  res.status(403).json({ error: "Guide access only" });
}