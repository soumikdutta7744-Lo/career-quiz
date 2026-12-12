// Vercel Serverless Function: /api/ask
// Optional: Add GEMINI_API_KEY in Vercel -> Settings -> Environment Variables to enable live Gemini AI!
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "API key not configured" });
  }

  const { question } = req.body || {};
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Invalid question" });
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
    return res.status(200).json({ answer: answer.replace(/\n/g, "<br>") });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}
