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
    if (mode === "dark") return "dark";
    if (mode === "light") return "light";
    return (mq && mq.matches) ? "dark" : "light";
  }

  function applyTheme(mode) {
    const actual = resolveTheme(mode);
    document.documentElement.setAttribute("data-theme", actual);
    document.documentElement.setAttribute("data-theme-mode", mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", actual === "dark" ? "#09090B" : "#18181B");
    updateButtonLabel(mode);
  }

  function updateButtonLabel(mode) {
    const btn = document.getElementById("bqThemeToggle");
    if (!btn) return;
    if (mode === "auto") btn.innerHTML = '<span class="tg-ico">🌓</span><span class="tg-txt">Auto</span>';
    else if (mode === "light") btn.innerHTML = '<span class="tg-ico">☀️</span><span class="tg-txt">Light</span>';
    else btn.innerHTML = '<span class="tg-ico">🌙</span><span class="tg-txt">Dark</span>';
  }

  // Apply immediately
  applyTheme(getSavedMode());

  // Listen for live phone system theme changes
  if (mq) {
    const onSysChange = function () {
      if (getSavedMode() === "auto") applyTheme("auto");
    };
    if (mq.addEventListener) mq.addEventListener("change", onSysChange);
    else if (mq.addListener) mq.addListener(onSysChange);
  }

  // Mount inside .nav-actions if navbar exists (prevents overlap), otherwise floating top-right
  function mountToggle() {
    if (document.getElementById("bqThemeToggle")) return;
    const btn = document.createElement("button");
    btn.id = "bqThemeToggle";
    btn.type = "button";
    btn.title = "Switch Theme: Auto / Light / Dark";
    btn.setAttribute("aria-label", "Switch Theme Mode");

    const navActions = document.querySelector(".nav-actions");
    if (navActions) {
      btn.className = "theme-toggle-btn theme-toggle-inline liquid-glass";
      navActions.insertBefore(btn, navActions.firstChild);
    } else {
      btn.className = "theme-toggle-btn theme-toggle-float liquid-glass";
      document.body.appendChild(btn);
    }

    btn.addEventListener("click", function () {
      const cur = getSavedMode();
      const next = cur === "auto" ? "light" : (cur === "light" ? "dark" : "auto");
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);

      // Trigger Apple Liquid Glass spring & sheen animation
      btn.classList.remove("glass-pop");
      void btn.offsetWidth;
      btn.classList.add("glass-pop");
    });

    updateButtonLabel(getSavedMode());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountToggle);
  } else {
    mountToggle();
  }
})();


/* ==================== V56: LIVE MAINTENANCE MODE & GLOBAL SITE CONTROLS ==================== */
(function () {
  // Never block admin.html
  if (window.location.pathname.toLowerCase().includes("admin.html")) return;

  const CONFIG_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/site_config.json";
  const BYPASS_KEY = "bq_admin_bypass_v1";

  function isAdminBypassActive() {
    try {
      return localStorage.getItem(BYPASS_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function showMaintenanceScreen(msg) {
    if (document.getElementById("bqMaintenanceOverlay")) return;
    const ov = document.createElement("div");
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
        <p style="color:#A1A1AA;font-size:0.92rem;line-height:1.55;margin-bottom:18px;">${String(msg || "BongoQuiz-Gk is currently being upgraded. Please check back in a few minutes.").replace(/</g, "&lt;")}</p>
        <button type="button" onclick="window.location.reload()" style="padding:10px 18px;border-radius:10px;border:none;background:#FAFAFA;color:#09090B;font-weight:700;cursor:pointer;font-size:0.88rem;">Refresh Page</button>
      </div>
      <a href="admin.html" style="margin-top:20px;color:#52525B;font-size:0.75rem;text-decoration:none;">Admin</a>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
  }

  function showAdminPreviewPill() {
    if (document.getElementById("bqAdminPreviewPill")) return;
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

  function showGlobalBanner(text) {
    if (!text || document.getElementById("bqGlobalNotice")) return;
    const bar = document.createElement("div");
    bar.id = "bqGlobalNotice";
    bar.style.cssText = [
      "background:#18181B", "color:#FAFAFA", "border-bottom:1px solid #27272A",
      "padding:8px 14px", "text-align:center", "font-size:0.82rem", "font-weight:600"
    ].join(";");
    bar.textContent = text;
    document.body.insertBefore(bar, document.body.firstChild);
  }

  async function applySiteConfig() {
    try {
      const res = await fetch(CONFIG_URL + "?t=" + Date.now());
      if (!res.ok) return;
      const cfg = await res.json();
      if (!cfg) return;

      if (cfg.maintenance) {
        if (isAdminBypassActive()) {
          showAdminPreviewPill();
        } else {
          showMaintenanceScreen(cfg.maintenanceMsg);
          return;
        }
      }

      if (cfg.bannerOn && cfg.bannerText) {
        showGlobalBanner(cfg.bannerText);
      }

      if (cfg.disableAI) {
        const style = document.createElement("style");
        style.textContent = "#bqAiFab, .bq-ai-fab, .bq-ai-tooltip { display: none !important; }";
        document.head.appendChild(style);
      }

      if (cfg.disableBattle) {
        const style = document.createElement("style");
        style.textContent = '.bq-tab[data-mode="battle"] { display: none !important; }';
        document.head.appendChild(style);
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applySiteConfig);
  } else {
    applySiteConfig();
  }
})();
