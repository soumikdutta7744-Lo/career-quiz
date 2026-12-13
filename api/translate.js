export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const texts = Array.isArray(body.texts) ? body.texts.slice(0, 10) : [];
    if (!texts.length) {
      return res.status(400).json({ error: "No texts provided" });
    }

    async function translateOne(str) {
      const q = String(str || "").trim();
      if (!q) return "";
      // Primary: Google Translate free server-side endpoint
      try {
        const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q=" + encodeURIComponent(q);
        const r = await fetch(url, {
          headers: { "User-Agent": "Mozilla/5.0" }
        });
        if (r.ok) {
          const data = await r.json();
          if (Array.isArray(data) && Array.isArray(data[0])) {
            const out = data[0].map((seg) => seg[0] || "").join("").trim();
            if (out) return out;
          }
        }
      } catch (e) {}

      // Fallback: MyMemory API server-side
      try {
        const url2 = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q) + "&langpair=en|bn";
        const r2 = await fetch(url2);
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
