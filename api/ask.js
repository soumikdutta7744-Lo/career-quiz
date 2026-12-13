// Vercel Serverless Function: /api/ask
// Extreme Security: Sliding-window IP rate limiting + input sanitization + security headers.
const MINUTE_LIMIT = 12;      // Max 12 AI questions per minute per IP
const HOUR_LIMIT = 60;        // Max 60 AI questions per hour per IP
const MAX_Q_LENGTH = 260;     // Prevent huge prompt abuse

const ipBuckets = new Map();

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

  let timestamps = ipBuckets.get(ip) || [];
  timestamps = timestamps.filter((t) => t > oneHourAgo);

  const lastMinCount = timestamps.filter((t) => t > oneMinAgo).length;
  if (lastMinCount >= MINUTE_LIMIT) {
    ipBuckets.set(ip, timestamps);
    return { allowed: false, reason: "Too many questions too fast. Please wait 30 seconds and try again." };
  }
  if (timestamps.length >= HOUR_LIMIT) {
    ipBuckets.set(ip, timestamps);
    return { allowed: false, reason: "Hourly AI limit reached. Please try again after some time." };
  }

  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  // Prevent unbounded memory growth
  if (ipBuckets.size > 2000) ipBuckets.clear();
  return { allowed: true };
}

export default async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return res.status(429).json({ error: rl.reason, rateLimited: true });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "API key not configured" });
  }

  const rawQ = req.body?.question;
  if (!rawQ || typeof rawQ !== "string") {
    return res.status(400).json({ error: "Invalid question" });
  }

  const question = rawQ.replace(/[<>]/g, "").trim().slice(0, MAX_Q_LENGTH);
  if (question.length < 2) {
    return res.status(400).json({ error: "Question too short" });
  }

  const systemPrompt =
    "You are BongoQuiz AI, a concise educational assistant for a West Bengal & Indian College GK Quiz website. " +
    "You MUST ONLY answer questions about: (1) BongoQuiz website features (24-hour session, 20+ college departments, anti-repeat quiz, login/logout), " +
    "(2) West Bengal GK (districts, rivers, nature, culture, history), (3) India GK (constitution, states, capitals, history, geography, science, economy), " +
    "and (4) academic subjects (Arts, Science, Commerce, Computer Science, etc.). " +
    "If the user asks ANYTHING outside these topics (such as movies, gossip, cooking recipes, personal advice, etc.), " +
    "reply ONLY with: ⚠️ <strong>Not Valid Question:</strong> I am BongoQuiz AI. I can only answer questions related to this website, West Bengal GK, India GK, and college subjects. " +
    "Keep valid answers under 3 short sentences in simple English.";

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nUser Question: ${question}` }] }]
      })
    });

    if (!response.ok) {
      return res.status(502).json({ error: "Gemini API error" });
    }

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const safeAnswer = answer.replace(/<script[^>]*>.*?<\/script>/gi, "").replace(/\n/g, "<br>");
    return res.status(200).json({ answer: safeAnswer });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}
