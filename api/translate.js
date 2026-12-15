// Vercel Serverless Function: /api/translate
// Hardened V100: Server-side IP Rate Limiter + CORS Lock + Payload Cap + Fetch Timeout
const MINUTE_LIMIT = 30;
const HOUR_LIMIT = 240;
const MAX_TEXTS = 10;
const MAX_CHAR_PER_TEXT = 500;
const ALLOWED_ORIGINS = new Set([
  "https://bongoquiz-gk.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

const ipBuckets = new Map();

function applyCorsAndSecurityHeaders(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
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

function checkRateLimit(ip) {
  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;
  const oneMinAgo = now - 60 * 1000;

  let stamps = ipBuckets.get(ip) || [];
  stamps = stamps.filter((t) => t > oneHourAgo);

  const lastMin = stamps.filter((t) => t > oneMinAgo).length;
  if (lastMin >= MINUTE_LIMIT) {
    ipBuckets.set(ip, stamps);
    return { allowed: false, reason: "Too many translation requests. Please wait a moment." };
  }
  if (stamps.length >= HOUR_LIMIT) {
    ipBuckets.set(ip, stamps);
    return { allowed: false, reason: "Hourly translation limit reached. Please try again later." };
  }

  stamps.push(now);
  ipBuckets.set(ip, stamps);
  if (ipBuckets.size > 2000) ipBuckets.clear();
  return { allowed: true };
}

async function fetchWithTimeout(url, opts, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || 6500);
  try {
    return await fetch(url, Object.assign({}, opts, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  applyCorsAndSecurityHeaders(req, res);

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rl = checkRateLimit(getClientIp(req));
  if (!rl.allowed) {
    return res.status(429).json({ error: rl.reason, rateLimited: true });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  try {
    const texts = Array.isArray(body.texts) ? body.texts.slice(0, MAX_TEXTS) : [];
    if (!texts.length) {
      return res.status(400).json({ error: "No texts provided" });
    }

    async function translateOne(str) {
      const q = String(str || "").trim().slice(0, MAX_CHAR_PER_TEXT);
      if (!q) return "";

      try {
        const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q=" + encodeURIComponent(q);
        const r = await fetchWithTimeout(url, { headers: { "User-Agent": "Mozilla/5.0" } }, 6500);
        if (r.ok) {
          const data = await r.json();
          if (Array.isArray(data) && Array.isArray(data[0])) {
            const out = data[0].map((seg) => seg[0] || "").join("").trim();
            if (out) return out;
          }
        }
      } catch (e) {}

      try {
        const url2 = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q) + "&langpair=en|bn";
        const r2 = await fetchWithTimeout(url2, {}, 6500);
        if (r2.ok) {
          const d2 = await r2.json();
          const out2 = d2 && d2.responseData && d2.responseData.translatedText;
          if (out2) return out2;
        }
      } catch (e) {}

      return q;
    }

    const translated = await Promise.all(texts.map(translateOne));
    return res.status(200).json({ ok: true, translated });
  } catch (err) {
    return res.status(500).json({ error: "Translation failed" });
  }
}
