// Vercel Serverless Function: /api/teacher-auth
// Extreme Security: Passcode never exists in frontend HTML/JS.
// Set TEACHER_PASSCODE and TEACHER_TOKEN_SECRET in Vercel -> Settings -> Environment Variables.
import crypto from "crypto";

const SESSION_DURATION_MS = 48 * 60 * 60 * 1000; // 48 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// In-memory brute-force tracker per IP (per serverless instance)
const failedAttempts = new Map();

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) {
    return fwd.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function sha256Buf(str) {
  return crypto.createHash("sha256").update(String(str || ""), "utf8").digest();
}

function getSigningSecret() {
  // Uses Vercel env secret if configured; otherwise derives deterministic server-only secret
  const base = process.env.TEACHER_TOKEN_SECRET || (process.env.TEACHER_PASSCODE || "BQ2026") + "::BQ_SERVER_VAULT_V33";
  return crypto.createHash("sha256").update(base, "utf8").digest("hex");
}

function signToken(payloadObj) {
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSigningSecret()).update(payloadB64).digest("base64url");
  return `${payloadB64}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", getSigningSecret()).update(payloadB64).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const data = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (!data || !data.name || !data.expiresAt || Date.now() >= data.expiresAt) {
      return null;
    }
    return data;
  } catch (e) {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = req.body || {};
  const action = body.action || "login";

  // 1) VERIFY EXISTING SIGNED TOKEN
  if (action === "verify") {
    const decoded = verifyToken(body.token);
    if (!decoded) {
      return res.status(401).json({ ok: false, error: "Invalid or expired session" });
    }
    return res.status(200).json({ ok: true, session: decoded });
  }

  // 2) LOGIN WITH BRUTE-FORCE PROTECTION & CONSTANT-TIME HASH COMPARE
  const ip = getClientIp(req);
  const now = Date.now();
  const rec = failedAttempts.get(ip);

  if (rec && now - rec.firstAt < LOCKOUT_WINDOW_MS && rec.count >= MAX_ATTEMPTS) {
    const waitMin = Math.ceil((LOCKOUT_WINDOW_MS - (now - rec.firstAt)) / 60000);
    return res.status(429).json({
      ok: false,
      error: `Too many wrong attempts. Locked for ${waitMin} min.`
    });
  }

  const name = String(body.name || "").trim().replace(/\s+/g, " ");
  const passcode = String(body.passcode || "").trim();

  if (name.length < 3 || name.length > 45 || !passcode) {
    return res.status(400).json({ ok: false, error: "Name and passcode are required." });
  }

  const expectedPasscode = (process.env.TEACHER_PASSCODE || "BQ2026").trim();
  const isMatch = crypto.timingSafeEqual(sha256Buf(passcode), sha256Buf(expectedPasscode));

  if (!isMatch) {
    if (!rec || now - rec.firstAt >= LOCKOUT_WINDOW_MS) {
      failedAttempts.set(ip, { count: 1, firstAt: now });
    } else {
      rec.count += 1;
      failedAttempts.set(ip, rec);
    }
    const left = Math.max(0, MAX_ATTEMPTS - (failedAttempts.get(ip)?.count || 1));
    return res.status(401).json({
      ok: false,
      error: left > 0
        ? `Incorrect Teacher Passcode. (${left} attempts left)`
        : "Too many wrong attempts. Locked for 15 minutes."
    });
  }

  // Clear failed attempts on valid login
  failedAttempts.delete(ip);

  const sessionPayload = {
    name,
    role: "teacher",
    loginAt: now,
    expiresAt: now + SESSION_DURATION_MS
  };
  const token = signToken(sessionPayload);

  return res.status(200).json({
    ok: true,
    token,
    session: sessionPayload
  });
}
