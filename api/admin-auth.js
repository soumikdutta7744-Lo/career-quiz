import crypto from "crypto";

// Server-side Token Bucket Rate Limiter (5 tokens max, 1 token refilled every 6 mins = 30 min full cooldown)
const MAX_TOKENS = 5;
const REFILL_MS = 6 * 60 * 1000;
const ALLOWED_ORIGINS = new Set([
  "https://bongoquiz-gk.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);
const buckets = new Map();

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

function sha256Buf(str) {
  return crypto.createHash("sha256").update(String(str || ""), "utf8").digest();
}

function timingSafeStrEqual(a, b) {
  return crypto.timingSafeEqual(sha256Buf(a), sha256Buf(b));
}

function consumeToken(key) {
  const now = Date.now();
  let b = buckets.get(key);
  if (!b) {
    b = { tokens: MAX_TOKENS, last: now };
  } else {
    const elapsed = now - b.last;
    const refill = Math.floor(elapsed / REFILL_MS);
    if (refill > 0) {
      b.tokens = Math.min(MAX_TOKENS, b.tokens + refill);
      b.last = now;
    }
  }
  if (b.tokens <= 0) {
    const waitMin = Math.max(1, Math.ceil((REFILL_MS - (now - b.last)) / 60000));
    buckets.set(key, b);
    return { allowed: false, waitMin };
  }
  b.tokens -= 1;
  b.last = now;
  buckets.set(key, b);
  if (buckets.size > 2000) buckets.clear();
  return { allowed: true, remaining: b.tokens };
}

function signToken(payload, secret) {
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto.createHmac("sha256", secret).update(data).digest("base64url");
  if (!timingSafeStrEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (parsed && parsed.exp && Date.now() < parsed.exp && parsed.role === "admin") return parsed;
  } catch (e) {}
  return null;
}

export default async function handler(req, res) {
  applyCorsAndSecurityHeaders(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  // Strictly use ADMIN_PASSWORD only (no cross-role fallback)
  const secret = (process.env.ADMIN_PASSWORD || "").trim();
  if (!secret) {
    return res.status(503).json({
      error: "ADMIN_PASSWORD not set in Vercel Environment Variables."
    });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  const action = String(body.action || "login");

  if (action === "verify") {
    const verified = verifyToken(body.token, secret);
    if (!verified) return res.status(401).json({ ok: false, error: "Invalid or expired session" });
    return res.status(200).json({ ok: true, role: "admin" });
  }

  // Strict server-side IP rate limiting (Token Bucket)
  const fwd = req.headers["x-forwarded-for"];
  const ip = typeof fwd === "string" && fwd.length > 0 ? fwd.split(",")[0].trim() : (req.socket?.remoteAddress || "unknown");
  const limit = consumeToken(ip);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many attempts. Try again in ${limit.waitMin} minute(s).`
    });
  }

  // Whitelist ONLY password + constant-time SHA-256 comparison
  const password = String(body.password || "");
  if (!password || !timingSafeStrEqual(password, secret)) {
    return res.status(401).json({
      error: `Wrong password. Remaining attempts: ${limit.remaining}`
    });
  }

  // Reset bucket on valid login
  buckets.delete(ip);
  const token = signToken(
    { role: "admin", iat: Date.now(), exp: Date.now() + 12 * 60 * 60 * 1000 },
    secret
  );
  return res.status(200).json({ ok: true, token });
}
