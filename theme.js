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

/* ==================== V58: REAL-TIME SYNC + SMART OFFLINE GUARD ==================== */
(function () {
  if (window.location.pathname.toLowerCase().includes("admin.html")) return;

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
      "background:#09090B", "color:#FAFAFA",
      "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
      "padding:24px", "text-align:center",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");
    ov.innerHTML = `
      <div style="max-width:420px;width:100%;background:#121215;border:1px solid #27272A;border-radius:16px;padding:28px 22px;">
        <div style="width:48px;height:48px;margin:0 auto 14px;border-radius:12px;background:#18181B;border:1px solid #27272A;display:flex;align-items:center;justify-content:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
        </div>
        <h2 style="font-size:1.25rem;margin-bottom:8px;">Under Maintenance</h2>
        <p style="color:#A1A1AA;font-size:0.92rem;line-height:1.55;margin-bottom:18px;">${safeMsg}</p>
        <button type="button" onclick="window.location.reload()" style="padding:10px 18px;border-radius:10px;border:none;background:#FAFAFA;color:#09090B;font-weight:700;cursor:pointer;font-size:0.88rem;">Refresh Page</button>
      </div>
      <a href="admin.html" style="margin-top:20px;color:#52525B;font-size:0.75rem;text-decoration:none;">Admin</a>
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

  function setGlobalBanner(show, text) {
    let bar = document.getElementById("bqGlobalNotice");
    if (!show || !text) {
      if (bar) bar.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "bqGlobalNotice";
      bar.style.cssText = [
        "background:#18181B", "color:#FAFAFA", "border-bottom:1px solid #27272A",
        "padding:8px 14px", "text-align:center", "font-size:0.82rem", "font-weight:600"
      ].join(";");
      document.body.insertBefore(bar, document.body.firstChild);
    }
    bar.textContent = text;
  }

  function setOfflineBanner(isOffline) {
    let bar = document.getElementById("bqOfflineBanner");
    if (!isOffline) {
      if (bar) bar.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "bqOfflineBanner";
      bar.style.cssText = [
        "background:#451A03", "color:#FDE68A", "border-bottom:1px solid #B45309",
        "padding:7px 14px", "text-align:center", "font-size:0.78rem", "font-weight:700"
      ].join(";");
      bar.textContent = "Offline Mode: শুধু Solo প্র্যাকটিস কুইজ চালু আছে (Translate, AI, 1v1 Battle ও Exam-এর জন্য ইন্টারনেট অন করুন)";
      document.body.insertBefore(bar, document.body.firstChild);
    }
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

    // If user is currently on a Battle/Exam mode tab when going offline, force switch to Solo tab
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

  function startRealtimeSync() {
    applyDynamicFeatureStyles();
    fetchConfigNow();
    connectSSE();

    // Backup lightweight poll every 5 seconds
    setInterval(fetchConfigNow, 5000);

    // Instant reaction when internet turns ON or OFF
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
    document.addEventListener("DOMContentLoaded", startRealtimeSync);
  } else {
    startRealtimeSync();
  }
})();
