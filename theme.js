(function () {
  const THEME_KEY = "bq_theme_mode_v1"; // "auto" | "light" | "dark"
  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getSavedMode() {
    try {
      const m = localStorage.getItem(THEME_KEY);
      if (m === "light" || m === "dark" || m === "auto") return m;
    } catch (e) {}
    return "auto";
  }

  function resolveTheme(mode) {
    if (mode === "light" || mode === "dark") return mode;
    return mq && mq.matches ? "dark" : "light";
  }

  function applyTheme(mode) {
    const resolved = resolveTheme(mode);
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-mode", mode);
    const labelMap = { auto: "Auto", light: "Light", dark: "Dark" };
    document.querySelectorAll("[data-theme-label], #themeToggleLabel").forEach((el) => {
      el.textContent = labelMap[mode] || "Auto";
    });
  }

  function cycleTheme() {
    const order = ["auto", "light", "dark"];
    const cur = getSavedMode();
    const next = order[(order.indexOf(cur) + 1) % order.length];
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
    applyTheme(next);
  }

  applyTheme(getSavedMode());

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", () => {
      if (getSavedMode() === "auto") applyTheme("auto");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getSavedMode());
    document.querySelectorAll("#themeToggleBtn, [data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", cycleTheme);
    });
  });
})();

/* ==================== V60: TOP-PINNED BANNERS, REAL-TIME SYNC & TOPIC IMAGE FIX ==================== */
(function () {
  const isAdminPage = window.location.pathname.toLowerCase().includes("admin.html");
  const CONFIG_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/site_config.json";
  const BYPASS_KEY = "bq_admin_bypass_v1";
  let lastConfig = null;
  let lastConfigStr = "";
  let sseSource = null;

  function isAdminBypassActive() {
    try {
      return localStorage.getItem(BYPASS_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  // ---------- 1. FIXED TOP BAR STACK (NEVER APPEARS ON SIDE IN FLEX PAGES) ----------
  function getTopBarStack() {
    let stack = document.getElementById("bqTopBarStack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "bqTopBarStack";
      stack.style.cssText = [
        "position:fixed", "top:0", "left:0", "right:0", "width:100%",
        "z-index:99990", "display:flex", "flex-direction:column",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      document.body.appendChild(stack);
    }
    return stack;
  }

  function syncBodyTopOffset() {
    const stack = document.getElementById("bqTopBarStack");
    const h = stack ? stack.offsetHeight : 0;
    document.body.style.paddingTop = h > 0 ? h + "px" : "";
  }

  function setGlobalBanner(show, text) {
    const stack = getTopBarStack();
    let bar = document.getElementById("bqGlobalNotice");
    if (!show || !text) {
      if (bar) bar.remove();
      syncBodyTopOffset();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "bqGlobalNotice";
      bar.style.cssText = [
        "width:100%", "box-sizing:border-box",
        "background:#0F5132", "color:#ECFDF5",
        "border-bottom:2px solid #10B981",
        "padding:9px 16px", "text-align:center",
        "font-size:0.84rem", "font-weight:700", "letter-spacing:0.01em",
        "box-shadow:0 2px 10px rgba(0,0,0,0.18)"
      ].join(";");
      stack.appendChild(bar);
    }
    bar.textContent = text;
    syncBodyTopOffset();
  }

  function setOfflineBanner(isOffline) {
    const stack = getTopBarStack();
    let bar = document.getElementById("bqOfflineBanner");
    if (!isOffline) {
      if (bar) bar.remove();
      syncBodyTopOffset();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "bqOfflineBanner";
      bar.style.cssText = [
        "width:100%", "box-sizing:border-box",
        "background:#78350F", "color:#FEF3C7",
        "border-bottom:2px solid #D97706",
        "padding:7px 14px", "text-align:center",
        "font-size:0.78rem", "font-weight:700"
      ].join(";");
      bar.textContent = "Offline Mode: শুধু Solo প্র্যাকটিস কুইজ চালু আছে (Translate, AI, 1v1 Battle ও Exam-এর জন্য ইন্টারনেট অন করুন)";
      stack.appendChild(bar);
    }
    syncBodyTopOffset();
  }

  // ---------- 2. CLEAN SLATE + AMBER MAINTENANCE OVERLAY (NO AI PURPLE) ----------
  function showMaintenanceScreen(msg) {
    let ov = document.getElementById("bqMaintenanceOverlay");
    const safeMsg = String(msg || "BongoQuiz-Gk is currently being upgraded. Please check back in a few minutes.").replace(/</g, "&lt;");
    if (ov) {
      const p = ov.querySelector("p");
      if (p) p.textContent = safeMsg;
      return;
    }
    ov = document.createElement("div");
    ov.id = "bqMaintenanceOverlay";
    ov.style.cssText = [
      "position:fixed", "inset:0", "z-index:999999",
      "background:#0B1120", "color:#F8FAFC",
      "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
      "padding:24px", "text-align:center",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");
    ov.innerHTML = `
      <div style="max-width:420px;width:100%;background:#111827;border:1px solid #1F2937;border-top:4px solid #D97706;border-radius:16px;padding:28px 22px;box-shadow:0 16px 40px rgba(0,0,0,0.45);">
        <div style="width:52px;height:52px;margin:0 auto 14px;border-radius:14px;background:#1F2937;border:1px solid #374151;display:flex;align-items:center;justify-content:center;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
        </div>
        <h2 style="font-size:1.25rem;color:#F8FAFC;margin-bottom:8px;">Under Maintenance</h2>
        <p style="color:#CBD5E1;font-size:0.92rem;line-height:1.58;margin-bottom:20px;">${safeMsg}</p>
        <button type="button" onclick="window.location.reload()" style="padding:10px 20px;border-radius:10px;border:none;background:#0F766E;color:#FFFFFF;font-weight:700;cursor:pointer;font-size:0.88rem;">Refresh Page</button>
      </div>
      <a href="admin.html" style="margin-top:20px;color:#64748B;font-size:0.75rem;text-decoration:none;">Admin</a>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
  }

  function hideMaintenanceScreen() {
    const ov = document.getElementById("bqMaintenanceOverlay");
    if (ov) {
      ov.remove();
      document.body.style.overflow = "";
    }
  }

  function setAdminPreviewPill(show) {
    const existing = document.getElementById("bqAdminPreviewPill");
    if (!show) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    const pill = document.createElement("a");
    pill.id = "bqAdminPreviewPill";
    pill.href = "admin.html";
    pill.textContent = "Admin Bypass Active (Maintenance ON)";
    pill.style.cssText = [
      "position:fixed", "bottom:12px", "left:12px", "z-index:99999",
      "background:#064E3B", "color:#A7F3D0", "border:1px solid #10B981",
      "padding:6px 12px", "border-radius:999px", "font-size:0.72rem",
      "font-weight:700", "text-decoration:none", "box-shadow:0 4px 12px rgba(0,0,0,0.35)"
    ].join(";");
    document.body.appendChild(pill);
  }

  function applyDynamicFeatureStyles() {
    const isOffline = !navigator.onLine;
    const cfg = lastConfig || {};

    let style = document.getElementById("bqDynamicFeatureStyle");
    if (!style) {
      style = document.createElement("style");
      style.id = "bqDynamicFeatureStyle";
      document.head.appendChild(style);
    }

    let css = "";
    if (cfg.disableAI || isOffline) {
      css += ".ai-fab-wrapper, .ai-fab, .ai-orb-fab, .ai-beckon-bubble, .ai-drawer, .ai-panel, #bqAiFab, .bq-ai-fab, .bq-ai-tooltip, #bqAiDrawer, .bq-ai-drawer { display: none !important; }\n";
    }
    if (cfg.disableBattle || isOffline) {
      css += '.bq-tab[data-mode="battle"], #battleModePanel { display: none !important; }\n';
    }
    if (isOffline) {
      css += '.bq-tab[data-mode="exam"], #examModePanel, #translateQuizBtn { display: none !important; }\n';
    }
    style.textContent = css;

    setOfflineBanner(isOffline);

    if (isOffline) {
      const soloTab = document.querySelector('.bq-tab[data-mode="solo"]');
      if (soloTab && !soloTab.classList.contains("active")) {
        soloTab.click();
      }
    }
  }

  function renderConfig(cfg) {
    if (!cfg || typeof cfg !== "object") return;
    lastConfig = cfg;
    const serialized = JSON.stringify(cfg);
    if (serialized === lastConfigStr) {
      applyDynamicFeatureStyles();
      return;
    }
    lastConfigStr = serialized;

    if (cfg.maintenance) {
      if (isAdminBypassActive()) {
        hideMaintenanceScreen();
        setAdminPreviewPill(true);
      } else {
        setAdminPreviewPill(false);
        showMaintenanceScreen(cfg.maintenanceMsg);
      }
    } else {
      hideMaintenanceScreen();
      setAdminPreviewPill(false);
    }

    setGlobalBanner(!!cfg.bannerOn, cfg.bannerText || "");
    applyDynamicFeatureStyles();
  }

  async function fetchConfigNow() {
    applyDynamicFeatureStyles();
    if (!navigator.onLine) return;
    try {
      const res = await fetch(CONFIG_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return;
      const cfg = await res.json();
      if (cfg) renderConfig(cfg);
    } catch (e) {}
  }

  function connectSSE() {
    if (!navigator.onLine || typeof EventSource === "undefined") return;
    if (sseSource) {
      try { sseSource.close(); } catch (e) {}
      sseSource = null;
    }
    try {
      sseSource = new EventSource(CONFIG_URL);
      sseSource.addEventListener("put", (ev) => {
        try {
          const payload = JSON.parse(ev.data);
          if (payload && payload.path === "/" && payload.data) {
            renderConfig(payload.data);
          } else {
            fetchConfigNow();
          }
        } catch (e) {}
      });
      sseSource.addEventListener("patch", () => fetchConfigNow());
    } catch (e) {}
  }

  // ---------- 3. TOPIC & DEPARTMENT IMAGE AUTO-HEALER (100% OFFLINE SVG ARTWORK) ----------
  function makeTopicSvgDataUri(title, subtitle, c1, c2, accent, iconPath) {
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#g)"/>
      <circle cx="690" cy="85" r="150" fill="${accent}" opacity="0.14"/>
      <circle cx="110" cy="360" r="120" fill="${accent}" opacity="0.10"/>
      <g transform="translate(565, 115)" stroke="${accent}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
        ${iconPath}
      </g>
      <text x="48" y="235" fill="#F8FAFC" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="38" font-weight="800">${esc(title)}</text>
      <text x="48" y="278" fill="#CBD5E1" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="21" font-weight="500">${esc(subtitle)}</text>
      <rect x="48" y="305" width="76" height="5" rx="3" fill="${accent}"/>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function pickTopicArtwork(text) {
    const t = String(text || "").toLowerCase();
    if (t.includes("nature") || t.includes("tea") || t.includes("darjeeling") || t.includes("sundarban") || t.includes("botany")) {
      return makeTopicSvgDataUri("West Bengal Nature", "Sundarbans • Darjeeling • Flora", "#064E3B", "#0F766E", "#6EE7B7",
        '<path d="M90 150 V75"/><path d="M90 110 C45 110 35 65 75 45 C95 70 90 110 90 110 Z"/><path d="M90 95 C135 95 145 50 105 30 C85 55 90 95 90 95 Z"/><path d="M20 150 Q90 132 160 150"/>');
    }
    if (t.includes("culture") || t.includes("heritage") || t.includes("victoria") || t.includes("bengal")) {
      return makeTopicSvgDataUri("Bengal Culture & Heritage", "Architecture • Festivals • History", "#7C2D12", "#B45309", "#FCD34D",
        '<path d="M25 145 H155"/><path d="M40 145 V85 H140 V145"/><path d="M55 85 C55 45 125 45 125 85"/><path d="M90 25 V45"/><path d="M70 145 V108 H110 V145"/>');
    }
    if (t.includes("science") || t.includes("physics") || t.includes("chemistry") || t.includes("zoology") || t.includes("microscope") || t.includes("nutrition")) {
      return makeTopicSvgDataUri("Pure & Life Science", "Physics • Chemistry • Biology", "#0C4A6E", "#0369A1", "#7DD3FC",
        '<path d="M68 25 H112"/><path d="M78 25 V72 L42 135 A12 12 0 0 0 52 152 H128 A12 12 0 0 0 138 135 L102 72 V25"/><path d="M58 112 H122"/>');
    }
    if (t.includes("tech") || t.includes("computer") || t.includes("code") || t.includes("cyber")) {
      return makeTopicSvgDataUri("Technology & Computing", "Code • Internet • Digital Literacy", "#1E293B", "#334155", "#38BDF8",
        '<rect x="24" y="34" width="132" height="92" rx="10"/><path d="M60 150 H120"/><path d="M90 126 V150"/><path d="M65 68 L48 80 L65 92"/><path d="M115 68 L132 80 L115 92"/><path d="M98 62 L82 98"/>');
    }
    if (t.includes("commerce") || t.includes("media") || t.includes("journalism") || t.includes("economics")) {
      return makeTopicSvgDataUri("Commerce & Media", "Economy • Journalism • Society", "#1F2937", "#374151", "#F59E0B",
        '<path d="M28 145 H152"/><rect x="40" y="95" width="22" height="50" rx="3"/><rect x="78" y="68" width="22" height="77" rx="3"/><rect x="116" y="42" width="22" height="103" rx="3"/>');
    }
    if (t.includes("humanities") || t.includes("history") || t.includes("philosophy") || t.includes("sociology") || t.includes("political") || t.includes("education") || t.includes("museum")) {
      return makeTopicSvgDataUri("Humanities & Social Studies", "History • Polity • Philosophy", "#1E3A5F", "#0F4C5C", "#FBBF24",
        '<path d="M25 60 L90 28 L155 60 Z"/><path d="M35 142 H145"/><path d="M50 60 V142"/><path d="M90 60 V142"/><path d="M130 60 V142"/>');
    }
    return makeTopicSvgDataUri("Arts & Literature", "Bengali • English • Sanskrit", "#134E4A", "#0F766E", "#99F6E4",
      '<path d="M30 42 H78 A18 18 0 0 1 96 60 V142 A14 14 0 0 0 82 128 H30 Z"/><path d="M150 42 H102 A18 18 0 0 0 84 60 V142 A14 14 0 0 1 98 128 H150 Z"/>');
  }

  function healImage(img) {
    if (!img || img.dataset.bqHealed === "1") return;
    const isLogo = (img.src || "").includes("icon-") || (img.src || "").includes("favicon") || img.closest(".logo");
    if (isLogo) return;
    const card = img.closest(".topic-card, .topic-detail-hero, .dept-card, .carousel-card, article, section");
    const hint = (img.alt || "") + " " + (card ? card.textContent.slice(0, 120) : "");
    img.dataset.bqHealed = "1";
    img.src = pickTopicArtwork(hint);
    img.style.objectFit = "cover";
  }

  function scanAndHealImages() {
    document.querySelectorAll("img").forEach((img) => {
      if (img.dataset.bqBound !== "1") {
        img.dataset.bqBound = "1";
        img.addEventListener("error", () => healImage(img));
      }
      if (img.complete && img.naturalWidth === 0) {
        healImage(img);
      }
    });
  }

  function startAll() {
    scanAndHealImages();
    setTimeout(scanAndHealImages, 800);
    setTimeout(scanAndHealImages, 2500);

    if (typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => scanAndHealImages());
      obs.observe(document.body, { childList: true, subtree: true });
    }

    if (isAdminPage) return;

    applyDynamicFeatureStyles();
    fetchConfigNow();
    connectSSE();

    setInterval(fetchConfigNow, 5000);

    window.addEventListener("online", () => {
      applyDynamicFeatureStyles();
      fetchConfigNow();
      connectSSE();
    });
    window.addEventListener("offline", () => {
      if (sseSource) {
        try { sseSource.close(); } catch (e) {}
        sseSource = null;
      }
      applyDynamicFeatureStyles();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") fetchConfigNow();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAll);
  } else {
    startAll();
  }
})();
