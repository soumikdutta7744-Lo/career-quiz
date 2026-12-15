// Vercel Serverless Function: /api/admin-config
// V100 Server-Side RBAC Proxy for Firebase Realtime Database (site_config & activity_logs)
// Works seamlessly BEFORE and AFTER adding FIREBASE_DB_SECRET in Vercel Environment Variables.
import crypto from "crypto";

const FIREBASE_BASE = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app";
const ALLOWED_ORIGINS = new Set([
  "https://bongoquiz-gk.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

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

function verifyAdminToken(token) {
  const secret = (process.env.ADMIN_PASSWORD || "").trim();
  if (!secret || !token || typeof token !== "string" || !token.includes(".")) return null;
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

function verifyTeacherToken(token) {
  const raw = (process.env.TEACHER_TOKEN_SECRET || process.env.TEACHER_PASSCODE || "").trim();
  if (!raw || !token || typeof token !== "string" || !token.includes(".")) return null;
  const signingSecret = crypto.createHash("sha256").update(raw, "utf8").digest("hex");
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expected = crypto.createHmac("sha256", signingSecret).update(payloadB64).digest("base64url");
  if (!timingSafeStrEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (parsed && parsed.name && parsed.expiresAt && Date.now() < parsed.expiresAt && parsed.role === "teacher") {
      return parsed;
    }
  } catch (e) {}
  return null;
}

function cleanText(val, maxLen) {
  let s = String(val || "")
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, "")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/javascript\s*:/gi, "")
    .replace(/\bon[a-z]+\s*=/gi, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  const lim = maxLen || 400;
  return s.length > lim ? s.slice(0, lim) : s;
}

function sanitizeNotices(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, 30).map((n) => ({
    id: cleanText(n && n.id ? n.id : ("n_" + Date.now()), 60),
    text: cleanText(n && n.text, 400),
    author: cleanText(n && n.author ? n.author : "Admin", 40),
    createdAt: Number(n && n.createdAt) || Date.now()
  })).filter((n) => n.text.length > 0);
}

function sanitizeModeration(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
  const out = {};
  for (const [k, r] of Object.entries(obj).slice(0, 200)) {
    if (!r || typeof r !== "object" || k === "__proto__" || k === "constructor" || k === "prototype") continue;
    const safeKey = String(k).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80);
    if (!safeKey) continue;
    const status = ["kicked", "suspended", "blocked"].includes(r.status) ? r.status : "kicked";
    out[safeKey] = {
      name: cleanText(r.name || "Unknown", 60),
      role: r.role === "teacher" ? "teacher" : "student",
      deviceId: cleanText(r.deviceId || "", 60),
      status,
      until: Number(r.until) || 0,
      kickedAt: Number(r.kickedAt) || 0,
      reason: cleanText(r.reason || "", 300),
      updatedAt: Number(r.updatedAt) || Date.now()
    };
  }
  return out;
}

function firebaseUrl(pathSuffix) {
  const dbSecret = (process.env.FIREBASE_DB_SECRET || process.env.FIREBASE_DATABASE_SECRET || "").trim();
  const base = `${FIREBASE_BASE}/${pathSuffix}`;
  return dbSecret ? `${base}?auth=${encodeURIComponent(dbSecret)}` : base;
}

function extractBearerToken(req, body) {
  const auth = req.headers.authorization || "";
  if (typeof auth === "string" && auth.startsWith("Bearer ")) {
    return auth.slice(7).trim();
  }
  return String((body && body.token) || "").trim();
}

export default async function handler(req, res) {
  applyCorsAndSecurityHeaders(req, res);

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  const action = String(body.action || "");
  const token = extractBearerToken(req, body);

  // [1] TEACHER ACTION: Publish Student Notice (requires valid Teacher token AND Admin permission enabled)
  if (action === "teacher_notice") {
    const teacher = verifyTeacherToken(token);
    if (!teacher) {
      return res.status(401).json({ error: "Invalid or expired teacher session. Please sign in again." });
    }
    const noticeText = cleanText(body.text, 400);
    if (!noticeText) {
      return res.status(400).json({ error: "Notice text is required." });
    }
    try {
      const curRes = await fetch(firebaseUrl("site_config.json"));
      const cur = (curRes.ok ? await curRes.json() : {}) || {};
      if (cur.allowTeacherNotices !== true) {
        return res.status(403).json({ error: "Notice posting for Teachers is currently paused by Admin." });
      }
      const list = sanitizeNotices(cur.notices);
      list.unshift({
        id: "t_" + Date.now(),
        text: noticeText,
        author: "Teacher",
        createdAt: Date.now()
      });
      const updated = Object.assign({}, cur, {
        bannerOn: true,
        bannerText: noticeText,
        notices: list.slice(0, 30),
        updatedAt: Date.now()
      });
      const putRes = await fetch(firebaseUrl("site_config.json"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      if (!putRes.ok) {
        return res.status(502).json({ error: "Database write rejected (check FIREBASE_DB_SECRET / Rules)." });
      }
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ error: "Server error publishing notice." });
    }
  }

  // [2] ALL OTHER ACTIONS STRICTLY REQUIRE ADMIN TOKEN (RBAC)
  const admin = verifyAdminToken(token);
  if (!admin) {
    return res.status(401).json({ error: "Unauthorized. Please sign in to Admin Panel again." });
  }

  if (action === "save_config") {
    const c = body.config && typeof body.config === "object" ? body.config : {};
    const safePayload = {
      maintenance: !!c.maintenance,
      maintenanceMsg: cleanText(c.maintenanceMsg, 400) || "BongoQuiz-Gk is currently under scheduled maintenance. We will be back shortly!",
      maintenanceUntil: Math.max(0, Number(c.maintenanceUntil) || 0),
      disableBattle: !!c.disableBattle,
      disableAI: !!c.disableAI,
      bannerOn: !!c.bannerOn,
      allowTeacherNotices: c.allowTeacherNotices !== false,
      bannerText: cleanText(c.bannerText, 400),
      notices: sanitizeNotices(c.notices),
      moderation: sanitizeModeration(c.moderation),
      updatedAt: Date.now()
    };
    try {
      const r = await fetch(firebaseUrl("site_config.json"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(safePayload)
      });
      if (!r.ok) {
        return res.status(502).json({ error: "Firebase write failed (check FIREBASE_DB_SECRET in Vercel)." });
      }
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ error: "Network error saving config." });
    }
  }

  if (action === "save_moderation") {
    const safeMod = sanitizeModeration(body.moderation);
    try {
      const r = await fetch(firebaseUrl("site_config/moderation.json"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(safeMod)
      });
      if (!r.ok) {
        return res.status(502).json({ error: "Firebase write failed (check FIREBASE_DB_SECRET in Vercel)." });
      }
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ error: "Network error saving moderation." });
    }
  }

  if (action === "get_logs") {
    try {
      const r = await fetch(firebaseUrl("activity_logs.json"));
      if (!r.ok) {
        return res.status(502).json({ error: "Could not read activity_logs (check FIREBASE_DB_SECRET in Vercel)." });
      }
      const logs = (await r.json()) || {};
      return res.status(200).json({ ok: true, logs });
    } catch (e) {
      return res.status(500).json({ error: "Network error reading logs." });
    }
  }

  return res.status(400).json({ error: "Unknown action" });
}
