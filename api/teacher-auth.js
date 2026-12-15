// Vercel Serverless Function: /api/teacher-auth
// Hardened V100: Zero hardcoded fallback passcodes, constant-time hash verify, XSS name sanitization, CORS lock.
import crypto from "crypto";

const SESSION_DURATION_MS = 48 * 60 * 60 * 1000; // 48 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const ALLOWED_ORIGINS = new Set([
  "https://bongoquiz-gk.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

const failedAttempts = new Map();

function applyCorsAndSecurityHeaders(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");
}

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
  const raw = (process.env.TEACHER_TOKEN_SECRET || process.env.TEACHER_PASSCODE || "").trim();
  if (!raw) return "";
  return crypto.createHash("sha256").update(raw, "utf8").digest("hex");
}

function signToken(payloadObj, signingSecret) {
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", signingSecret).update(payloadB64).digest("base64url");
  return `${payloadB64}.${sig}`;
}

function verifyToken(token, signingSecret) {
  if (!token || typeof token !== "string" || !token.includes(".") || !signingSecret) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", signingSecret).update(payloadB64).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const data = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (!data || !data.name || !data.expiresAt || Date.now() >= data.expiresAt || data.role !== "teacher") {
      return null;
    }
    return data;
  } catch (e) {
    return null;
  }
}

export default async function handler(req, res) {
  applyCorsAndSecurityHeaders(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const expectedPasscode = (process.env.TEACHER_PASSCODE || "").trim();
  const signingSecret = getSigningSecret();
  if (!expectedPasscode || !signingSecret) {
    return res.status(503).json({
      ok: false,
      error: "TEACHER_PASSCODE not configured in Vercel Environment Variables."
    });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
  }

  const action = String(body.action || "login");

  // [1] VERIFY EXISTING SIGNED TOKEN
  if (action === "verify") {
    const decoded = verifyToken(body.token, signingSecret);
    if (!decoded) {
      return res.status(401).json({ ok: false, error: "Invalid or expired session" });
    }
    return res.status(200).json({ ok: true, session: decoded });
  }

  // [2] LOGIN WITH BRUTE-FORCE PROTECTION & CONSTANT-TIME HASH COMPARE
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

  const name = String(body.name || "")
    .replace(/[<>]/g, "")
    .replace(/javascript\s*:/gi, "")
    .trim()
    .replace(/\s+/g, " ");
  const passcode = String(body.passcode || "").trim();

  if (name.length < 3 || name.length > 45 || !passcode) {
    return res.status(400).json({ ok: false, error: "Valid name (3–45 chars) and passcode are required." });
  }

  const isMatch = crypto.timingSafeEqual(sha256Buf(passcode), sha256Buf(expectedPasscode));

  if (!isMatch) {
    if (!rec || now - rec.firstAt >= LOCKOUT_WINDOW_MS) {
      failedAttempts.set(ip, { count: 1, firstAt: now });
    } else {
      rec.count += 1;
      failedAttempts.set(ip, rec);
    }
    if (failedAttempts.size > 2000) failedAttempts.clear();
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
  const token = signToken(sessionPayload, signingSecret);

  return res.status(200).json({
    ok: true,
    token,
    session: sessionPayload
  });
}
