import crypto from "crypto";

// Server-side Token Bucket Rate Limiter (5 tokens max, 1 token refilled every 6 mins = 30 min full cooldown)
const MAX_TOKENS = 5;
const REFILL_MS = 6 * 60 * 1000;
const buckets = new Map();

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
  return { allowed: true, remaining: b.tokens };
}

function signToken(payload, secret) {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || !token.includes(".")) return null;
  const [data, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", secret).update(data).digest("base64url");
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf-8"));
    if (parsed.exp && Date.now() < parsed.exp && parsed.role === "admin") return parsed;
  } catch (e) {}
  return null;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const secret = process.env.ADMIN_PASSWORD || process.env.TEACHER_PASSWORD || "";
  if (!secret) {
    return res.status(503).json({
      error: "ADMIN_PASSWORD not set in Vercel Environment Variables."
    });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  const action = String(body.action || "login");

  if (action === "verify") {
    const verified = verifyToken(body.token, secret);
    if (!verified) return res.status(401).json({ ok: false, error: "Invalid or expired session" });
    return res.status(200).json({ ok: true, role: "admin" });
  }

  // Strict server-side IP rate limiting (Token Bucket)
  const ip = (req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  const limit = consumeToken(ip);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many attempts. Try again in ${limit.waitMin} minute(s).`
    });
  }

  // Whitelist ONLY password (prevents Mass Assignment!)
  const password = String(body.password || "");
  if (!password || password !== secret) {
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
