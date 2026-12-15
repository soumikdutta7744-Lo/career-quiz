/* ==================== V82: ZERO-FLASH MAINTENANCE BLANK CURTAIN ==================== */
(function () {
  try {
    const p = (window.location.pathname || "").toLowerCase();
    if (p.includes("admin.html")) return;
    if (localStorage.getItem("bq_admin_bypass_v1") === "1") return;
    if (localStorage.getItem("bq_maint_active_v1") !== "1") return;

    const mode = localStorage.getItem("bq_theme_mode_v1") || "auto";
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = mode === "dark" || (mode === "auto" && prefersDark);
    const bg = isDark ? "#09090B" : "#FFFFFF";

    const st = document.createElement("style");
    st.id = "bqMaintBlankCurtain";
    st.textContent = `
      html, body { background: ${bg} !important; overflow: hidden !important; }
      body > *:not(#bqMaintenanceOverlay) { display: none !important; visibility: hidden !important; opacity: 0 !important; pointer-events: none !important; }
      #bqMaintenanceOverlay { display: flex !important; visibility: visible !important; opacity: 1 !important; pointer-events: auto !important; }
    `;
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();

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
    const icoMap = { auto: "🌓", light: "☀️", dark: "🌙" };
    document.querySelectorAll("[data-theme-label], #themeToggleLabel").forEach((el) => {
      el.textContent = labelMap[mode] || "Auto";
    });
    const navBtn = document.getElementById("bqNavThemeBtn");
    if (navBtn) {
      navBtn.innerHTML = `<span style="font-size:0.9rem;line-height:1;">${icoMap[mode] || "🌓"}</span><span>${labelMap[mode] || "Auto"}</span>`;
    }
  }

  function cycleTheme() {
    const order = ["auto", "light", "dark"];
    const cur = getSavedMode();
    const next = order[(order.indexOf(cur) + 1) % order.length];
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    applyTheme(next);
  }

  function findHamburgerButton(navContainer) {
    if (!navContainer) return null;
    const selectors = [
      "#menuToggle", ".menu-toggle", "#hamburgerBtn", ".hamburger",
      ".nav-toggle", "#navToggle", "button[aria-label*='Menu']", "button[aria-label*='menu']"
    ];
    for (const sel of selectors) {
      const el = navContainer.querySelector(sel);
      if (el) return el;
    }
    const btns = Array.from(navContainer.querySelectorAll("button")).filter(
      (b) => b.id !== "bqNavThemeBtn" && !b.closest(".nav-links")
    );
    return btns.length ? btns[btns.length - 1] : null;
  }

  function ensureNavbarThemeToggle() {
    if (window.location.pathname.toLowerCase().includes("admin.html")) return;
    const existing = document.querySelector("#themeToggleBtn, [data-theme-toggle]");
    const insideCollapsedMenu = existing && existing.closest(".nav-links");
    if (existing && !insideCollapsedMenu) return;

    const navContainer = document.querySelector(".nav-container, .navbar .container, header .container");
    if (!navContainer) return;

    let btn = document.getElementById("bqNavThemeBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "bqNavThemeBtn";
      btn.type = "button";
      btn.setAttribute("aria-label", "Switch Theme (Auto, Light, Dark)");
      btn.style.cssText = [
        "display:inline-flex", "align-items:center", "gap:5px",
        "padding:6px 11px", "border-radius:999px",
        "border:1px solid var(--border, #E2E8F0)",
        "background:var(--surface, #F8FAFC)", "color:var(--text, #0F172A)",
        "font-size:0.78rem", "font-weight:700", "cursor:pointer",
        "margin-left:auto", "margin-right:8px", "white-space:nowrap",
        "flex-shrink:0", "box-shadow:0 1px 4px rgba(0,0,0,0.06)"
      ].join(";");
      btn.addEventListener("click", cycleTheme);
    }

    const menuBtn = findHamburgerButton(navContainer);
    if (menuBtn && menuBtn.parentNode) {
      menuBtn.style.position = menuBtn.style.position || "relative";
      menuBtn.style.marginLeft = "0";
      menuBtn.style.flexShrink = "0";
      menuBtn.parentNode.insertBefore(btn, menuBtn);
    } else {
      navContainer.appendChild(btn);
    }
    applyTheme(getSavedMode());
  }

  // ---------- 1,00,000+ COUNTER: SAFE ONE-TIME LOCK (ZERO INFINITE LOOP / ZERO FREEZE) ----------
  function enforceOneTimeLakhCounter() {
    const KEY = "bq_lakh_counted_once_v1";
    const alreadyPlayed = (() => {
      try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
    })();

    if (!alreadyPlayed) {
      setTimeout(() => {
        try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      }, 2800);
      return;
    }

    const st = document.createElement("style");
    st.id = "bqHeroOnceStyle";
    st.textContent = ".hero-badge, .hero-badge * { animation: none !important; transition: none !important; }";
    document.head.appendChild(st);
  }

  // ---------- TOP-ONLY PULL-TO-REFRESH (ONLY ABOVE HERO TITLE, NEVER CONFLICTS WITH BUBBLE) ----------
  function setupTopOnlyPullToRefresh() {
    const st = document.createElement("style");
    st.id = "bqOverscrollGuard";
    st.textContent = "html, body { overscroll-behavior-y: contain !important; }";
    document.head.appendChild(st);

    let startY = 0;
    let eligible = false;
    let pullDist = 0;
    let indicator = null;

    function getIndicator() {
      if (!indicator) {
        indicator = document.createElement("div");
        indicator.id = "bqPullRefreshPill";
        indicator.style.cssText = [
          "position:fixed", "top:10px", "left:50%", "transform:translate(-50%, -60px)",
          "z-index:99998", "background:#0F5132", "color:#ECFDF5",
          "border:1.5px solid #10B981", "border-radius:999px",
          "padding:6px 14px", "font-size:0.78rem", "font-weight:700",
          "pointer-events:none", "transition:transform 0.16s ease, opacity 0.16s ease",
          "opacity:0", "box-shadow:0 6px 18px rgba(0,0,0,0.25)",
          "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
        ].join(";");
        indicator.textContent = "↓ Pull to Refresh";
        document.body.appendChild(indicator);
      }
      return indicator;
    }

    window.addEventListener("touchstart", (e) => {
      if (!e.touches || e.touches.length !== 1) { eligible = false; return; }
      const target = e.target;
      // Never trigger refresh if touching notice bubble, buttons, inputs, or modals
      if (target && target.closest && target.closest("#bqNoticeBubble, #bqWaterDropNotice, #bqNoticeBoardModal, #bqBubbleActionModal, button, a, input, select")) {
        eligible = false;
        return;
      }
      const y = e.touches[0].clientY;
      // Only allow pull-to-refresh if touch starts ABOVE the hero title (top 125px) & page is at top
      eligible = (window.scrollY <= 2 && y <= 125);
      startY = y;
      pullDist = 0;
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
      if (!eligible || !e.touches || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - startY;
      if (dy > 20 && window.scrollY <= 2) {
        pullDist = dy;
        const ind = getIndicator();
        const clamped = Math.min(dy * 0.55, 58);
        ind.style.opacity = "1";
        ind.style.transform = `translate(-50%, ${clamped - 20}px)`;
        ind.textContent = dy > 85 ? "↻ Release to Refresh" : "↓ Pull to Refresh";
      } else {
        pullDist = 0;
        if (indicator) {
          indicator.style.opacity = "0";
          indicator.style.transform = "translate(-50%, -60px)";
        }
      }
    }, { passive: true });

    window.addEventListener("touchend", () => {
      if (!eligible) return;
      eligible = false;
      if (pullDist > 85) {
        if (indicator) indicator.textContent = "↻ Refreshing...";
        setTimeout(() => window.location.reload(), 120);
      } else if (indicator) {
        indicator.style.opacity = "0";
        indicator.style.transform = "translate(-50%, -60px)";
      }
      pullDist = 0;
    }, { passive: true });
  }

  applyTheme(getSavedMode());
  enforceOneTimeLakhCounter();

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", () => {
      if (getSavedMode() === "auto") applyTheme("auto");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureNavbarThemeToggle();
    applyTheme(getSavedMode());
    setupTopOnlyPullToRefresh();
    document.querySelectorAll("#themeToggleBtn, [data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", cycleTheme);
    });
  });
})();

/* ==================== V64: STRAIGHT-LEFT GLIDE WATER-DROP, TRIPLE-TAP / HOLD DISMISS & TEACHER PORTAL FIX ==================== */
(function () {
  const path = window.location.pathname.toLowerCase();
  const isAdminPage = path.includes("admin.html");
  const isTeacherPage = path.includes("teacher.html");
  const isEntryOrLoginPage = (
    path === "/" || path.endsWith("/") ||
    path.includes("index.html") || path.includes("login.html")
  );

  const CONFIG_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/site_config.json";
  const BYPASS_KEY = "bq_admin_bypass_v1";
  const DISMISSED_NOTICE_KEY = "bq_dismissed_notice_v4";
  const SEEN_NOTICE_KEY = "bq_seen_notice_board_id_v1";
  const NOTICE_TOP_PX = 76; // Same Y position for Water-Drop AND Left Side Bubble (Straight Horizontal Glide!)

  let lastConfig = null;
  let lastConfigStr = "";
  let sseSource = null;
  let autoMinTimer = null;

  function isAdminBypassActive() {
    try { return localStorage.getItem(BYPASS_KEY) === "1"; } catch (e) { return false; }
  }

  let lastTeacherLoggedInState = null;

  function isElementCurrentlyVisible(el) {
    if (!el) return false;
    if (el.offsetParent === null) return false;
    try {
      const cs = window.getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) {
        return false;
      }
    } catch (e) {}
    return true;
  }

  function isTeacherLoggedInUI() {
    if (!isTeacherPage) return true;
    // Check password/passcode input (even if eye-icon toggled it to type="text")
    const inputs = document.querySelectorAll("input");
    for (const inp of inputs) {
      if (!isElementCurrentlyVisible(inp)) continue;
      const t = (inp.type || "").toLowerCase();
      const meta = ((inp.id || "") + " " + (inp.name || "") + " " + (inp.placeholder || "")).toLowerCase();
      if (t === "password" || /passcode|password/.test(meta)) {
        return false;
      }
    }
    // Check visible Teacher Sign In submit button
    const btns = document.querySelectorAll("button");
    for (const btn of btns) {
      if (!isElementCurrentlyVisible(btn)) continue;
      const txt = (btn.textContent || "").trim().toLowerCase();
      if (txt.includes("unlock teacher") || txt === "teacher sign in") {
        return false;
      }
    }
    // Check visible "Teacher Sign In" heading
    const headings = document.querySelectorAll("h1, h2, h3");
    for (const h of headings) {
      if (!isElementCurrentlyVisible(h)) continue;
      if ((h.textContent || "").trim().toLowerCase() === "teacher sign in") {
        return false;
      }
    }
    return true;
  }

  function isNoticeBlockedNow() {
    if (isEntryOrLoginPage) return true;
    if (isTeacherPage && !isTeacherLoggedInUI()) return true;
    return false;
  }

  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatTime(ts) {
    if (!ts) return "Latest Notice";
    try {
      return new Date(ts).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return "Notice"; }
  }

  function getLatestNoticeId(cfg) {
    if (!cfg) return "";
    if (Array.isArray(cfg.notices) && cfg.notices.length > 0 && cfg.notices[0].id) {
      return String(cfg.notices[0].id);
    }
    if (cfg.bannerOn && cfg.bannerText) {
      return String(cfg.updatedAt || cfg.bannerText);
    }
    return "";
  }

  function injectWaterDropStyles() {
    if (document.getElementById("bqWaterDropStyles")) return;
    const st = document.createElement("style");
    st.id = "bqWaterDropStyles";
    st.textContent = `
      @keyframes bqDropFall {
        0% { transform: translate3d(-50%, -46px, 0) scale(0.5); opacity: 0; }
        60% { transform: translate3d(-50%, 6px, 0) scale(1.06, 0.92); opacity: 1; }
        100% { transform: translate3d(-50%, 0, 0) scale(1, 1); opacity: 1; }
      }
      @keyframes bqDropExpand {
        0% { width: 46px; height: 46px; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; padding: 0; }
        45% { width: 54px; height: 42px; border-radius: 26px; padding: 0; }
        100% { width: 220px; height: 48px; border-radius: 14px; padding: 0 16px; }
      }
      @keyframes bqLabelFadeIn {
        0%, 55% { opacity: 0; transform: translateX(-6px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      #bqWaterDropNotice {
        position: fixed;
        top: ${NOTICE_TOP_PX}px;
        left: 50%;
        transform: translate3d(-50%, 0, 0);
        z-index: 99995;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background: #0F5132;
        color: #ECFDF5;
        border: 2px solid #10B981;
        box-shadow: 0 10px 28px rgba(15, 81, 50, 0.34);
        cursor: pointer;
        overflow: hidden;
        white-space: nowrap;
        will-change: transform, width, height, left, border-radius;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        animation: bqDropFall 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards,
                   bqDropExpand 0.48s cubic-bezier(0.22, 1, 0.36, 1) 0.36s both;
      }
      #bqWaterDropNotice.bq-gliding {
        animation: none !important;
        transition: left 0.52s cubic-bezier(0.22, 1, 0.36, 1),
                    width 0.46s cubic-bezier(0.22, 1, 0.36, 1),
                    height 0.46s cubic-bezier(0.22, 1, 0.36, 1),
                    border-radius 0.46s ease,
                    padding 0.38s ease,
                    transform 0.52s cubic-bezier(0.22, 1, 0.36, 1) !important;
      }
      #bqWaterDropNotice .bq-wd-text {
        font-size: 0.92rem;
        font-weight: 800;
        letter-spacing: 0.01em;
        animation: bqLabelFadeIn 0.75s ease forwards;
        transition: opacity 0.2s ease;
      }
      #bqWaterDropNotice.bq-gliding .bq-wd-text {
        opacity: 0;
        width: 0;
        overflow: hidden;
      }
      #bqWaterDropNotice .bq-wd-icon {
        font-size: 1.2rem;
        line-height: 1;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(st);
  }

  // ---------- 1. RED DOT ON THREE-BAR (☰) MENU BUTTON ----------
  function updateMenuRedDot(cfg) {
    if (isNoticeBlockedNow()) {
      const oldDot = document.getElementById("bqMenuRedDot");
      if (oldDot) oldDot.remove();
      const menuItemDot = document.getElementById("bqNoticeMenuItemDot");
      if (menuItemDot) menuItemDot.style.display = "none";
      return;
    }
    const latestId = getLatestNoticeId(cfg);
    let hasUnread = false;
    if (latestId && cfg && cfg.bannerOn && cfg.bannerText) {
      try { hasUnread = localStorage.getItem(SEEN_NOTICE_KEY) !== latestId; } catch (e) { hasUnread = true; }
    }

    const navContainer = document.querySelector(".nav-container, .navbar .container, header .container");
    let menuBtn = null;
    if (navContainer) {
      menuBtn = navContainer.querySelector("#menuToggle, .menu-toggle, #hamburgerBtn, .hamburger, .nav-toggle, #navToggle, button[aria-label*='Menu'], button[aria-label*='menu']");
      if (!menuBtn) {
        const btns = Array.from(navContainer.querySelectorAll("button")).filter(
          (b) => b.id !== "bqNavThemeBtn" && !b.closest(".nav-links")
        );
        if (btns.length) menuBtn = btns[btns.length - 1];
      }
    }

    if (menuBtn) {
      menuBtn.style.position = "relative";
      let dot = document.getElementById("bqMenuRedDot");
      if (hasUnread) {
        if (!dot) {
          dot = document.createElement("span");
          dot.id = "bqMenuRedDot";
          dot.style.cssText = [
            "position:absolute", "top:-3px", "right:-3px",
            "width:11px", "height:11px", "border-radius:50%",
            "background:#EF4444", "border:2px solid #FFFFFF",
            "pointer-events:none", "z-index:2"
          ].join(";");
          menuBtn.appendChild(dot);
        }
      } else if (dot) {
        dot.remove();
      }
    }

    const menuItemDot = document.getElementById("bqNoticeMenuItemDot");
    if (menuItemDot) menuItemDot.style.display = hasUnread ? "inline-block" : "none";
  }

  function markNoticesAsRead() {
    const latestId = getLatestNoticeId(lastConfig);
    if (latestId) {
      try { localStorage.setItem(SEEN_NOTICE_KEY, latestId); } catch (e) {}
    }
    updateMenuRedDot(lastConfig);
  }

  // ---------- 2. OFFLINE TOP BAR ----------
  const bqLoadedOnline = navigator.onLine;
  const bqIsGameplayPage = /quiz|exam/i.test(window.location.pathname || "");
  let bqOfflineGraceTimer = null;

  function renderOfflineOverlayNow() {
    if (navigator.onLine) return;
    let ov = document.getElementById("bqOfflineOverlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "bqOfflineOverlay";
      ov.style.cssText = [
        "position:fixed", "inset:0", "z-index:999997",
        "background:radial-gradient(circle at top, #0F172A 0%, #09090B 75%)",
        "color:#F8FAFC", "display:flex", "flex-direction:column",
        "align-items:center", "justify-content:center",
        "padding:24px 18px", "text-align:center",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      ov.innerHTML = `
        <div style="max-width:400px;width:100%;background:rgba(17,24,39,0.94);border:1px solid rgba(51,65,85,0.85);border-top:4px solid #EF4444;border-radius:20px;padding:28px 22px;box-shadow:0 24px 55px rgba(0,0,0,0.55);">
          <div style="width:58px;height:58px;margin:0 auto 14px;border-radius:16px;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.35);display:flex;align-items:center;justify-content:center;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="1" y1="1" x2="23" y2="23"></line>
              <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path>
              <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path>
              <path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path>
              <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path>
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
              <line x1="12" y1="20" x2="12.01" y2="20"></line>
            </svg>
          </div>
          <h2 style="margin:0 0 8px;font-size:1.22rem;font-weight:800;color:#F8FAFC;">No Internet Connection</h2>
          <p style="margin:0 0 18px;font-size:0.9rem;line-height:1.6;color:#CBD5E1;">
            This service cannot be provided without a network connection. Please turn on your internet to continue using <strong>BongoQuiz-Gk</strong>.
          </p>
          <button type="button" id="bqOfflineRetryBtn" style="width:100%;padding:11px 16px;border-radius:12px;border:none;background:linear-gradient(135deg,#059669,#10B981);color:#FFFFFF;font-weight:800;font-size:0.88rem;cursor:pointer;">
            Check Connection
          </button>
        </div>
      `;
      document.body.appendChild(ov);
      document.body.style.overflow = "hidden";
      const btn = document.getElementById("bqOfflineRetryBtn");
      if (btn) {
        btn.addEventListener("click", () => {
          if (navigator.onLine) {
            setOfflineBanner(false);
          } else {
            btn.textContent = "Still Offline — Turn ON Internet";
            setTimeout(() => { btn.textContent = "Check Connection"; }, 1800);
          }
        });
      }
    }
  }

  function setOfflineBanner(isOffline) {
    const oldBar = document.getElementById("bqOfflineBanner");
    if (oldBar) { oldBar.remove(); document.body.style.paddingTop = ""; }

    if (!isOffline) {
      if (bqOfflineGraceTimer) { clearTimeout(bqOfflineGraceTimer); bqOfflineGraceTimer = null; }
      const ov = document.getElementById("bqOfflineOverlay");
      if (ov) {
        ov.remove();
        if (!document.getElementById("bqMaintenanceOverlay")) {
          document.body.style.overflow = "";
        }
      }
      return;
    }

    // If user entered quiz/exam ONLINE and network drops briefly (e.g., 5s fluctuation),
    // wait 15 seconds before showing the offline overlay so their exam/game is NOT interrupted!
    if (bqIsGameplayPage && bqLoadedOnline) {
      if (!bqOfflineGraceTimer && !document.getElementById("bqOfflineOverlay")) {
        bqOfflineGraceTimer = setTimeout(() => {
          bqOfflineGraceTimer = null;
          if (!navigator.onLine) renderOfflineOverlayNow();
        }, 15000);
      }
      return;
    }

    // Outside entry/dashboard pages (or if opened while already offline): block immediately
    renderOfflineOverlayNow();
  }

  // ---------- 3. STRAIGHT-LEFT GLIDE WATER-DROP + TRIPLE-TAP / LONG-PRESS DISMISS ----------
  function removeNoticeUI() {
    if (autoMinTimer) { clearTimeout(autoMinTimer); autoMinTimer = null; }
    ["bqWaterDropNotice", "bqNoticeBubble", "bqBubbleActionModal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  function openBubbleDismissPrompt(noticeId) {
    const old = document.getElementById("bqBubbleActionModal");
    if (old) old.remove();

    const modal = document.createElement("div");
    modal.id = "bqBubbleActionModal";
    modal.style.cssText = [
      "position:fixed", "inset:0", "z-index:99998",
      "background:rgba(9,9,11,0.58)", "backdrop-filter:blur(3px)",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:20px", "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");
    modal.innerHTML = `
      <div style="max-width:320px;width:100%;background:#111827;color:#F8FAFC;border:1px solid #1F2937;border-radius:16px;padding:20px;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,0.45);">
        <div style="display:flex;justify-content:center;margin-bottom:8px;color:#F59E0B;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></div>
        <h3 style="font-size:1rem;margin-bottom:6px;">নোটিশ বাবলটি কি কাটতে চান?</h3>
        <p style="font-size:0.82rem;color:#94A3B8;margin-bottom:16px;">কেটে দিলেও মেনুর (☰) Notice Board থেকে পরে সব নোটিশ পড়তে পারবেন।</p>
        <div style="display:flex;gap:10px;">
          <button type="button" id="bqKeepBubbleBtn" style="flex:1;padding:10px;border-radius:10px;border:1px solid #374151;background:#1F2937;color:#F8FAFC;font-weight:700;cursor:pointer;">রাখুন</button>
          <button type="button" id="bqCutBubbleBtn" style="flex:1;padding:10px;border-radius:10px;border:none;background:#DC2626;color:#FFFFFF;font-weight:700;cursor:pointer;">কাটুন</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("bqKeepBubbleBtn").addEventListener("click", () => modal.remove());
    document.getElementById("bqCutBubbleBtn").addEventListener("click", () => {
      try { sessionStorage.setItem(DISMISSED_NOTICE_KEY, noticeId); } catch (e) {}
      removeNoticeUI();
    });
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
  }

  function showWaterDropNotice(noticeId, autoMinimize) {
    if (isNoticeBlockedNow()) return;
    injectWaterDropStyles();
    const existing = document.getElementById("bqWaterDropNotice");
    if (existing) existing.remove();
    const bubble = document.getElementById("bqNoticeBubble");
    if (bubble) bubble.style.display = "none";

    const drop = document.createElement("div");
    drop.id = "bqWaterDropNotice";
    drop.title = "Tap to open Notice Board";
    drop.innerHTML = `<span class="bq-wd-icon" style="display:inline-flex;align-items:center;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span><span class="bq-wd-text">New Notice</span>`;
    document.body.appendChild(drop);

    let glided = false;
    const glideStraightLeft = () => {
      if (glided) return;
      glided = true;
      if (autoMinTimer) { clearTimeout(autoMinTimer); autoMinTimer = null; }
      drop.classList.add("bq-gliding");
      void drop.offsetWidth;
      // Glide straight horizontally to the LEFT at the exact same height (NOTICE_TOP_PX)
      drop.style.left = "12px";
      drop.style.transform = "translate3d(0, 0, 0)";
      drop.style.width = "48px";
      drop.style.height = "48px";
      drop.style.borderRadius = "50%";
      drop.style.padding = "0";
      drop.style.gap = "0";

      setTimeout(() => {
        if (drop.parentNode) drop.remove();
        showFloatingBubble(noticeId);
      }, 520);
    };

    drop.addEventListener("click", () => {
      if (glided) return;
      glideStraightLeft();
      openNoticeBoardModal();
    });

    if (autoMinimize) {
      if (autoMinTimer) clearTimeout(autoMinTimer);
      autoMinTimer = setTimeout(glideStraightLeft, 3400);
    }
  }

  function showFloatingBubble(noticeId) {
    if (isNoticeBlockedNow()) return;
    let bubble = document.getElementById("bqNoticeBubble");
    if (bubble) {
      bubble.style.display = "flex";
      return;
    }

    bubble = document.createElement("button");
    bubble.id = "bqNoticeBubble";
    bubble.type = "button";
    bubble.title = "Tap: Open • Hold or 3x Tap: Close";
    bubble.style.cssText = [
      "position:fixed", `left:12px`, `top:${NOTICE_TOP_PX}px`, "z-index:99994",
      "width:48px", "height:48px", "border-radius:50%",
      "background:#0F5132", "color:#ECFDF5", "border:2px solid #10B981",
      "display:flex", "align-items:center", "justify-content:center",
      "cursor:pointer", "user-select:none", "padding:0",
      "box-shadow:0 6px 18px rgba(0,0,0,0.32)"
    ].join(";");
    bubble.innerHTML = `
      <span style="display:inline-flex;align-items:center;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
      <span style="position:absolute;top:-2px;right:-2px;width:12px;height:12px;border-radius:50%;background:#EF4444;border:2px solid #FFFFFF;"></span>
    `;
    document.body.appendChild(bubble);

    // Support BOTH: Long-press (hold 550ms) AND Triple-tap (3 taps) to open Keep/Cut prompt!
    let holdTimer = null;
    let longPressed = false;
    let tapCount = 0;
    let tapResetTimer = null;
    let singleTapTimer = null;

    function startHold() {
      longPressed = false;
      if (holdTimer) clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        longPressed = true;
        tapCount = 0;
        if (singleTapTimer) clearTimeout(singleTapTimer);
        openBubbleDismissPrompt(noticeId);
      }, 550);
    }

    function cancelHold() {
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    }

    bubble.addEventListener("touchstart", startHold, { passive: true });
    bubble.addEventListener("touchend", cancelHold, { passive: true });
    bubble.addEventListener("touchcancel", cancelHold, { passive: true });
    bubble.addEventListener("mousedown", startHold);
    bubble.addEventListener("mouseup", cancelHold);
    bubble.addEventListener("mouseleave", cancelHold);

    bubble.addEventListener("click", (e) => {
      e.preventDefault();
      if (longPressed) {
        longPressed = false;
        return;
      }
      tapCount += 1;
      if (tapResetTimer) clearTimeout(tapResetTimer);
      if (singleTapTimer) clearTimeout(singleTapTimer);

      if (tapCount >= 3) {
        tapCount = 0;
        openBubbleDismissPrompt(noticeId);
        return;
      }

      tapResetTimer = setTimeout(() => { tapCount = 0; }, 520);
      if (tapCount === 1) {
        singleTapTimer = setTimeout(() => {
          if (tapCount === 1) {
            tapCount = 0;
            showWaterDropNotice(noticeId, true);
          }
        }, 320);
      }
    });
  }

  function handleNoticeDisplay(cfg) {
    if (isNoticeBlockedNow()) {
      removeNoticeUI();
      updateMenuRedDot(cfg);
      return;
    }
    updateMenuRedDot(cfg);
    if (!cfg || !cfg.bannerOn || !cfg.bannerText) {
      removeNoticeUI();
      return;
    }
    const noticeId = getLatestNoticeId(cfg);
    try {
      if (sessionStorage.getItem(DISMISSED_NOTICE_KEY) === noticeId) {
        removeNoticeUI();
        return;
      }
    } catch (e) {}

    const poppedKey = "bq_wd_popped_" + noticeId;
    let alreadyPopped = false;
    try { alreadyPopped = sessionStorage.getItem(poppedKey) === "1"; } catch (e) {}

    if (!alreadyPopped) {
      try { sessionStorage.setItem(poppedKey, "1"); } catch (e) {}
      showWaterDropNotice(noticeId, true);
    } else {
      showFloatingBubble(noticeId);
    }
  }

  // ---------- 4. FULL-HEIGHT NOTICE BOARD MODAL (ALL OLD + NEW NOTICES) ----------
  function openNoticeBoardModal() {
    markNoticesAsRead();
    const old = document.getElementById("bqNoticeBoardModal");
    if (old) old.remove();

    const cfg = lastConfig || {};
    let list = Array.isArray(cfg.notices) ? [...cfg.notices] : [];
    if (!list.length && cfg.bannerText) {
      list.push({ id: "latest", text: cfg.bannerText, author: "Admin", createdAt: cfg.updatedAt || Date.now() });
    }

    const modal = document.createElement("div");
    modal.id = "bqNoticeBoardModal";
    modal.style.cssText = [
      "position:fixed", "inset:0", "z-index:99997",
      "background:rgba(9,9,11,0.65)", "backdrop-filter:blur(4px)",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:16px", "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");

    const itemsHtml = list.length
      ? list.map((n, idx) => {
          const isTeacher = String(n.author || "").toLowerCase() === "teacher";
          const badgeBg = isTeacher ? "#1E3A8A" : "#064E3B";
          const badgeColor = isTeacher ? "#BFDBFE" : "#A7F3D0";
          const badgeText = isTeacher ? "TEACHER" : (idx === 0 ? "ADMIN • LATEST" : "ADMIN");
          return `
            <div style="padding:13px 14px;border-radius:12px;background:#18181B;border:1px solid #27272A;margin-bottom:10px;text-align:left;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                <span style="font-size:0.7rem;font-weight:800;padding:2px 8px;border-radius:999px;background:${badgeBg};color:${badgeColor};">${badgeText}</span>
                <span style="font-size:0.72rem;color:#94A3B8;">${escHtml(formatTime(n.createdAt))}</span>
              </div>
              <p style="font-size:0.9rem;line-height:1.55;color:#F1F5F9;margin:0;word-break:break-word;">${escHtml(n.text)}</p>
            </div>
          `;
        }).join("")
      : `<p style="color:#94A3B8;font-size:0.9rem;padding:40px 0;text-align:center;">No notices published yet.</p>`;

    modal.innerHTML = `
      <div style="max-width:440px;width:100%;min-height:56vh;max-height:78vh;display:flex;flex-direction:column;background:#111827;color:#F8FAFC;border:1px solid #1F2937;border-top:4px solid #10B981;border-radius:16px;padding:18px;box-shadow:0 22px 48px rgba(0,0,0,0.48);">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid #1F2937;">
          <div>
            <strong style="font-size:1.05rem;display:inline-flex;align-items:center;gap:7px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span>Notice Board</span></strong>
            <small style="color:#94A3B8;font-size:0.76rem;">All New &amp; Previous Notices (${list.length})</small>
          </div>
          <button type="button" id="bqCloseNoticeBoard" style="background:#1F2937;color:#F8FAFC;border:1px solid #374151;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;">✕</button>
        </div>
        <div style="overflow-y:auto;flex:1;padding-right:2px;">${itemsHtml}</div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById("bqCloseNoticeBoard").addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
  }

  function injectNoticeBoardIntoMenu() {
    if (isEntryOrLoginPage) return;
    const existingLi = document.getElementById("bqMenuNoticeBoardLi");
    if (isNoticeBlockedNow()) {
      if (existingLi) existingLi.style.display = "none";
      return;
    }
    if (existingLi) {
      existingLi.style.display = "";
      return;
    }
    const navLinks = document.querySelector(".nav-links");
    if (!navLinks) return;
    const li = document.createElement("li");
    li.id = "bqMenuNoticeBoardLi";
    li.innerHTML = `<a href="#notice-board" id="bqMenuNoticeBoardLink" style="display:inline-flex;align-items:center;gap:8px;"><svg class="ui-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span>Notice Board</span><span id="bqNoticeMenuItemDot" style="display:none;width:8px;height:8px;border-radius:50%;background:#EF4444;"></span></a>`;
    navLinks.appendChild(li);
    document.getElementById("bqMenuNoticeBoardLink").addEventListener("click", (e) => {
      e.preventDefault();
      navLinks.classList.remove("open");
      openNoticeBoardModal();
    });
  }

  // ---------- 5. TEACHER NOTICE PUBLISHER (ONLY VISIBLE WHEN LOGGED IN & ENABLED BY ADMIN, THEME-AWARE) ----------
  function syncTeacherLoginNoticeGate(cfg) {
    if (!isTeacherPage) return;
    const loggedIn = isTeacherLoggedInUI();
    const menuLi = document.getElementById("bqMenuNoticeBoardLi");

    if (!loggedIn) {
      if (menuLi) menuLi.style.display = "none";
      const redDot = document.getElementById("bqMenuRedDot");
      if (redDot) redDot.remove();
      const itemDot = document.getElementById("bqNoticeMenuItemDot");
      if (itemDot) itemDot.style.display = "none";
      removeNoticeUI();
      const nbModal = document.getElementById("bqNoticeBoardModal");
      if (nbModal) nbModal.remove();
      const card = document.getElementById("bqTeacherNoticeCard");
      if (card) card.style.display = "none";
      lastTeacherLoggedInState = false;
      return;
    }

    // Teacher is logged in: show Notice Board menu item & sync notices
    injectNoticeBoardIntoMenu();
    const activeLi = document.getElementById("bqMenuNoticeBoardLi");
    if (activeLi) activeLi.style.display = "";

    const effectiveCfg = cfg || lastConfig;
    updateMenuRedDot(effectiveCfg);
    if (lastTeacherLoggedInState !== true && effectiveCfg) {
      handleNoticeDisplay(effectiveCfg);
    }
    syncTeacherNoticePermission(effectiveCfg);
    lastTeacherLoggedInState = true;
  }

  function styleTeacherNoticeCardTheme() {
    const card = document.getElementById("bqTeacherNoticeCard");
    if (!card) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    card.style.background = isDark ? "#121215" : "#FFFFFF";
    card.style.borderColor = isDark ? "#27272A" : "#E2E8F0";
    card.style.color = isDark ? "#FAFAFA" : "#0F172A";
    card.style.boxShadow = isDark ? "0 8px 24px rgba(0,0,0,0.35)" : "0 4px 16px rgba(15,23,42,0.06)";

    const status = document.getElementById("bqTeacherNoticeStatus");
    if (status) {
      status.style.color = isDark ? "#A1A1AA" : "#64748B";
    }
    const inp = document.getElementById("bqTeacherNoticeInput");
    if (inp) {
      inp.style.background = isDark ? "#09090B" : "#F8FAFC";
      inp.style.borderColor = isDark ? "#27272A" : "#CBD5E1";
      inp.style.color = isDark ? "#FAFAFA" : "#0F172A";
    }
  }

  function injectTeacherNoticeBox() {
    if (!isTeacherPage || document.getElementById("bqTeacherNoticeCard")) return;
    const mainTarget = document.querySelector("main, .teacher-main");
    const footer = document.querySelector("footer");

    const card = document.createElement("section");
    card.id = "bqTeacherNoticeCard";
    // Hidden by default until BOTH teacher is logged in AND Admin has enabled teacher notices!
    card.style.cssText = [
      "display:none",
      "max-width:1200px", "width:calc(100% - 32px)", "margin:18px auto 24px", "padding:18px 20px",
      "border-radius:14px", "border:1px solid #E2E8F0",
      "background:#FFFFFF", "color:#0F172A",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
      "box-sizing:border-box"
    ].join(";");
    card.innerHTML = `
      <h3 style="font-size:1.02rem;margin:0 0 6px;display:inline-flex;align-items:center;gap:7px;color:inherit;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span>Publish Student Notice (Teacher)</span></h3>
      <p id="bqTeacherNoticeStatus" style="font-size:0.82rem;margin:0 0 12px;">
        Post exam or class notices to the student Notice Board.
      </p>
      <div id="bqTeacherNoticeFormWrap">
        <input type="text" id="bqTeacherNoticeInput" placeholder="Write a short notice for students..." style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #CBD5E1;font-size:0.88rem;margin-bottom:10px;box-sizing:border-box;" />
        <button type="button" id="bqTeacherNoticeBtn" style="padding:9px 16px;border-radius:10px;border:none;background:#0F766E;color:#FFFFFF;font-weight:700;font-size:0.85rem;cursor:pointer;">Publish Notice</button>
      </div>
      <p id="bqTeacherNoticeMsg" style="font-size:0.82rem;margin:8px 0 0;"></p>
    `;

    if (mainTarget) {
      mainTarget.appendChild(card);
    } else if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(card, footer);
    } else {
      document.body.appendChild(card);
    }

    styleTeacherNoticeCardTheme();

    // Auto-update theme colors whenever user toggles Light / Dark / Auto
    if (typeof MutationObserver !== "undefined") {
      const themeObs = new MutationObserver(() => styleTeacherNoticeCardTheme());
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    // Re-check visibility when teacher logs in / logs out
    setInterval(() => syncTeacherLoginNoticeGate(lastConfig), 700);

    document.getElementById("bqTeacherNoticeBtn").addEventListener("click", async () => {
      const cfg = lastConfig || {};
      const msgEl = document.getElementById("bqTeacherNoticeMsg");
      if (cfg.allowTeacherNotices !== true) {
        syncTeacherNoticePermission(cfg);
        return;
      }
      const input = document.getElementById("bqTeacherNoticeInput");
      const txt = (input.value || "").trim();
      if (!txt) return;
      msgEl.style.color = "#64748B";
      msgEl.textContent = "Publishing...";
      try {
        let tToken = "";
        try {
          tToken = sessionStorage.getItem("bq_teacher_token_v1") || "";
          if (!tToken) {
            for (const store of [sessionStorage, localStorage]) {
              for (let i = 0; i < store.length; i++) {
                const k = store.key(i) || "";
                if (/teacher/i.test(k) && /token|session|auth/i.test(k)) {
                  const v = store.getItem(k) || "";
                  if (v && v.includes(".") && v.length > 30 && v.charCodeAt(0) !== 123) { tToken = v; break; }
                  try {
                    const obj = JSON.parse(v);
                    if (obj && typeof obj.token === "string" && obj.token.includes(".")) { tToken = obj.token; break; }
                  } catch (e) {}
                }
              }
              if (tToken) break;
            }
          }
        } catch (e) {}

        const putRes = await fetch("/api/admin-config", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + tToken
          },
          body: JSON.stringify({ action: "teacher_notice", text: txt, token: tToken })
        });
        if (putRes.ok) {
          input.value = "";
          msgEl.style.color = "#10B981";
          msgEl.textContent = "Notice published to students!";
        } else {
          const errData = await putRes.json().catch(() => ({}));
          msgEl.style.color = "#EF4444";
          msgEl.textContent = errData.error || "Please log out and sign in again to publish notices.";
        }
      } catch (e) {
        msgEl.style.color = "#EF4444";
        msgEl.textContent = "Network error.";
      }
    });
  }

  function syncTeacherNoticePermission(cfg) {
    if (!isTeacherPage) return;
    const card = document.getElementById("bqTeacherNoticeCard");
    if (!card) return;
    const allowed = !!(cfg && cfg.allowTeacherNotices === true);
    const loggedIn = isTeacherLoggedInUI();

    if (!allowed || !loggedIn) {
      card.style.display = "none";
    } else {
      card.style.display = "block";
      styleTeacherNoticeCardTheme();
    }
  }

  // ---------- 6. PREMIUM FULL-PAGE ROBOT MAINTENANCE OVERLAY (V74) ----------
  let maintTimerInterval = null;

  let maintToolSwapInterval = null;

  function getRobotSvgHtml(size) {
    const h = size || 148;
    const w = Math.round(h * 1.55);
    return `
      <svg id="bqMaintRobotSvg" width="${w}" height="${h}" viewBox="0 0 250 160" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
        <style>
          @keyframes bqBotBob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
          @keyframes bqArmFix {
            0%,100%{transform:rotate(-8deg)}
            25%{transform:rotate(14deg)}
            50%{transform:rotate(-6deg)}
            75%{transform:rotate(16deg)}
          }
          @keyframes bqArmReach {
            0%{transform:rotate(0deg)}
            45%{transform:rotate(58deg) translate(4px, 14px)}
            100%{transform:rotate(-6deg)}
          }
          @keyframes bqArcFlash {
            0%, 22%, 42%, 70%, 100% { opacity: 0; transform: scale(0.55); }
            9% { opacity: 1; transform: scale(1.22); }
            15% { opacity: 0.35; transform: scale(0.8); }
            52% { opacity: 0.96; transform: scale(1.18); }
            59% { opacity: 0.15; transform: scale(0.65); }
          }
          @keyframes bqZigZapA {
            0%, 18%, 46%, 64%, 100% { opacity: 0; }
            8%, 14%, 51%, 57% { opacity: 1; }
          }
          @keyframes bqZigZapB {
            0%, 30%, 68%, 86%, 100% { opacity: 0; }
            34%, 40%, 73%, 79% { opacity: 0.95; }
          }
          @keyframes bqFlySpark1 {
            0%, 5% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            13% { opacity: 1; }
            42% { opacity: 0; transform: translate(-17px, -13px) scale(1); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark2 {
            0%, 7% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            15% { opacity: 1; }
            45% { opacity: 0; transform: translate(16px, -15px) scale(1); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark3 {
            0%, 9% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            17% { opacity: 0.95; }
            48% { opacity: 0; transform: translate(-15px, 16px) scale(0.95); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark4 {
            0%, 48% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            56% { opacity: 1; }
            86% { opacity: 0; transform: translate(17px, 14px) scale(1); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark5 {
            0%, 50% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            58% { opacity: 0.95; }
            90% { opacity: 0; transform: translate(-8px, 20px) scale(0.95); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark6 {
            0%, 52% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            60% { opacity: 0.95; }
            92% { opacity: 0; transform: translate(9px, 21px) scale(0.95); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark7 {
            0%, 10% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            18% { opacity: 0.95; }
            46% { opacity: 0; transform: translate(3px, -18px) scale(0.95); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark8 {
            0%, 32% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            40% { opacity: 0.95; }
            68% { opacity: 0; transform: translate(-18px, 2px) scale(0.95); }
            100% { opacity: 0; }
          }
          @keyframes bqFlySpark9 {
            0%, 70% { opacity: 0; transform: translate(0, 0) scale(0.65); }
            78% { opacity: 0.95; }
            98% { opacity: 0; transform: translate(18px, -2px) scale(0.95); }
            100% { opacity: 0; }
          }
          @keyframes bqLidPop { 0%,100%{transform:rotate(0deg)} 45%{transform:rotate(-28deg)} }
          @keyframes bqLedBlink { 0%,100%{opacity:0.28} 50%{opacity:1} }
          @keyframes bqBreakerFlipA { 0%,45%{transform:translateY(0)} 55%,95%{transform:translateY(6px)} 100%{transform:translateY(0)} }
          @keyframes bqBreakerFlipB { 0%,45%{transform:translateY(0)} 55%,95%{transform:translateY(-6px)} 100%{transform:translateY(0)} }
          @keyframes bqBoltTurn { 0%,100%{transform:rotate(0deg)} 25%{transform:rotate(22deg)} 50%{transform:rotate(-12deg)} 75%{transform:rotate(28deg)} }
          @keyframes bqFiberFlowA { 0%{stroke-dashoffset:56} 100%{stroke-dashoffset:0} }
          @keyframes bqFiberFlowB { 0%{stroke-dashoffset:0} 100%{stroke-dashoffset:56} }
          @keyframes bqTradePulse { 0%{stroke-dashoffset:64} 100%{stroke-dashoffset:0} }
          @keyframes bqStatusBarScan { 0%,100%{width:8px;opacity:0.45} 50%{width:18px;opacity:1} }

          .bq-bot-main { animation: bqBotBob 2.6s ease-in-out infinite; }
          .bq-bot-work-arm { transform-origin: 102px 96px; animation: bqArmFix 1.1s ease-in-out infinite; }
          .bq-bot-work-arm.reaching { animation: bqArmReach 0.72s ease-in-out 1; }
          .bq-arc-core { transform-origin: 160px 62px; animation: bqArcFlash 1.05s ease-out infinite; }
          .bq-arc-zig-a { animation: bqZigZapA 1.05s linear infinite; }
          .bq-arc-zig-b { animation: bqZigZapB 1.05s linear infinite; }
          .bq-fly-1 { animation: bqFlySpark1 1.05s ease-out infinite; }
          .bq-fly-2 { animation: bqFlySpark2 1.05s ease-out infinite; }
          .bq-fly-3 { animation: bqFlySpark3 1.05s ease-out infinite; }
          .bq-fly-4 { animation: bqFlySpark4 1.05s ease-out infinite; }
          .bq-fly-5 { animation: bqFlySpark5 1.05s ease-out infinite; }
          .bq-fly-6 { animation: bqFlySpark6 1.05s ease-out infinite; }
          .bq-fly-7 { animation: bqFlySpark7 1.05s ease-out infinite; }
          .bq-fly-8 { animation: bqFlySpark8 1.05s ease-out infinite; }
          .bq-fly-9 { animation: bqFlySpark9 1.05s ease-out infinite; }
          .bq-box-lid { transform-origin: 120px 124px; }
          .bq-box-lid.open { animation: bqLidPop 0.72s ease-in-out 1; }
          .bq-led-1 { animation: bqLedBlink 0.9s ease-in-out infinite; }
          .bq-led-2 { animation: bqLedBlink 0.9s ease-in-out 0.3s infinite; }
          .bq-led-3 { animation: bqLedBlink 0.9s ease-in-out 0.6s infinite; }
          .bq-status-scan { animation: bqStatusBarScan 1.4s ease-in-out infinite; }
          .bq-brk-a { animation: bqBreakerFlipA 2.2s ease-in-out infinite; }
          .bq-brk-b { animation: bqBreakerFlipB 2.2s ease-in-out infinite; }
          .bq-bolt-hex { transform-origin: 164px 64px; animation: bqBoltTurn 1.1s ease-in-out infinite; }
          .bq-fiber-cyan { stroke-dasharray: 14 42; animation: bqFiberFlowA 1.15s linear infinite; }
          .bq-fiber-amber { stroke-dasharray: 14 42; animation: bqFiberFlowB 1.35s linear infinite; }
          .bq-trade-wave { stroke-dasharray: 18 46; animation: bqTradePulse 1.05s linear infinite; }
        </style>

        <!-- Ground shadow -->
        <ellipse cx="125" cy="148" rx="96" ry="7.5" fill="rgba(16,185,129,0.14)"/>

        <!-- Wall-Mounted Electrical / Server Control Panel on the Right -->
        <g id="bqElectricalPanel">
          <!-- Wall mounting plate -->
          <rect x="148" y="18" width="84" height="114" rx="10" fill="#0F172A" stroke="#334155" stroke-width="2.5"/>
          <!-- Inner recessed panel -->
          <rect x="155" y="25" width="70" height="100" rx="6" fill="#1E293B" stroke="#475569" stroke-width="1.5"/>

          <!-- Top status header & sequential blinking LEDs -->
          <rect x="161" y="31" width="58" height="14" rx="3" fill="#09090B" stroke="#334155" stroke-width="1"/>
          <circle cx="169" cy="38" r="2.8" fill="#EF4444" class="bq-led-1"/>
          <circle cx="178" cy="38" r="2.8" fill="#F59E0B" class="bq-led-2"/>
          <circle cx="187" cy="38" r="2.8" fill="#10B981" class="bq-led-3"/>
          <rect x="196" y="36" width="16" height="4" rx="1.5" fill="#38BDF8" class="bq-status-scan"/>

          <!-- Circuit breaker switches -->
          <rect x="162" y="51" width="24" height="28" rx="3.5" fill="#0F172A" stroke="#334155" stroke-width="1.2"/>
          <!-- Target Hex Bolt actively turning as Robot repairs it -->
          <circle cx="164" cy="64" r="6.5" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
          <g class="bq-bolt-hex">
            <polygon points="164,59.5 168,61.8 168,66.2 164,68.5 160,66.2 160,61.8" fill="#CBD5E1" stroke="#475569" stroke-width="1"/>
            <circle cx="164" cy="64" r="1.8" fill="#475569"/>
          </g>

          <!-- Secondary bolts on panel corners -->
          <circle cx="160" cy="118" r="2.6" fill="#94A3B8" stroke="#334155" stroke-width="1"/>
          <circle cx="220" cy="118" r="2.6" fill="#94A3B8" stroke="#334155" stroke-width="1"/>
          <circle cx="220" cy="54" r="2.6" fill="#94A3B8" stroke="#334155" stroke-width="1"/>

          <!-- Animated Breaker Toggles (switching up & down) -->
          <rect x="192" y="51" width="26" height="28" rx="3.5" fill="#0F172A" stroke="#334155" stroke-width="1.2"/>
          <rect x="196" y="55" width="7" height="10" rx="1.5" fill="#10B981" class="bq-brk-a"/>
          <rect x="207" y="63" width="7" height="10" rx="1.5" fill="#EF4444" class="bq-brk-b"/>

          <!-- Live Fiber-Optic / Trading-Wave Signal Bay -->
          <rect x="162" y="85" width="56" height="26" rx="3.5" fill="#09090B" stroke="#334155" stroke-width="1.2"/>
          <!-- Dim base wire tracks -->
          <path d="M166 91 C174 91, 175 104, 184 104 C193 104, 195 91, 214 91" stroke="#38BDF8" stroke-width="1.6" stroke-opacity="0.28" fill="none" stroke-linecap="round"/>
          <path d="M166 104 C176 104, 179 91, 189 91 C199 91, 202 104, 214 104" stroke="#F59E0B" stroke-width="1.6" stroke-opacity="0.28" fill="none" stroke-linecap="round"/>
          <polyline points="166,98 173,98 178,89 184,106 190,90 196,105 202,92 208,101 214,96" stroke="#10B981" stroke-width="1.5" stroke-opacity="0.28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Bright traveling fiber-optic & trading-style light pulses flowing up & down -->
          <path d="M166 91 C174 91, 175 104, 184 104 C193 104, 195 91, 214 91" stroke="#7DD3FC" stroke-width="2.2" fill="none" stroke-linecap="round" class="bq-fiber-cyan"/>
          <path d="M166 104 C176 104, 179 91, 189 91 C199 91, 202 104, 214 104" stroke="#FBBF24" stroke-width="2.2" fill="none" stroke-linecap="round" class="bq-fiber-amber"/>
          <polyline points="166,98 173,98 178,89 184,106 190,90 196,105 202,92 208,101 214,96" stroke="#34D399" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round" class="bq-trade-wave"/>

          <!-- High-voltage mini icon -->
          <path d="M189 115 L186 120 H189.5 L188 124 L193 118.5 H189.5 Z" fill="#FBBF24"/>
        </g>

        <!-- Red Toolbox on the floor between Robot & Wall Panel -->
        <g id="bqToolbox">
          <rect x="118" y="124" width="46" height="23" rx="4.5" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2"/>
          <rect x="123" y="133" width="36" height="4.5" rx="2" fill="#991B1B"/>
          <rect x="137" y="127" width="8" height="6" rx="1.5" fill="#E2E8F0"/>
          <g id="bqToolboxLid" class="bq-box-lid">
            <rect x="116" y="118" width="50" height="7" rx="2.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.6"/>
            <path d="M134 118 V113.5 C134 112 135.2 111 136.8 111 H145.2 C146.8 111 148 112 148 113.5 V118" stroke="#CBD5E1" stroke-width="2.2" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Robot -->
        <g class="bq-bot-main">
          <!-- Antenna -->
          <line x1="74" y1="22" x2="74" y2="38" stroke="#10B981" stroke-width="4" stroke-linecap="round"/>
          <circle cx="74" cy="18" r="6" fill="#F59E0B"/>
          <!-- Head -->
          <rect x="38" y="38" width="72" height="46" rx="14" fill="#1E293B" stroke="#10B981" stroke-width="3"/>
          <rect x="48" y="49" width="52" height="24" rx="8" fill="#0F172A"/>
          <!-- Eyes looking slightly right toward the electrical panel -->
          <circle cx="65" cy="61" r="5" fill="#38BDF8"/>
          <circle cx="89" cy="61" r="5" fill="#38BDF8"/>
          <!-- Torso -->
          <rect x="46" y="88" width="56" height="42" rx="12" fill="#1E293B" stroke="#334155" stroke-width="3"/>
          <rect x="58" y="100" width="32" height="16" rx="5" fill="#0F172A"/>
          <circle cx="66" cy="108" r="3" fill="#10B981"/>
          <circle cx="74" cy="108" r="3" fill="#F59E0B"/>
          <circle cx="82" cy="108" r="3" fill="#38BDF8"/>
          <!-- Left Arm -->
          <path d="M46 97 L28 110" stroke="#64748B" stroke-width="7" stroke-linecap="round"/>
          <circle cx="26" cy="111" r="4" fill="#94A3B8"/>

          <!-- Right Working Arm + Dynamic Swappable Spanner Tool reaching the Wall Panel Bolt -->
          <g id="bqRobotWorkArm" class="bq-bot-work-arm">
            <path d="M102 95 L132 80" stroke="#64748B" stroke-width="7" stroke-linecap="round"/>
            <circle cx="133" cy="79" r="4" fill="#94A3B8"/>
            <g id="bqRobotActiveTool" transform="translate(133,79) rotate(-28)">
              <rect x="0" y="-2.6" width="24" height="5.2" rx="2" fill="#CBD5E1"/>
              <path d="M22 -7 A7 7 0 1 1 22 7 L22 3.2 L26 1.8 L26 -1.8 L22 -3.2 Z" fill="#E2E8F0"/>
              <path d="M2 -6 A6 6 0 1 0 2 6 L2 2.8 L-2 1.5 L-2 -1.5 L2 -2.8 Z" fill="#94A3B8"/>
            </g>
          </g>

          <!-- Enhanced Medium-Plus Golden-White Wire Spark Burst -->
          <g id="bqRobotSpark">
            <!-- Glowing pinpoint flash core -->
            <g class="bq-arc-core">
              <circle cx="160" cy="62" r="8.8" fill="rgba(56,189,248,0.28)"/>
              <circle cx="160" cy="62" r="5" fill="rgba(250,204,21,0.78)"/>
              <circle cx="160" cy="62" r="2.4" fill="#FFFFFF"/>
            </g>

            <!-- Crackling short-circuit arcs at contact point -->
            <g class="bq-arc-zig-a">
              <polyline points="152,65 157,59 161,63 166,57" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <polyline points="152,65 157,59 161,63 166,57" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <g class="bq-arc-zig-b">
              <polyline points="154,57 159,62 162,59 167,65" fill="none" stroke="#FACC15" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <polyline points="154,57 159,62 162,59 167,65" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>
            </g>

            <!-- Golden-White Radial Spark Streaks -->
            <line x1="158" y1="60" x2="150" y2="54" stroke="#FEF08A" stroke-width="1.65" stroke-linecap="round" class="bq-fly-1"/>
            <line x1="162" y1="60" x2="170" y2="53" stroke="#FDE047" stroke-width="1.65" stroke-linecap="round" class="bq-fly-2"/>
            <polyline points="158,64 152,70 150,74" fill="none" stroke="#FBBF24" stroke-width="1.55" stroke-linecap="round" class="bq-fly-3"/>
            <polyline points="162,64 169,70 171,74" fill="none" stroke="#FEF08A" stroke-width="1.55" stroke-linecap="round" class="bq-fly-4"/>
            <polyline points="159,65 156,73 154,78" fill="none" stroke="#FDBA74" stroke-width="1.45" stroke-linecap="round" class="bq-fly-5"/>
            <polyline points="161,65 165,73 167,78" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" class="bq-fly-6"/>
            <line x1="160" y1="59" x2="161" y2="50" stroke="#FFFFFF" stroke-width="1.45" stroke-linecap="round" class="bq-fly-7"/>
            <line x1="157" y1="62" x2="149" y2="63" stroke="#7DD3FC" stroke-width="1.45" stroke-linecap="round" class="bq-fly-8"/>
            <line x1="163" y1="62" x2="171" y2="61" stroke="#FACC15" stroke-width="1.45" stroke-linecap="round" class="bq-fly-9"/>
          </g>
        </g>
      </svg>
    `;
  }

  const BQ_SPANNER_TOOLS = [
    // 1. Open-end / Double-end Spanner
    '<rect x="0" y="-2.6" width="24" height="5.2" rx="2" fill="#CBD5E1"/><path d="M22 -7 A7 7 0 1 1 22 7 L22 3.2 L26 1.8 L26 -1.8 L22 -3.2 Z" fill="#E2E8F0"/><path d="M2 -6 A6 6 0 1 0 2 6 L2 2.8 L-2 1.5 L-2 -1.5 L2 -2.8 Z" fill="#94A3B8"/>',
    // 2. Ring Spanner
    '<rect x="0" y="-2.3" width="24" height="4.6" rx="2" fill="#CBD5E1"/><circle cx="25" cy="0" r="6" fill="none" stroke="#E2E8F0" stroke-width="3"/><circle cx="0" cy="0" r="4.5" fill="none" stroke="#94A3B8" stroke-width="2.5"/>',
    // 3. Adjustable Spanner
    '<rect x="-2" y="-3" width="22" height="6" rx="2.5" fill="#94A3B8"/><path d="M19 -8 H27 V-3 H23 V3 H28 V7 H19 Z" fill="#E2E8F0"/><rect x="19" y="-2" width="4" height="4" rx="1" fill="#F59E0B"/>',
    // 4. "T" Socket Spanner
    '<rect x="-1" y="-11" width="4.2" height="22" rx="2" fill="#38BDF8"/><rect x="1" y="-2.2" width="24" height="4.4" rx="1.8" fill="#CBD5E1"/><rect x="23" y="-4.5" width="7" height="9" rx="2" fill="#E2E8F0"/>',
    // 5. Allen Key (L-shaped Hex)
    '<path d="M0 0 H22 V-10" fill="none" stroke="#E2E8F0" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>',
    // 6. Combination / Socket Spanner
    '<rect x="0" y="-2.5" width="22" height="5" rx="2" fill="#CBD5E1"/><rect x="20" y="-5" width="9" height="10" rx="2.5" fill="#E2E8F0" stroke="#64748B" stroke-width="1.2"/><circle cx="0" cy="0" r="4.5" fill="none" stroke="#94A3B8" stroke-width="2.4"/>'
  ];

  function startRobotToolCycle() {
    if (maintToolSwapInterval) { clearInterval(maintToolSwapInterval); maintToolSwapInterval = null; }
    let lastIdx = 0;
    maintToolSwapInterval = setInterval(() => {
      const arm = document.getElementById("bqRobotWorkArm");
      const toolSlot = document.getElementById("bqRobotActiveTool");
      const lid = document.getElementById("bqToolboxLid");
      if (!arm || !toolSlot) return;

      // Reach into toolbox & pop lid
      arm.classList.add("reaching");
      if (lid) lid.classList.add("open");

      setTimeout(() => {
        let nextIdx = Math.floor(Math.random() * BQ_SPANNER_TOOLS.length);
        if (nextIdx === lastIdx) nextIdx = (nextIdx + 1) % BQ_SPANNER_TOOLS.length;
        lastIdx = nextIdx;
        if (toolSlot) toolSlot.innerHTML = BQ_SPANNER_TOOLS[nextIdx];
      }, 340);

      setTimeout(() => {
        arm.classList.remove("reaching");
        if (lid) lid.classList.remove("open");
      }, 740);
    }, 3400);
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${h} : ${m} : ${s}`;
  }

  function showMaintenanceScreen(msg, untilTs) {
    const endTs = Number(untilTs) || 0;
    // If timed maintenance has already expired, auto-clear immediately
    if (endTs > 0 && Date.now() >= endTs) {
      hideMaintenanceScreen();
      return;
    }
    try { localStorage.setItem("bq_maint_active_v1", "1"); localStorage.setItem("bq_maint_cache_v1", JSON.stringify({ msg: msg || "", until: endTs })); } catch (e) {}

    let ov = document.getElementById("bqMaintenanceOverlay");
    const safeMsg = escHtml(msg || "BongoQuiz-Gk-এর সিস্টেম ও প্রশ্নব্যাংক আপডেট চলছে। খুব শীঘ্রই ফিরে আসছি!");
    const isTimed = endTs > Date.now();

    if (!ov) {
      ov = document.createElement("div");
      ov.id = "bqMaintenanceOverlay";
      ov.style.cssText = [
        "position:fixed", "inset:0", "z-index:999999",
        "background:radial-gradient(circle at top, #0F172A 0%, #09090B 72%)",
        "color:#F8FAFC", "overflow-y:auto",
        "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
        "padding:24px 18px", "text-align:center",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      document.body.appendChild(ov);
      document.body.style.overflow = "hidden";
    }

    ov.innerHTML = `
      <div style="max-width:460px;width:100%;background:rgba(17,24,39,0.92);border:1px solid rgba(51,65,85,0.85);border-top:4px solid #10B981;border-radius:22px;padding:28px 22px;box-shadow:0 24px 60px rgba(0,0,0,0.55);">
        <div style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);color:#FBBF24;font-size:0.74rem;font-weight:800;letter-spacing:0.04em;margin-bottom:14px;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-2px;"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg> <span>SYSTEM MAINTENANCE</span>
        </div>
        ${getRobotSvgHtml(128)}
        <h2 style="font-size:1.32rem;font-weight:800;color:#F8FAFC;margin:10px 0 8px;">ওয়েবসাইট মেইনটেনেন্স চলছে</h2>
        <div style="background:rgba(15,23,42,0.85);border:1px solid #1E293B;border-radius:12px;padding:12px 14px;margin:12px 0 16px;text-align:left;">
          <div style="font-size:0.72rem;font-weight:700;color:#10B981;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">কারণ (Reason)</div>
          <p id="bqMaintReasonText" style="margin:0;color:#E2E8F0;font-size:0.9rem;line-height:1.58;">${safeMsg}</p>
        </div>
        <div id="bqMaintTimerWrap" style="margin-bottom:18px;">
          ${isTimed
            ? `<div style="font-size:0.76rem;color:#94A3B8;margin-bottom:6px;">আনুমানিক চালু হতে বাকি সময়:</div>
               <div id="bqMaintCountdown" style="display:inline-block;padding:10px 20px;border-radius:12px;background:#0F172A;border:1px solid #10B981;color:#34D399;font-size:1.35rem;font-weight:900;letter-spacing:0.08em;font-variant-numeric:tabular-nums;">${formatCountdown(endTs - Date.now())}</div>`
            : `<div style="display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:12px;background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.35);color:#7DD3FC;font-size:0.84rem;font-weight:700;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> <span>অনির্দিষ্টকালের জন্য</span> (পরবর্তী ঘোষণা না দেওয়া পর্যন্ত)</div>`
          }
        </div>
        
      </div>
      <a href="admin.html" style="margin-top:18px;color:#64748B;font-size:0.75rem;text-decoration:none;">Admin Access</a>
    `;

    startRobotToolCycle();
    if (maintTimerInterval) { clearInterval(maintTimerInterval); maintTimerInterval = null; }
    if (isTimed) {
      maintTimerInterval = setInterval(() => {
        const rem = endTs - Date.now();
        if (rem <= 0) {
          clearInterval(maintTimerInterval);
          maintTimerInterval = null;
          hideMaintenanceScreen();
          return;
        }
        const el = document.getElementById("bqMaintCountdown");
        if (el) el.textContent = formatCountdown(rem);
      }, 1000);
    }
  }

  function hideMaintenanceScreen() {
    if (maintTimerInterval) { clearInterval(maintTimerInterval); maintTimerInterval = null; }
    if (maintToolSwapInterval) { clearInterval(maintToolSwapInterval); maintToolSwapInterval = null; }
    try { localStorage.removeItem("bq_maint_active_v1"); localStorage.removeItem("bq_maint_cache_v1"); } catch (e) {}
    const curtain = document.getElementById("bqMaintBlankCurtain");
    if (curtain) curtain.remove();
    const ov = document.getElementById("bqMaintenanceOverlay");
    if (ov) { ov.remove(); document.body.style.overflow = ""; }
  }

  function setAdminPreviewPill(show) {
    const existing = document.getElementById("bqAdminPreviewPill");
    if (!show) { if (existing) existing.remove(); return; }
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
      if (soloTab && !soloTab.classList.contains("active")) soloTab.click();
    }
  }

  function renderConfig(cfg) {
    if (!cfg || typeof cfg !== "object") return;
    lastConfig = cfg;
    const serialized = JSON.stringify(cfg);
    if (serialized === lastConfigStr) {
      applyDynamicFeatureStyles();
      syncTeacherLoginNoticeGate(cfg);
      updateMenuRedDot(cfg);
      syncTeacherNoticePermission(cfg);
      if (typeof window.__bqEnforceModeration === "function") {
        try { window.__bqEnforceModeration(cfg); } catch (e) {}
      }
      return;
    }
    lastConfigStr = serialized;

    if (cfg.maintenance) {
      if (isAdminBypassActive()) {
        hideMaintenanceScreen();
        setAdminPreviewPill(true);
      } else {
        setAdminPreviewPill(false);
        showMaintenanceScreen(cfg.maintenanceMsg, cfg.maintenanceUntil);
      }
    } else {
      hideMaintenanceScreen();
      setAdminPreviewPill(false);
    }

    syncTeacherLoginNoticeGate(cfg);
    handleNoticeDisplay(cfg);
    syncTeacherNoticePermission(cfg);
    if (typeof window.__bqEnforceModeration === "function") {
      try { window.__bqEnforceModeration(cfg); } catch (e) {}
    }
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

  // WebView-safe sync: No open EventSource stream (prevents Android WebIntoApp spinner freeze)
  function connectSSE() {}

  // ---------- 7. TOPIC IMAGE AUTO-HEALER (100% OFFLINE SVG ARTWORK) ----------
  function makeTopicSvgDataUri(title, subtitle, c1, c2, accent, iconPath) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="800" height="420" fill="url(#g)"/>
      <circle cx="690" cy="85" r="150" fill="${accent}" opacity="0.14"/>
      <circle cx="110" cy="360" r="120" fill="${accent}" opacity="0.10"/>
      <g transform="translate(565, 115)" stroke="${accent}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">${iconPath}</g>
      <text x="48" y="235" fill="#F8FAFC" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="38" font-weight="800">${escHtml(title)}</text>
      <text x="48" y="278" fill="#CBD5E1" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="21" font-weight="500">${escHtml(subtitle)}</text>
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
    if (!img) return;
    const src = img.getAttribute("src") || "";
    if (src.startsWith("data:image/svg+xml")) return;
    const isLogo = src.includes("icon-") || src.includes("favicon") || !!img.closest(".logo, .brand, header, nav");
    if (isLogo) return;
    const card = img.closest(".topic-card, .topic-detail-hero, .dept-card, .carousel-card, article, section");
    const hint = (img.alt || "") + " " + (card ? card.textContent.slice(0, 140) : "");
    img.src = pickTopicArtwork(hint);
    img.style.objectFit = "cover";
    img.style.display = "block";
    img.style.width = "100%";
  }

  function scanAndHealImages() {
    document.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (src.startsWith("data:image/svg+xml")) return;
      if (img.dataset.bqBound !== "1") {
        img.dataset.bqBound = "1";
        img.addEventListener("error", () => healImage(img));
      }
      if (!src || (img.complete && img.naturalWidth === 0)) {
        healImage(img);
      }
    });
  }

  function startAll() {
    scanAndHealImages();
    setTimeout(scanAndHealImages, 800);
    setTimeout(scanAndHealImages, 2500);
    if (typeof MutationObserver !== "undefined") {
      let imgScanTimer = null;
      const obs = new MutationObserver(() => {
        if (imgScanTimer) return;
        imgScanTimer = setTimeout(() => {
          imgScanTimer = null;
          scanAndHealImages();
        }, 400);
      });
      obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    }

    if (isAdminPage) return;

    injectNoticeBoardIntoMenu();
    injectTeacherNoticeBox();
    if (isTeacherPage) {
      syncTeacherLoginNoticeGate(lastConfig);
      const triggerGateCheck = () => {
        setTimeout(() => syncTeacherLoginNoticeGate(lastConfig), 120);
        setTimeout(() => syncTeacherLoginNoticeGate(lastConfig), 500);
      };
      document.addEventListener("submit", triggerGateCheck, true);
      document.addEventListener("click", triggerGateCheck, true);
      if (typeof MutationObserver !== "undefined" && document.body) {
        let gateObsTimer = null;
        const gateObs = new MutationObserver(() => {
          if (gateObsTimer) return;
          gateObsTimer = setTimeout(() => {
            gateObsTimer = null;
            syncTeacherLoginNoticeGate(lastConfig);
          }, 150);
        });
        gateObs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] });
      }
    }
    applyDynamicFeatureStyles();
    fetchConfigNow();
    connectSSE();

    setInterval(fetchConfigNow, 5000);
    window.addEventListener("online", () => { applyDynamicFeatureStyles(); fetchConfigNow(); connectSSE(); });
    window.addEventListener("offline", () => {
      if (sseSource) { try { sseSource.close(); } catch (e) {} sseSource = null; }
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


/* ==================== V66: STUDENT, TEACHER & SECURITY FAILED-ATTEMPT LOGGER ==================== */
(function () {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("admin.html")) return;

  const LOGS_BASE = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/activity_logs";

  function getBqDeviceId() {
    try {
      let id = localStorage.getItem("bq_device_id_v1");
      if (!id) {
        id = "DEV-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Date.now().toString(36).slice(-4).toUpperCase();
        localStorage.setItem("bq_device_id_v1", id);
      }
      return id;
    } catch (e) {
      return "DEV-UNKNOWN";
    }
  }

  function postLog(bucket, data) {
    if (!navigator.onLine) return;
    try {
      fetch(`${LOGS_BASE}/${bucket}.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.assign({ time: Date.now(), deviceId: getBqDeviceId() }, data))
      }).catch(() => {});
    } catch (e) {}
  }

  function getStudentProfile() {
    const keys = ["bq_student_profile", "bq_user", "bongoquiz_user", "studentProfile", "bq_profile"];
    for (const k of keys) {
      try {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        const obj = JSON.parse(raw);
        if (obj && (obj.name || obj.studentName || obj.uid)) {
          return {
            name: obj.name || obj.studentName || "Unknown Student",
            department: obj.department || obj.dept || obj.subject || "General",
            uid: obj.uid || obj.specialUid || obj.id || "N/A"
          };
        }
      } catch (e) {}
    }
    return null;
  }

  // 1. Log Student Login immediately (even if they never play a match!)
  function trackStudentLogin() {
    if (path.includes("login.html")) {
      document.addEventListener("submit", (e) => {
        const form = e.target;
        if (!form) return;
        const nameInput = form.querySelector("input[type='text'], #studentName, #nameInput, input[name*='name']");
        const deptInput = form.querySelector("select, #deptSelect, #department");
        const name = nameInput ? nameInput.value.trim() : "";
        const dept = deptInput ? deptInput.value : "General";
        if (name) {
          try {
            sessionStorage.setItem("bq_logged_student_session", "1");
            localStorage.setItem("bq_last_student_name_v1", name);
          } catch (err) {}
          postLog("student_logins", {
            name,
            department: dept || "General",
            uid: "Login Page",
            action: "Student Logged In"
          });
        }
      }, true);
    }

    if (path.includes("main.html") || path.includes("quiz.html")) {
      try {
        if (sessionStorage.getItem("bq_logged_student_session") === "1") return;
      } catch (e) {}
      const prof = getStudentProfile();
      if (prof) {
        try { sessionStorage.setItem("bq_logged_student_session", "1"); } catch (e) {}
        postLog("student_logins", {
          name: prof.name,
          department: prof.department,
          uid: prof.uid,
          action: "Student Entered App"
        });
      }
    }
  }

  // 2. Log Teacher Login, Exam Creation & Failed Teacher Login Attempts (5+ Alert)
  function trackTeacherPortal() {
    if (!path.includes("teacher.html")) return;

    let failCount = 0;
    try { failCount = parseInt(sessionStorage.getItem("bq_teacher_fail_count") || "0", 10) || 0; } catch (e) {}

    document.addEventListener("submit", (e) => {
      const form = e.target;
      if (!form) return;
      const textInput = form.querySelector("input[type='text']");
      const passInput = form.querySelector("input[type='password']");

      // Teacher Sign-In Form
      if (passInput) {
        const triedName = textInput ? (textInput.value.trim() || "Unnamed") : "Unnamed";
        setTimeout(() => {
          // Check if login panel is still visible (meaning login failed) or hidden (meaning success)
          const stillVisible = passInput.offsetParent !== null;
          if (stillVisible) {
            failCount += 1;
            try { sessionStorage.setItem("bq_teacher_fail_count", String(failCount)); } catch (err) {}
            postLog("security_alerts", {
              portal: "Teacher Portal",
              triedName: triedName,
              attemptCount: failCount,
              status: failCount >= 5 ? "5+ Failed Attempts" : "Failed Login Attempt"
            });
          } else {
            failCount = 0;
            try {
              sessionStorage.setItem("bq_teacher_fail_count", "0");
              sessionStorage.setItem("bq_teacher_name", triedName);
              localStorage.setItem("bq_teacher_name_v1", triedName);
            } catch (err) {}
            postLog("teacher_activity", {
              name: triedName,
              action: "Teacher Logged In"
            });
          }
        }, 1200);
        return;
      }

      // Teacher Create Exam Form
      const formText = (form.textContent || "").toLowerCase();
      if (formText.includes("exam") || formText.includes("question") || formText.includes("publish")) {
        const titleInput = form.querySelector("input[type='text']");
        const examTitle = titleInput ? titleInput.value.trim() : "Custom Exam";
        postLog("teacher_activity", {
          name: sessionStorage.getItem("bq_teacher_name") || "Teacher",
          action: "Created Exam: " + (examTitle || "Custom Exam")
        });
      }
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      trackStudentLogin();
      trackTeacherPortal();
    });
  } else {
    trackStudentLogin();
    trackTeacherPortal();
  }
})();


/* ==================== V67: PROMOTIONAL DISCLAIMER, STRICT PRIVACY POLICY & TERMS ==================== */
(function () {
  if (window.location.pathname.toLowerCase().includes("admin.html")) return;

  function openLegalModal(type) {
    const old = document.getElementById("bqLegalModal");
    if (old) old.remove();

    const titles = {
      privacy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;margin-right:6px;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Privacy Policy (Strict)',
      terms: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;margin-right:6px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>Terms & Conditions',
      disclaimer: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;margin-right:6px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>Disclaimer & Promotional Notice'
    };

    const contents = {
      privacy: `
        <p style="margin-bottom:10px;"><strong>Effective Date:</strong> December 2026 • <strong>Platform:</strong> BongoQuiz-Gk</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">1. Information We Collect</h4>
        <p style="margin-bottom:8px;">We only collect minimal educational data required to run the quiz platform: Student Name, Selected Department, Quiz/Exam Scores, Special UID, and basic login/security timestamps.</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">2. How We Use Your Data</h4>
        <p style="margin-bottom:8px;">Your data is strictly used to display personal score history, generate teacher merit lists, and protect the platform from unauthorized login attempts. <strong>We never sell, rent, or share student data with third-party advertisers.</strong></p>
        <h4 style="color:#10B981;margin:12px 0 4px;">3. Local Storage &amp; Security</h4>
        <p style="margin-bottom:8px;">Theme preferences, offline practice cache, and session states are stored locally on your device. Admin &amp; Teacher portals are protected with server-side rate limiting and security logging.</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">4. Data Deletion &amp; Control</h4>
        <p>Students can clear their local profile anytime from their browser/app storage or request removal of exam records through their Teacher/Admin.</p>
      `,
      terms: `
        <p style="margin-bottom:10px;"><strong>Effective Date:</strong> December 2026 • <strong>Platform:</strong> BongoQuiz-Gk</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">1. Educational Purpose Only</h4>
        <p style="margin-bottom:8px;">BongoQuiz-Gk is an independent educational practice platform for college students. It is not officially affiliated with any government board or university.</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">2. Promotional &amp; Question Bank Claims</h4>
        <p style="margin-bottom:8px;">Figures such as <strong>"1,00,000+"</strong> or <strong>"1 Lakh+"</strong> represent the platform's dynamic question-combination engine capacity and are displayed for <strong>promotional &amp; demonstration purposes only</strong>. The verified static question bank is updated periodically.</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">3. Strict Anti-Abuse &amp; Security</h4>
        <p style="margin-bottom:8px;">Unauthorized attempts to access Teacher or Admin portals, automated scraping, or exam manipulation are strictly prohibited and automatically logged for security review.</p>
        <h4 style="color:#10B981;margin:12px 0 4px;">4. Availability &amp; Updates</h4>
        <p>We reserve the right to enable Maintenance Mode, update question sets, or modify features at any time without prior notice.</p>
      `,
      disclaimer: `
        <p style="margin-bottom:10px;"><strong>Important Notice for Students &amp; Visitors:</strong></p>
        <p style="margin-bottom:10px;">1. <strong>Promotional Representation:</strong> Any mention of <em>"1,00,000+ Questions"</em> or <em>"1 Lakh+ Question Bank"</em> across the website is for <strong>advertisement &amp; promotional representation only</strong> (reflecting dynamic round combinations and ongoing expansion).</p>
        <p style="margin-bottom:10px;">2. <strong>No Academic Guarantee:</strong> While we strive for accuracy in all NEP 2020 &amp; West Bengal GK questions, BongoQuiz-Gk does not guarantee exact exam questions or university scores.</p>
        <p>3. <strong>AI &amp; Translation Tools:</strong> Automated Bengali translations and AI explanations are provided as study aids; always verify critical facts with standard textbooks.</p>
      `
    };

    const modal = document.createElement("div");
    modal.id = "bqLegalModal";
    modal.style.cssText = [
      "position:fixed", "inset:0", "z-index:99999",
      "background:rgba(9,9,11,0.68)", "backdrop-filter:blur(4px)",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:16px", "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");

    modal.innerHTML = `
      <div style="max-width:480px;width:100%;max-height:82vh;display:flex;flex-direction:column;background:#111827;color:#F8FAFC;border:1px solid #1F2937;border-top:4px solid #10B981;border-radius:16px;padding:18px;box-shadow:0 22px 48px rgba(0,0,0,0.5);">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid #1F2937;">
          <strong style="font-size:1.02rem;">${titles[type] || "Legal Notice"}</strong>
          <button type="button" id="bqCloseLegalModal" style="background:#1F2937;color:#F8FAFC;border:1px solid #374151;border-radius:8px;padding:5px 11px;font-weight:700;cursor:pointer;">✕</button>
        </div>
        <div style="overflow-y:auto;flex:1;font-size:0.86rem;line-height:1.6;color:#CBD5E1;text-align:left;padding-right:4px;">
          ${contents[type] || ""}
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById("bqCloseLegalModal").addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
  }

  function tagLakhClaims() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (!n.parentElement) continue;
      if (n.parentElement.closest("#bqLegalModal, #bqLegalFooterBar, script, style")) continue;
      if (/(1,00,000\+|1\s*Lakh\+)/i.test(n.nodeValue) && !n.nodeValue.includes("*")) {
        nodes.push(n);
      }
    }
    nodes.forEach((node) => {
      node.nodeValue = node.nodeValue.replace(/(1,00,000\+|1\s*Lakh\+)/gi, "$1*");
    });
  }

  function injectLegalFooter() {
    if (document.getElementById("bqLegalFooterBar")) return;
    const footer = document.querySelector("footer");
    const pathLower = window.location.pathname.toLowerCase();
    const isCardPage = (
      pathLower === "/" || pathLower.endsWith("/") ||
      pathLower.includes("index.html") || pathLower.includes("login.html")
    );
    let target = footer;
    if (!target && isCardPage) {
      target = document.querySelector(".entry-card, .welcome-card, .login-card, .auth-card, .card, main > div, main > section, main");
      if (!target) {
        // Fallback: first visible non-script container inside body
        target = Array.from(document.body.children).find(
          (el) => !["SCRIPT", "STYLE"].includes(el.tagName) && !el.id.startsWith("bq")
        );
      }
    }
    if (!target) target = document.body;

    const box = document.createElement("div");
    box.id = "bqLegalFooterBar";
    box.style.cssText = [
      "margin-top:16px", "padding:12px 16px",
      "border-top:1px solid var(--border, #27272A)",
      "text-align:center", "font-size:0.76rem", "line-height:1.55",
      "color:var(--muted, #94A3B8)",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");

    box.innerHTML = `
      <div style="margin-bottom:8px;">
        * <em>"1,00,000+" / "1 Lakh+" figures are for promotional &amp; dynamic engine representation only.</em>
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
        <a href="#privacy" id="bqOpenPrivacy" style="color:var(--primary, #10B981);font-weight:700;text-decoration:none;">Privacy Policy</a>
        <span>•</span>
        <a href="#terms" id="bqOpenTerms" style="color:var(--primary, #10B981);font-weight:700;text-decoration:none;">Terms &amp; Conditions</a>
        <span>•</span>
        <a href="#disclaimer" id="bqOpenDisclaimer" style="color:var(--primary, #10B981);font-weight:700;text-decoration:none;">Disclaimer</a>
      </div>
    `;

    target.appendChild(box);

    document.getElementById("bqOpenPrivacy").addEventListener("click", (e) => { e.preventDefault(); openLegalModal("privacy"); });
    document.getElementById("bqOpenTerms").addEventListener("click", (e) => { e.preventDefault(); openLegalModal("terms"); });
    document.getElementById("bqOpenDisclaimer").addEventListener("click", (e) => { e.preventDefault(); openLegalModal("disclaimer"); });
  }

  function initLegal() {
    tagLakhClaims();
    injectLegalFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLegal);
  } else {
    initLegal();
  }
})();


/* ==================== V68: UNIFY TEACHER MENU ICONS WITH STUDENT OUTLINE SVGS ==================== */
(function () {
  function unifyMenuIcons() {
    const navLinks = document.querySelectorAll(".nav-links a");
    if (!navLinks.length) return;

    const svgIcons = {
      home: '<svg class="ui-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      profile: '<svg class="ui-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      logout: '<svg class="ui-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
    };

    navLinks.forEach((a) => {
      if (a.querySelector("svg")) return; // Already has clean SVG icon
      const raw = (a.textContent || "").trim();
      const lower = raw.toLowerCase();
      if (lower.includes("home")) {
        a.style.display = "inline-flex";
        a.style.alignItems = "center";
        a.style.gap = "8px";
        a.innerHTML = svgIcons.home + "<span>Home</span>";
      } else if (lower.includes("my profile") || lower.includes("profile")) {
        a.style.display = "inline-flex";
        a.style.alignItems = "center";
        a.style.gap = "8px";
        a.innerHTML = svgIcons.profile + "<span>My Profile</span>";
      } else if (lower.includes("logout")) {
        a.style.display = "inline-flex";
        a.style.alignItems = "center";
        a.style.gap = "8px";
        a.innerHTML = svgIcons.logout + "<span>Logout</span>";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", unifyMenuIcons);
  } else {
    unifyMenuIcons();
  }
})();


/* ==================== V70: ONE-TIME LIFETIME NEW-USER FESTIVE CONFETTI (150 PARTICLES DUAL CANNON) ==================== */
(function () {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("admin.html") || path.includes("teacher.html")) return;

  const DONE_KEY = "bq_welcome_confetti_done_v2";
  const TRIGGER_KEY = "bq_trigger_new_signup_confetti_v2";

  function hasSeenLifetime() {
    try { return localStorage.getItem(DONE_KEY) === "1"; } catch (e) { return true; }
  }

  function markSeenLifetime() {
    try { localStorage.setItem(DONE_KEY, "1"); } catch (e) {}
  }

  // 1. On login page (/login or login.html): Arm trigger on submit OR Continue button click
  if (path.includes("login")) {
    const armTrigger = () => {
      if (!hasSeenLifetime()) {
        try { sessionStorage.setItem(TRIGGER_KEY, "1"); } catch (e) {}
      }
    };
    document.addEventListener("submit", armTrigger, true);
    document.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest("button[type='submit'], #loginBtn, #continueBtn, .btn-primary")) {
        armTrigger();
      }
    }, true);
    return;
  }

  // 2. On main page (/main or main.html): Fire ONCE in lifetime for brand-new sign-ups
  if (!path.includes("main")) return;

  let shouldFire = false;
  try {
    const armed = sessionStorage.getItem(TRIGGER_KEY) === "1";
    sessionStorage.removeItem(TRIGGER_KEY);
    if (!hasSeenLifetime() && (armed || document.referrer.toLowerCase().includes("login"))) {
      shouldFire = true;
    }
  } catch (e) {}

  // Permanently mark lifetime flag so old users & future re-logins never see it again
  markSeenLifetime();

  if (!shouldFire) return;

  function launchFestiveDualConfetti() {
    if (document.getElementById("bqFestiveConfettiCanvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "bqFestiveConfettiCanvas";
    canvas.style.cssText = [
      "position:fixed", "inset:0", "width:100%", "height:100%",
      "pointer-events:none", "z-index:999998"
    ].join(";");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = window.innerWidth;
    let H = window.innerHeight;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    // Dual-Mode High-Contrast Festive Palette (crisp & deep in Light Mode, vivid & glowing in Dark Mode)
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const COLORS = isDark
      ? [
          "#FF3B5C", // Vivid Crimson
          "#FFB800", // Bright Gold
          "#00E5A0", // Neon Emerald
          "#38BDF8", // Electric Sky
          "#FF4FD8", // Hot Magenta
          "#A78BFA", // Bright Violet
          "#FF7A1A", // Vivid Tangerine
          "#22D3EE", // Luminous Cyan
          "#FACC15"  // Bright Yellow
        ]
      : [
          "#C81E1E", // Deep Crimson
          "#B45309", // Deep Amber Gold
          "#047857", // Deep Emerald
          "#1D4ED8", // Deep Royal Blue
          "#BE185D", // Deep Magenta
          "#6D28D9", // Deep Violet
          "#C2410C", // Deep Burnt Orange
          "#0E7490", // Deep Teal Cyan
          "#A16207"  // Deep Ochre
        ];

    const TOTAL = 150;
    const HALF = 75;
    const particles = [];

    function spawnSide(isLeft) {
      const originX = isLeft ? -8 : W + 8;
      const originY = H - 10;
      for (let i = 0; i < HALF; i++) {
        // Angle aimed upward & inward toward upper center
        const deg = isLeft
          ? -(42 + Math.random() * 38)    // -42° to -80°
          : -(100 + Math.random() * 38);  // -100° to -138°
        const rad = (deg * Math.PI) / 180;
        const speed = (H * 0.017) + Math.random() * (H * 0.016);
        const shapeRoll = Math.random();
        const shape = shapeRoll < 0.62 ? "rect" : (shapeRoll < 0.85 ? "ribbon" : "circle");

        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(rad) * speed * (0.75 + Math.random() * 0.55),
          vy: Math.sin(rad) * speed * (0.85 + Math.random() * 0.45),
          w: shape === "ribbon" ? 5 + Math.random() * 4 : 7 + Math.random() * 5,
          h: shape === "ribbon" ? 13 + Math.random() * 7 : 5 + Math.random() * 4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.08 + Math.random() * 0.14,
          swayPhase: Math.random() * Math.PI * 2,
          swayFreq: 0.04 + Math.random() * 0.04,
          swayAmp: 0.4 + Math.random() * 0.9,
          gravity: 0.22 + Math.random() * 0.10, // Medium smooth fall speed
          drag: 0.986,
          alpha: 1
        });
      }
    }

    spawnSide(true);
    spawnSide(false);

    let frame = 0;
    const MAX_FRAMES = 320; // ~5.3s max safety cleanup

    function tick() {
      frame++;
      ctx.clearRect(0, 0, W, H);

      let alive = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy = p.vy * 0.992 + p.gravity;

        // Gentle paper flutter as it falls
        p.swayPhase += p.swayFreq;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.tilt += p.tiltSpeed;

        // Soft fade out as particles approach the bottom third of screen
        if (p.y > H * 0.68) {
          const fadeRatio = Math.max(0, 1 - (p.y - H * 0.68) / (H * 0.36));
          p.alpha = Math.min(p.alpha, fadeRatio);
        }

        if (p.y < H + 30 && p.alpha > 0.02) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.cos(p.tilt)); // 3D paper-flip effect
          ctx.fillStyle = p.color;

          ctx.strokeStyle = isDark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.16)";
          ctx.lineWidth = 0.8;
          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.52, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w * 1.12, p.h * 1.12);
            ctx.strokeRect(-p.w / 2, -p.h / 2, p.w * 1.12, p.h * 1.12);
          }
          ctx.restore();
        }
      }

      if (alive > 0 && frame < MAX_FRAMES) {
        requestAnimationFrame(tick);
      } else {
        window.removeEventListener("resize", resize);
        canvas.remove();
      }
    }

    requestAnimationFrame(tick);
  }

  function runWhenReady() {
    setTimeout(launchFestiveDualConfetti, 280);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runWhenReady);
  } else {
    runWhenReady();
  }
})();


/* ==================== V73: DOMAIN LOCK, BRAND OWNERSHIP GUARD, ANTI-INSPECT & FAINT WATERMARK ==================== */
(function () {
  // Base64-encoded ownership constants (prevents casual find-and-replace cloning)
  const _d = (s) => { try { return atob(s); } catch (e) { return ""; } };
  const ALLOWED_HOSTS = [
    _d("Ym9uZ29xdWl6LWdrLnZlcmNlbC5hcHA="), // bongoquiz-gk.vercel.app
    _d("bG9jYWxob3N0"),                     // localhost
    _d("MTI3LjAuMC4x")                      // 127.0.0.1
  ];
  const BRAND_NAME = _d("Qm9uZ29RdWl6LUdr"); // BongoQuiz-Gk
  const BRAND_KEY = _d("Ym9uZ29xdWl6");      // bongoquiz

  // A. Inject AI-scraper meta tags without affecting Google SEO
  function injectNoAiMeta() {
    if (!document.head || document.getElementById("bqNoAiMeta")) return;
    const m = document.createElement("meta");
    m.id = "bqNoAiMeta";
    m.name = "robots";
    m.content = "noai, noimageai";
    document.head.appendChild(m);
  }

  // B. Domain Lock & Brand Integrity Check
  function enforceOwnership() {
    const host = (window.location.hostname || "").toLowerCase();
    const proto = (window.location.protocol || "").toLowerCase();
    const isLocalFile = proto === "file:" || host === "";
    const isAllowedHost = isLocalFile || ALLOWED_HOSTS.some((h) => host === h || host.endsWith("." + h));

    const titleText = (document.title || "").toLowerCase();
    const bodyText = (document.body ? document.body.innerText || "" : "").toLowerCase();
    const brandTampered = !isLocalFile && !titleText.includes(BRAND_KEY) && !bodyText.includes(BRAND_KEY);

    if (!isAllowedHost || brandTampered) {
      document.documentElement.innerHTML = `
        <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unauthorized Copy — ${BRAND_NAME}</title></head>
        <body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#09090B;color:#FAFAFA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:24px;text-align:center;">
          <div style="max-width:440px;width:100%;background:#111827;border:1px solid #374151;border-top:4px solid #EF4444;border-radius:16px;padding:28px 22px;box-shadow:0 20px 50px rgba(0,0,0,0.5);">
            <div style="display:flex;justify-content:center;margin-bottom:10px;"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
            <h2 style="margin:0 0 10px;font-size:1.25rem;color:#F8FAFC;">Unauthorized Copy Detected</h2>
            <p style="margin:0 0 16px;font-size:0.9rem;line-height:1.6;color:#CBD5E1;">
              This platform is officially registered to <strong>${BRAND_NAME}</strong>. Cloning, rebranding, or hosting this application on an unauthorized domain is strictly prohibited.
            </p>
            <a href="https://${ALLOWED_HOSTS[0]}" style="display:inline-block;padding:10px 20px;border-radius:10px;background:#10B981;color:#052E16;font-weight:800;text-decoration:none;font-size:0.88rem;">
              Visit Official ${BRAND_NAME} →
            </a>
          </div>
        </body>
      `;
      return false;
    }
    return true;
  }

  // C. Anti-Inspect & Right-Click Protection (Allows typing/pasting inside inputs & textareas)
  function enableAntiInspect() {
    document.addEventListener("contextmenu", (e) => {
      if (e.target && e.target.closest && e.target.closest("input, textarea, [contenteditable='true']")) return;
      e.preventDefault();
    });

    document.addEventListener("keydown", (e) => {
      const k = (e.key || "").toUpperCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (
        k === "F12" ||
        (ctrl && e.shiftKey && (k === "I" || k === "J" || k === "C")) ||
        (ctrl && (k === "U" || k === "S"))
      ) {
        e.preventDefault();
        return false;
      }
    });
  }

  // D. Ultra-Faint Background Watermark (3% opacity — invisible while reading, stays in screenshots)
  function injectFaintWatermark() {
    if (document.getElementById("bqFaintWatermark") || !document.body) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const fill = isDark ? "rgba(255,255,255,0.035)" : "rgba(15,23,42,0.032)";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><text x="120" y="85" text-anchor="middle" fill="${fill}" font-family="system-ui,sans-serif" font-size="16" font-weight="700" transform="rotate(-24 120 80)">${BRAND_NAME}</text></svg>`;
    const wm = document.createElement("div");
    wm.id = "bqFaintWatermark";
    wm.setAttribute("aria-hidden", "true");
    wm.style.cssText = [
      "position:fixed", "inset:0", "z-index:99980",
      "pointer-events:none", "user-select:none",
      `background-image:url("data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}")`,
      "background-repeat:repeat"
    ].join(";");
    document.body.appendChild(wm);
  }

  function initShield() {
    injectNoAiMeta();
    if (!enforceOwnership()) return;
    enableAntiInspect();
    injectFaintWatermark();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShield);
  } else {
    initShield();
  }
})();


/* ==================== V74: OFFLINE SERVICE WORKER, CLICK GUARD & ROBOT BUG GUARD ==================== */
(function () {
  const path = window.location.pathname.toLowerCase();
  const isAdmin = path.includes("admin.html");

  // 1. Unregister any old Service Worker to prevent stale offline cache issues
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister().catch(() => {}));
    }).catch(() => {});
  }

  // 2. Offline Click Guard: Prevent WebIntoApp "Web page not available" crash on online-only links
  function showOfflineToast(msg) {
    let t = document.getElementById("bqOfflineGuardToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "bqOfflineGuardToast";
      t.style.cssText = [
        "position:fixed", "bottom:22px", "left:50%", "transform:translateX(-50%)",
        "z-index:999995", "max-width:90vw", "padding:11px 18px", "border-radius:12px",
        "background:#111827", "color:#F8FAFC", "border:1px solid #F59E0B",
        "font-size:0.84rem", "font-weight:700", "box-shadow:0 12px 30px rgba(0,0,0,0.45)",
        "text-align:center", "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.style.display = "none"; }, 3200);
  }

  document.addEventListener("click", (e) => {
    if (navigator.onLine) return;
    const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;
    const href = (link.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;
    const lower = href.toLowerCase();
    // Allow cached offline Solo Quiz & main pages; block external or online-only portals
    e.preventDefault();
    showOfflineToast("No internet connection. Please turn on your internet to continue.");
  }, true);

  // 3. Automatic Bug / Runtime Error Robot Guard (Never show raw broken code to users)
  if (!isAdmin) {
    let bugOverlayShown = false;
    function showRobotBugGuard() {
      if (bugOverlayShown || document.getElementById("bqRobotBugCard")) return;
      bugOverlayShown = true;
      const box = document.createElement("div");
      box.id = "bqRobotBugCard";
      box.style.cssText = [
        "position:fixed", "bottom:18px", "right:16px", "z-index:999990",
        "max-width:300px", "width:calc(100vw - 32px)",
        "background:#111827", "color:#F8FAFC", "border:1px solid #334155",
        "border-left:4px solid #F59E0B", "border-radius:14px", "padding:14px",
        "box-shadow:0 16px 36px rgba(0,0,0,0.45)", "display:flex", "align-items:center", "gap:12px",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      box.innerHTML = `
        <svg width="46" height="46" viewBox="0 0 160 160" fill="none" style="flex-shrink:0;">
          <rect x="44" y="38" width="72" height="46" rx="14" fill="#1E293B" stroke="#F59E0B" stroke-width="5"/>
          <circle cx="68" cy="61" r="6" fill="#38BDF8"/><circle cx="92" cy="61" r="6" fill="#38BDF8"/>
          <rect x="52" y="88" width="56" height="38" rx="12" fill="#1E293B" stroke="#475569" stroke-width="4"/>
          <line x1="112" y1="90" x2="140" y2="66" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
        </svg>
        <div style="flex:1;text-align:left;">
          <div style="font-size:0.82rem;font-weight:800;color:#FBBF24;margin-bottom:3px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-2px;"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg> মেরামত চলছে...</div>
          <div style="font-size:0.75rem;color:#CBD5E1;line-height:1.4;margin-bottom:8px;">এই অংশে সাময়িক ত্রুটি দেখা দিয়েছে। রিলোড করে আবার চেষ্টা করুন।</div>
          <button type="button" onclick="window.location.reload()" style="padding:5px 10px;border-radius:7px;border:none;background:#10B981;color:#052E16;font-size:0.74rem;font-weight:800;cursor:pointer;">রিফ্রেশ করুন</button>
        </div>
      `;
      if (document.body) document.body.appendChild(box);
    }

    window.addEventListener("error", (ev) => {
      // Only trigger on actual script crashes from our own origin, ignore minor image/3rd-party errors
      if (ev && ev.filename && ev.filename.includes(window.location.origin) && ev.error) {
        showRobotBugGuard();
      }
    });
  }
})();


/* ==================== V75: OFFLINE PULL-TO-REFRESH LOCK (PREVENTS WEBINTOAPP 500 ERROR) ==================== */
(function () {
  let ptrStartY = 0;

  function syncOfflineOverscroll() {
    const isOff = !navigator.onLine;
    if (document.documentElement) {
      document.documentElement.style.overscrollBehaviorY = isOff ? "none" : "contain";
    }
    if (document.body) {
      document.body.style.overscrollBehaviorY = isOff ? "none" : "contain";
    }
  }

  window.addEventListener("offline", syncOfflineOverscroll);
  window.addEventListener("online", syncOfflineOverscroll);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncOfflineOverscroll);
  } else {
    syncOfflineOverscroll();
  }

  document.addEventListener("touchstart", (e) => {
    if (!navigator.onLine && e.touches && e.touches.length === 1) {
      ptrStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (navigator.onLine) return;
    if (!e.touches || e.touches.length !== 1) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const currentY = e.touches[0].clientY;
    // If user is at the very top and swipes down while offline, block native Pull-to-Refresh
    if (scrollTop <= 0 && currentY > ptrStartY + 8) {
      e.preventDefault();
    }
  }, { passive: false });
})();


/* ==================== V79: LIVE USER MODERATION (KICK / SUSPEND / PERMANENT BLOCK) ==================== */
(function () {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("admin.html")) return;

  const isTeacherPage = path.includes("teacher");
  const isLoginPage = path.includes("login");
  let modCountdownTimer = null;

  function norm(s) {
    return String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function escM(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function getMyDeviceId() {
    try { return localStorage.getItem("bq_device_id_v1") || ""; } catch (e) { return ""; }
  }

  function getActiveIdentity() {
    if (isTeacherPage) {
      let tName = "";
      try {
        tName = sessionStorage.getItem("bq_teacher_name") || localStorage.getItem("bq_teacher_name_v1") || "";
      } catch (e) {}
      return { role: "teacher", name: tName, deviceId: getMyDeviceId() };
    }
    let sName = "";
    const keys = ["bq_student_profile", "bq_user", "bongoquiz_user", "studentProfile", "bq_profile"];
    for (const k of keys) {
      try {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        const obj = JSON.parse(raw);
        if (obj && (obj.name || obj.studentName)) {
          sName = obj.name || obj.studentName;
          break;
        }
      } catch (e) {}
    }
    if (!sName) {
      try { sName = localStorage.getItem("bq_last_student_name_v1") || ""; } catch (e) {}
    }
    return { role: "student", name: sName, deviceId: getMyDeviceId() };
  }

  function fmtModTime(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${h} : ${m} : ${s}`;
  }

  function clearModOverlay() {
    if (modCountdownTimer) { clearInterval(modCountdownTimer); modCountdownTimer = null; }
    const ov = document.getElementById("bqUserModOverlay");
    if (ov) {
      ov.remove();
      if (!document.getElementById("bqMaintenanceOverlay") && !document.getElementById("bqOfflineOverlay")) {
        document.body.style.overflow = "";
      }
    }
  }

  function showModOverlay(rule) {
    const isPerm = rule.status === "blocked";
    const untilTs = Number(rule.until) || 0;
    if (!isPerm && untilTs > 0 && Date.now() >= untilTs) {
      clearModOverlay();
      return;
    }

    let ov = document.getElementById("bqUserModOverlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "bqUserModOverlay";
      ov.style.cssText = [
        "position:fixed", "inset:0", "z-index:999999",
        "background:radial-gradient(circle at top, #1F1215 0%, #09090B 72%)",
        "color:#F8FAFC", "overflow-y:auto",
        "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
        "padding:24px 18px", "text-align:center",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      document.body.appendChild(ov);
      document.body.style.overflow = "hidden";
    }

    const reasonText = escM(rule.reason || (isPerm
      ? "Your access to BongoQuiz-Gk has been permanently restricted by the Administrator."
      : "Your account is temporarily suspended by the Administrator."));

    ov.innerHTML = `
      <div style="max-width:440px;width:100%;background:rgba(17,24,39,0.95);border:1px solid ${isPerm ? "#991B1B" : "#92400E"};border-top:4px solid ${isPerm ? "#EF4444" : "#F59E0B"};border-radius:20px;padding:28px 22px;box-shadow:0 24px 60px rgba(0,0,0,0.6);">
        <div style="width:58px;height:58px;margin:0 auto 14px;border-radius:16px;background:${isPerm ? "rgba(239,68,68,0.14)" : "rgba(245,158,11,0.14)"};border:1px solid ${isPerm ? "rgba(239,68,68,0.4)" : "rgba(245,158,11,0.4)"};display:flex;align-items:center;justify-content:center;font-size:1.7rem;">
          ${isPerm ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F87171" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>' : '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FBBF24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'}
        </div>
        <h2 style="margin:0 0 8px;font-size:1.28rem;font-weight:800;color:#F8FAFC;">
          ${isPerm ? "Account Permanently Blocked" : "Account Temporarily Suspended"}
        </h2>
        <div style="font-size:0.8rem;color:#94A3B8;margin-bottom:14px;">
          User: <strong style="color:#E2E8F0;">${escM(rule.name || "Account")}</strong> (${rule.role === "teacher" ? "Teacher" : "Student"})
        </div>
        <div style="background:rgba(15,23,42,0.9);border:1px solid #1E293B;border-radius:12px;padding:12px 14px;margin-bottom:16px;text-align:left;">
          <div style="font-size:0.7rem;font-weight:700;color:${isPerm ? "#F87171" : "#FBBF24"};text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Admin Note / Reason</div>
          <p style="margin:0;color:#E2E8F0;font-size:0.88rem;line-height:1.55;">${reasonText}</p>
        </div>
        ${!isPerm && untilTs > Date.now()
          ? `<div style="margin-bottom:18px;">
               <div style="font-size:0.76rem;color:#94A3B8;margin-bottom:6px;">Suspension ends in:</div>
               <div id="bqModCountdown" style="display:inline-block;padding:10px 20px;border-radius:12px;background:#0F172A;border:1px solid #F59E0B;color:#FBBF24;font-size:1.3rem;font-weight:900;letter-spacing:0.08em;font-variant-numeric:tabular-nums;">${fmtModTime(untilTs - Date.now())}</div>
             </div>`
          : `<p style="font-size:0.8rem;color:#94A3B8;margin:0 0 14px;">If you believe this is a mistake, please contact the Administrator.</p>`
        }
        <button type="button" onclick="window.location.reload()" style="width:100%;padding:11px 16px;border-radius:12px;border:1px solid #334155;background:#1E293B;color:#F8FAFC;font-weight:700;font-size:0.86rem;cursor:pointer;">Check Status</button>
      </div>
    `;

    if (modCountdownTimer) { clearInterval(modCountdownTimer); modCountdownTimer = null; }
    if (!isPerm && untilTs > Date.now()) {
      modCountdownTimer = setInterval(() => {
        const rem = untilTs - Date.now();
        if (rem <= 0) {
          clearModOverlay();
          window.location.reload();
          return;
        }
        const el = document.getElementById("bqModCountdown");
        if (el) el.textContent = fmtModTime(rem);
      }, 1000);
    }
  }

  function performKickOut(rule) {
    const kickTs = Number(rule.kickedAt) || 0;
    if (!kickTs) return;
    let lastAck = 0;
    try { lastAck = Number(localStorage.getItem("bq_last_kick_ack_v1") || "0"); } catch (e) {}
    if (kickTs <= lastAck) return;

    try {
      localStorage.setItem("bq_last_kick_ack_v1", String(kickTs));
      if (isTeacherPage) {
        localStorage.removeItem("bq_teacher_name_v1");
        localStorage.removeItem("bq_teacher_session");
        localStorage.removeItem("teacher_auth");
        sessionStorage.clear();
      } else {
        ["bq_student_profile", "bq_user", "bongoquiz_user", "studentProfile", "bq_profile", "bq_last_student_name_v1"].forEach((k) => {
          localStorage.removeItem(k);
        });
        sessionStorage.clear();
      }
      sessionStorage.setItem("bq_kicked_notice_v1", rule.reason || "You were logged out by the Administrator.");
    } catch (e) {}

    if (isTeacherPage) {
      window.location.reload();
    } else if (!isLoginPage) {
      window.location.replace("login.html");
    } else {
      window.location.reload();
    }
  }

  function showKickedBannerIfAny() {
    let msg = "";
    try {
      msg = sessionStorage.getItem("bq_kicked_notice_v1") || "";
      if (msg) sessionStorage.removeItem("bq_kicked_notice_v1");
    } catch (e) {}
    if (!msg) return;
    const banner = document.createElement("div");
    banner.style.cssText = [
      "position:fixed", "top:16px", "left:50%", "transform:translateX(-50%)",
      "z-index:999998", "max-width:92vw", "width:380px",
      "background:#1F1215", "color:#FECACA", "border:1px solid #EF4444",
      "border-radius:14px", "padding:12px 16px", "font-size:0.84rem", "font-weight:700",
      "box-shadow:0 12px 30px rgba(0,0,0,0.5)", "text-align:center",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");
    banner.innerHTML = `<span style="display:inline-flex;align-items:center;gap:8px;justify-content:center;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span>${escM(msg)}</span></span>`;
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 6500);
  }

  window.__bqEnforceModeration = function (cfg) {
    try {
      if (localStorage.getItem("bq_admin_bypass_v1") === "1") {
        clearModOverlay();
        return;
      }
    } catch (e) {}

    const modMap = cfg && cfg.moderation && typeof cfg.moderation === "object" ? cfg.moderation : null;
    if (!modMap) {
      clearModOverlay();
      return;
    }

    const me = getActiveIdentity();
    const myNormName = norm(me.name);
    const myDev = me.deviceId;
    const rules = Object.values(modMap);

    let matched = null;
    for (const r of rules) {
      if (!r || !r.status || r.status === "active") continue;
      const roleOk = !r.role || r.role === "any" || r.role === me.role;
      if (!roleOk) continue;
      const devMatch = !!(r.deviceId && myDev && r.deviceId === myDev);
      const nameMatch = !!(r.name && myNormName && norm(r.name) === myNormName);
      if (devMatch || nameMatch) {
        matched = r;
        break;
      }
    }

    if (!matched) {
      clearModOverlay();
      return;
    }

    if (matched.status === "blocked") {
      showModOverlay(matched);
    } else if (matched.status === "suspended") {
      if (Number(matched.until) > Date.now()) {
        showModOverlay(matched);
      } else {
        clearModOverlay();
      }
    } else if (matched.status === "kicked") {
      clearModOverlay();
      performKickOut(matched);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showKickedBannerIfAny);
  } else {
    showKickedBannerIfAny();
  }
})();


/* ==================== V80: HIDE TEACHER PORTAL LINK FROM STUDENT PORTAL MENU ==================== */
(function () {
  const path = (window.location.pathname || "").toLowerCase();
  const isEntry = path === "/" || path.endsWith("/index.html") || path === "/index";
  const isAdmin = path.includes("admin");
  const isTeacher = path.includes("teacher");
  if (isEntry || isAdmin || isTeacher) return;

  // CSS guard so it never flickers in Student Portal menus
  const st = document.createElement("style");
  st.id = "bqHideTeacherInStudentMenu";
  st.textContent = 'nav a[href*="teacher"], header a[href*="teacher"], .nav-links a[href*="teacher"], .mobile-menu a[href*="teacher"], .drawer a[href*="teacher"], #navMenu a[href*="teacher"], #mobileMenu a[href*="teacher"] { display: none !important; }';
  (document.head || document.documentElement).appendChild(st);

  function scrubTeacherMenuLinks() {
    document.querySelectorAll("a, button").forEach((el) => {
      const href = (el.getAttribute("href") || "").toLowerCase();
      const txt = (el.textContent || "").trim().toLowerCase();
      if (href.includes("teacher") || txt === "teacher portal" || txt === "teacher login") {
        const li = el.closest("li");
        if (li && li.children.length === 1) li.style.display = "none";
        else el.style.display = "none";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scrubTeacherMenuLinks);
  } else {
    scrubTeacherMenuLinks();
  }
  setTimeout(scrubTeacherMenuLinks, 500);
})();


/* ==================== V92: UNIVERSAL 2026 & UPCOMING 2027 AI KNOWLEDGE ENGINE ==================== */
(function () {
  const EMBEDDED_KB = {
  "version": "2026.12.14-v92",
  "platform": "BongoQuiz-Gk",
  "coverage": "All 15 NEP 2020 Subjects + India & West Bengal 2026 Events + Upcoming 2027 Schedule",
  "totalEntries": 24,
  "entries": [
    {
      "id": "wb_assembly_election_2026",
      "subject": "Political Science & West Bengal GK",
      "period": "2026",
      "tags": [
        "west bengal",
        "election 2026",
        "cm",
        "chief minister",
        "suvendu adhikari",
        "bjp",
        "tmc",
        "aitc",
        "294 seats",
        "পশ্চিমবঙ্গ",
        "নির্বাচন ২০২৬",
        "মুখ্যমন্ত্রী",
        "শুভেন্দু অধিকারী",
        "বিধানসভা"
      ],
      "fact_en": "2026 West Bengal Legislative Assembly Election (294 constituencies, held in April–May 2026, results declared on May 4, 2026): Bharatiya Janata Party (BJP) won a majority with 207/208 seats, while All India Trinamool Congress (AITC) won 80 seats. Suvendu Adhikari was sworn in on May 9, 2026 as the Chief Minister of West Bengal.",
      "fact_bn": "২০২৬ পশ্চিমবঙ্গ বিধানসভা নির্বাচন (২৯৪টি আসন, এপ্রিল–মে ২০২৬-এ অনুষ্ঠিত, ফলাফল ঘোষিত ৪ মে ২০২৬): ভারতীয় জনতা পার্টি (BJP) ২০৭/২০৮টি আসনে জয়ী হয়ে সংখ্যাগরিষ্ঠতা অর্জন করে এবং তৃণমূল কংগ্রেস (AITC) ৮০টি আসন পায়। ৯ মে ২০২৬ শুভেন্দু অধিকারী পশ্চিমবঙ্গের মুখ্যমন্ত্রী হিসেবে শপথ গ্রহণ করেন।"
    },
    {
      "id": "wb_governor_highcourt_2026",
      "subject": "Political Science & West Bengal GK",
      "period": "2026",
      "tags": [
        "west bengal governor",
        "r n ravi",
        "calcutta high court",
        "chief justice",
        "ravindra v ghuge",
        "রাজ্যপাল",
        "কলকাতা হাইকোর্ট",
        "প্রধান বিচারপতি",
        "আর এন রবি"
      ],
      "fact_en": "West Bengal Constitutional Appointments (2026): R. N. Ravi took charge as the Governor of West Bengal in March 2026. Justice Ravindra V. Ghuge was appointed as the Chief Justice of the Calcutta High Court in 2026.",
      "fact_bn": "পশ্চিমবঙ্গের সাংবিধানিক নিয়োগ (২০২৬): ২০২৬ সালের মার্চ মাসে আর. এন. রবি (R. N. Ravi) পশ্চিমবঙ্গের রাজ্যপাল হিসেবে দায়িত্ব গ্রহণ করেন এবং বিচারপতি রবীন্দ্র ভি. ঘুগে (Justice Ravindra V. Ghuge) কলকাতা হাইকোর্টের প্রধান বিচারপতি নিযুক্ত হন।"
    },
    {
      "id": "wb_schemes_budget_2026_27",
      "subject": "Economics & West Bengal GK",
      "period": "2026",
      "tags": [
        "krishak bandhu",
        "atal krishak samriddhi yojana",
        "lakshmir bhandar",
        "wb budget 2026",
        "paddy msp",
        "potato farmers",
        "sikshashree",
        "jai bangla",
        "কৃষক বন্ধু",
        "অটল কৃষক সমৃদ্ধি যোজনা",
        "লক্ষ্মীর ভাণ্ডার",
        "পশ্চিমবঙ্গ বাজেট",
        "শিক্ষাশ্রী"
      ],
      "fact_en": "West Bengal Schemes & Budget 2026-27 Updates: The 'Krishak Bandhu' scheme was renamed 'Atal Krishak Samriddhi Yojana' with single-instalment DBT/RTGS transfer, a ₹200/quintal state bonus over the Centre's ₹2,441/quintal paddy MSP, and ₹2,900 DBT support for potato farmers. In WB Budget 2026-27, ₹2,750 crore was allocated for Lakshmir Bhandar, ₹2,650.55 crore for Old Age Pension (Jai Bangla), ₹1,750 crore for Widow Pension, ₹112 crore for Bhavishyat Credit Card, and ₹90.30 crore for Sikshashree.",
      "fact_bn": "পশ্চিমবঙ্গ প্রকল্প ও বাজেট ২০২৬-২৭: 'কৃষক বন্ধু' প্রকল্পের নতুন নাম রাখা হয়েছে 'অটল কৃষক সমৃদ্ধি যোজনা' (এক কিস্তিতে সরাসরি DBT/RTGS পেমেন্ট, কেন্দ্রের ₹২,৪৪১/কুইন্টাল ধানের MSP-এর ওপর রাজ্যের ₹২০০ বোনাস এবং আলু চাষিদের ₹২,৯০০ সহায়তা)। ২০২৬-২৭ রাজ্য বাজেটে লক্ষ্মীর ভাণ্ডারে ₹২,৭৫০ কোটি, জয় বাংলা বার্ধক্য ভাতায় ₹২,৬৫০.৫৫ কোটি, বিধবা ভাতায় ₹১,৭৫০ কোটি, ভবিষ্যৎ ক্রেডিট কার্ডে ₹১১২ কোটি এবং শিক্ষাশ্রী প্রকল্পে ₹৯০.৩০ কোটি বরাদ্দ করা হয়েছে।"
    },
    {
      "id": "india_constitutional_heads_2026",
      "subject": "Political Science & India GK",
      "period": "2026",
      "tags": [
        "chief justice of india",
        "cji",
        "surya kant",
        "vice president",
        "c p radhakrishnan",
        "cec",
        "chief election commissioner",
        "gyanesh kumar",
        "sukhbir singh sandhu",
        "vivek joshi",
        "international idea",
        "প্রধান বিচারপতি",
        "উপরাষ্ট্রপতি",
        "মুখ্য নির্বাচন কমিশনার",
        "সূর্য কান্ত",
        "জ্ঞানেশ কুমার"
      ],
      "fact_en": "Key Indian Constitutional Appointments (2026): Justice Surya Kant serves as the 53rd Chief Justice of India (CJI). C. P. Radhakrishnan serves as the Vice President of India. Gyanesh Kumar is the 26th Chief Election Commissioner (CEC) of India alongside Election Commissioners Sukhbir Singh Sandhu and Vivek Joshi. India also assumed the Chairmanship of International IDEA in 2026.",
      "fact_bn": "ভারতের প্রধান সাংবিধানিক পদ (২০২৬): ভারতের ৫৩তম প্রধান বিচারপতি (CJI) বিচারপতি সূর্য কান্ত; ভারতের উপরাষ্ট্রপতি সি. পি. রাধাকৃষ্ণন; এবং ২৬তম মুখ্য নির্বাচন কমিশনার (CEC) জ্ঞানেশ কুমার (অন্য দুই নির্বাচন কমিশনার সুখবীর সিং সান্ধু ও বিবেক যোশী)। এছাড়া ২০২৬ সালে ভারত International IDEA-এর সভাপতিত্ব গ্রহণ করেছে।"
    },
    {
      "id": "india_defence_intelligence_2026",
      "subject": "Political Science & India GK",
      "period": "2026",
      "tags": [
        "cds",
        "chief of defence staff",
        "n s raja subramani",
        "army chief",
        "dhiraj seth",
        "navy chief",
        "krishna swaminathan",
        "air chief",
        "ashutosh dixit",
        "bsf",
        "nia",
        "raw",
        "ib",
        "ed",
        "crpf",
        "cisf",
        "itbp",
        "সেনাপ্রধান",
        "প্রতিরক্ষা"
      ],
      "fact_en": "Indian Defence & Security Chiefs (2026): Chief of Defence Staff (CDS): Gen. N. S. Raja Subramani; Chief of the Army Staff: Gen. Dhiraj Seth; Chief of the Naval Staff: Vice Admiral Krishna Swaminathan; 29th Chief of the Air Staff: Air Chief Marshal Ashutosh Dixit; DG BSF: Praveen Kumar; DG NIA: Rakesh Aggarwal; DG ITBP: Shatrujeet Singh Kapoor; DG CISF: Praveer Ranjan; DG CRPF: Gyanendra Pratap Singh; Chief of RAW: Parag Jain; Director of IB: Mahesh Dixit; Director of ED: Rahul Navin.",
      "fact_bn": "ভারতের প্রতিরক্ষা ও নিরাপত্তা প্রধান (২০২৬): চিফ অফ ডিফেন্স স্টাফ (CDS) জেনারেল এন. এস. রাজা সুব্রহ্মণি; স্থলসেনা প্রধান জেনারেল ধীরাজ শেঠ; নৌসেনা প্রধান ভাইস অ্যাডমিরাল কৃষ্ণ স্বামীনাথন; বায়ুসেনা প্রধান এয়ার চিফ মার্শাল আশুতোষ দীক্ষিত; BSF ডিজি প্রবীণ কুমার; NIA ডিজি রাকেশ আগরওয়াল; RAW প্রধান পরাগ জৈন; IB ডিরেক্টর মহেশ দীক্ষিত এবং ED ডিরেক্টর রাহুল নবীন।"
    },
    {
      "id": "india_institutional_appointments_2026",
      "subject": "Political Science & India GK",
      "period": "2026",
      "tags": [
        "niti aayog",
        "anurag jain",
        "ashok kumar lahiri",
        "gsi",
        "varsha ashok aglawe",
        "cbse",
        "mandeep k bhandari",
        "cbic",
        "vivek chaturvedi",
        "bcci",
        "mithun manhas",
        "prasar bharati",
        "prasoon joshi",
        "press club of india",
        "নীতি আয়োগ",
        "নিয়োগ ২০২৬"
      ],
      "fact_en": "Major Institutional Appointments in India (2026): Anurag Jain was appointed CEO of NITI Aayog and Dr. Ashok Kumar Lahiri became Vice Chairman of NITI Aayog. Varsha Ashok Aglawe became the 54th Director General of the Geological Survey of India (first woman to head GSI). Mandeep K. Bhandari became CBSE Chairperson; Vivek Chaturvedi became CBIC Chairman; Prasoon Joshi became Chairman of Prasar Bharati; Mithun Manhas became 37th BCCI President; Sangeeta Barooah Pisharoty became first woman President of Press Club of India.",
      "fact_bn": "ভারতের গুরুত্বপূর্ণ প্রাতিষ্ঠানিক নিয়োগ (২০২৬): নীতি আয়োগের CEO নিযুক্ত হয়েছেন অনুরাগ জৈন এবং ভাইস চেয়ারম্যান ড. অশোক কুমার লাহিড়ী। জিওলজিক্যাল সার্ভে অফ ইন্ডিয়ার (GSI) প্রথম মহিলা ডিরেক্টর জেনারেল হয়েছেন বর্ষা অশোক আগলাওয়ে। CBSE চেয়ারপার্সন মনদীপ কে. ভান্ডারী, CBIC চেয়ারম্যান বিবেক চতুর্বেদী, প্রসার ভারতীর চেয়ারম্যান প্রসূন যোশী এবং BCCI সভাপতি মিঠুন মানহাস নিযুক্ত হয়েছেন।"
    },
    {
      "id": "union_budget_2026_27_macro",
      "subject": "Economics & India GK",
      "period": "2026",
      "tags": [
        "union budget 2026",
        "fiscal deficit",
        "4.3%",
        "capex",
        "semiconductor mission 2.0",
        "tcs",
        "sme growth fund",
        "carbon capture",
        "কেন্দ্রীয় বাজেট ২০২৬",
        "রাজকোষ ঘাটতি",
        "অর্থনীতি"
      ],
      "fact_en": "Union Budget 2026-27 Key Figures & Initiatives: Fiscal deficit targeted at 4.3% of GDP (down from 4.4% in RE 2025-26), revenue deficit at 1.5% of GDP, and debt-to-GDP at 55.6%. Total expenditure estimated at ₹53.5 lakh crore with public capital expenditure (capex) raised to ₹12.2 lakh crore. Major launches: India Semiconductor Mission 2.0, Electronics Component Manufacturing outlay raised to ₹40,000 crore, ₹20,000 crore for Carbon Capture Utilisation & Storage (CCUS), ₹10,000 crore SME Growth Fund, and TCS on overseas education and medical remittances above ₹10 lakh reduced from 5% to 2%.",
      "fact_bn": "কেন্দ্রীয় বাজেট ২০২৬-২৭ মূল তথ্য: রাজকোষ ঘাটতির লক্ষ্যমাত্রা GDP-র ৪.৩%, রাজস্ব ঘাটতি ১.৫% এবং মোট সরকারি ব্যয় ₹৫৩.৫ লক্ষ কোটি (মূলধনী ব্যয় বা Capex বাড়িয়ে ₹১২.২ লক্ষ কোটি করা হয়েছে)। প্রধান উদ্যোগ: ইন্ডিয়া সেমিকন্ডাক্টর মিশন ২.০, ইলেকট্রনিক্স যন্ত্রাংশ উৎপাদনে ₹৪০,০০০ কোটি, কার্বন ক্যাপচারে ₹২০,০০০ কোটি, ₹১০,০০০ কোটির SME গ্রোথ ফান্ড এবং বিদেশে শিক্ষা ও চিকিৎসার জন্য ₹১০ লক্ষের বেশি রেমিট্যান্সে TCS ৫% থেকে কমিয়ে ২% করা হয়েছে।"
    },
    {
      "id": "geography_earthquakes_2026",
      "subject": "Geography",
      "period": "2026",
      "tags": [
        "geography",
        "earthquake 2026",
        "mindanao",
        "flores",
        "panama",
        "venezuela",
        "colombia",
        "tibet",
        "kumamoto",
        "assam earthquake",
        "morigaon",
        "ভূগোল",
        "ভূমিকম্প ২০২৬"
      ],
      "fact_en": "Major Global & Indian Earthquakes in 2026 (Geography): Key 7.0+ magnitude earthquakes in 2026 included Mindanao, Philippines (7.8 Mw, June 7, 2026), Flores/East Nusa Tenggara, Indonesia (7.8 Mw, Aug 14, 2026), Herrera, Panama (7.7 Mw, Oct 9, 2026), La Guaira/Yaracuy, Venezuela (7.5 & 7.2 Mw, June 24, 2026), Chocó, Colombia (7.4 Mw, Aug 10, 2026), and Tibet Autonomous Region, China (7.0 Mw, Oct 22, 2026). Japan experienced a 6.8 Mw earthquake in Kumamoto (July 28, 2026). In India, a 5.2 Mw earthquake struck near Dhing in Morigaon–Nagaon, Assam.",
      "fact_bn": "২০২৬ সালের প্রধান ভূমিকম্প (ভূগোল): ২০২৬ সালে বিশ্বের ৭.০ বা তার বেশি মাত্রার প্রধান ভূমিকম্পগুলোর মধ্যে রয়েছে ফিলিপাইনের মিন্দানাও (৭.৮, ৭ জুন), ইন্দোনেশিয়ার ফ্লোরেস (৭.৮, ১৪ আগস্ট), পানামা (৭.৭, ৯ অক্টোবর), ভেনেজুয়েলা (৭.৫ ও ৭.২, ২৪ জুন), কলম্বিয়া (৭.৪, ১০ আগস্ট) এবং চীনের তিব্বত (৭.০, ২২ অক্টোবর)। জাপানের কুমামোতোতে ৬.৮ মাত্রার ভূমিকম্প হয় (২৮ জুলাই) এবং ভারতের অসমের মরিগাঁও-নগাঁও অঞ্চলে ৫.২ মাত্রার ভূমিকম্প অনুভূত হয়।"
    },
    {
      "id": "geography_ramsar_wetlands_2026",
      "subject": "Geography & Botany",
      "period": "2026",
      "tags": [
        "geography",
        "ramsar sites",
        "103 wetlands",
        "surha tal",
        "glaw lake",
        "sukhna wetland",
        "sauj jheel",
        "mishti",
        "mangrove",
        "রামসার সাইট",
        "জলাভূমি",
        "ভূগোল"
      ],
      "fact_en": "India's Ramsar Wetlands Milestone in 2026 (Geography & Environment): India's tally of Wetlands of International Importance under the Ramsar Convention reached 103 sites covering over 13.87 lakh hectares in October 2026. Recent additions in 2026 include Surha Tal in Uttar Pradesh (100th site, June 2026), Glaw Lake in Arunachal Pradesh (101st site, August 2026), Sukhna Wetland in Chandigarh (102nd), and Sauj Jheel in Mainpuri, Uttar Pradesh (103rd site, October 15, 2026—a crucial habitat for the vulnerable sarus crane). Under the MISHTI scheme, ₹88.44 crore was disbursed to restore ~10,000 hectares of coastal mangroves.",
      "fact_bn": "ভারতের ১০৩টি রামসার জলাভূমি ২০২৬ (ভূগোল ও পরিবেশ): ২০২৬ সালের অক্টোবরে রামসার কনভেনশনের অধীনে ভারতের আন্তর্জাতিক গুরুত্বসম্পন্ন জলাভূমির সংখ্যা ১০৩টিতে পৌঁছেছে (মোট আয়তন ১৩.৮৭ লক্ষ হেক্টরের বেশি)। ২০২৬ সালে যুক্ত হওয়া উল্লেখযোগ্য জলাভূমি হলো উত্তরপ্রদেশের সুরহা তাল (১০০তম), অরুণাচল প্রদেশের গ্ল লেক (১০১তম), চণ্ডীগড়ের সুখনা জলাভূমি (১০২তম) এবং উত্তরপ্রদেশের মৈনপুরীর সৌজ ঝিল (১০৩তম, ১৫ অক্টোবর ২০২৬—সারস পাখির গুরুত্বপূর্ণ আবাসস্থল)।"
    },
    {
      "id": "geography_corridors_cyclones_2026",
      "subject": "Geography",
      "period": "2026",
      "tags": [
        "geography",
        "freight corridor",
        "surat dankuni",
        "high speed rail",
        "rare earth corridor",
        "typhoon dujuan",
        "hurricane isaias",
        "floods 2026",
        "ফ্রেট করিডোর",
        "ভূগোল",
        "ঘূর্ণিঝড়"
      ],
      "fact_en": "Indian Economic Geography & Global Weather Events (2026): Union Budget 2026-27 announced the East–West Surat–Dankuni Dedicated Freight Corridor (connecting Gujarat to Hooghly, West Bengal), 7 new High-Speed Rail Corridors, and Dedicated Rare Earth Mineral Corridors across Odisha, Kerala, Andhra Pradesh, and Tamil Nadu. Major 2026 weather disasters included Typhoon Dujuan in Japan, Hurricane Isaias in the southeastern US, severe floods in Nepal, China, Vietnam, Indonesia, and Kenya, and major wildfires in France.",
      "fact_bn": "ভারতের অর্থনৈতিক ভূগোল ও বিশ্ব জলবায়ু ঘটনা (২০২৬): ২০২৬-২৭ বাজেটে গুজরাটের সুরাট থেকে পশ্চিমবঙ্গের হুগলির ডানকুনি পর্যন্ত ডেডিকেটেড ফ্রেট করিডোর, ৭টি নতুন হাই-স্পিড রেল করিডোর এবং ওডিশা, কেরালা, অন্ধ্রপ্রদেশ ও তামিলনাড়ু জুড়ে রেয়ার আর্থ খনিজ করিডোরের ঘোষণা করা হয়েছে। ২০২৬ সালে বিশ্বজুড়ে উল্লেখযোগ্য প্রাকৃতিক দুর্যোগের মধ্যে ছিল জাপানে টাইফুন দুজুয়ান, আমেরিকায় হারিকেন ইসাইয়াস এবং নেপাল, চীন ও ইন্দোনেশিয়ায় ভয়াবহ বন্যা।"
    },
    {
      "id": "history_world_wars_conflicts_2026",
      "subject": "History & Political Science",
      "period": "2026",
      "tags": [
        "history",
        "war 2026",
        "world war",
        "conflict 2026",
        "russia ukraine",
        "iran israel us",
        "sudan war",
        "myanmar",
        "rohingya",
        "icj",
        "ইতিহাস",
        "যুদ্ধ ২০২৬",
        "বিশ্ব সংঘাত"
      ],
      "fact_en": "Major Global Wars & Armed Conflicts in 2026 (Contemporary World History): While no formal 'World War III' was declared in 2026, multiple major regional wars reshaped global geopolitics: (1) The Russia–Ukraine war continued into its fifth year in 2026 with heavy drone warfare and energy-infrastructure strikes. (2) Middle East conflict escalated sharply with direct military exchanges involving Israel, Iran, and the United States alongside Red Sea/Houthi maritime disruptions. (3) Sudan's civil war created one of the world's largest displacement and famine crises, while Ethiopia–Eritrea tensions rose in the Horn of Africa. (4) In Myanmar, civil war continued alongside the International Court of Justice (ICJ) ruling finding Myanmar committed genocide against the Rohingya. (5) Border clashes also flared along Thailand–Cambodia and Afghanistan–Pakistan frontiers.",
      "fact_bn": "২০২৬ সালের প্রধান যুদ্ধ ও বিশ্ব সংঘাত (সমসাময়িক বিশ্ব ইতিহাস): ২০২৬ সালে আনুষ্ঠানিক কোনো 'তৃতীয় বিশ্বযুদ্ধ' শুরু না হলেও একাধিক বড় আঞ্চলিক যুদ্ধ বিশ্ব রাজনীতিকে প্রভাবিত করেছে: (১) রাশিয়া–ইউক্রেন যুদ্ধ পঞ্চম বছরে গড়িয়েছে; (২) মধ্যপ্রাচ্যে ইজরায়েল, ইরান ও আমেরিকার মধ্যে সরাসরি সামরিক সংঘাত ও লোহিত সাগরে নৌ-বাণিজ্য ব্যাহত হয়েছে; (৩) সুদানের গৃহযুদ্ধে ভয়াবহ মানবিক ও দুর্ভিক্ষ সংকট তৈরি হয়েছে; (৪) মায়ানমারের গৃহযুদ্ধের পাশাপাশি আন্তর্জাতিক ন্যায়বিচার আদালত (ICJ) রোহিঙ্গাদের ওপর গণহত্যার রায় দিয়েছে; এবং (৫) থাইল্যান্ড–কম্বোডিয়া ও আফগানিস্তান–পাকিস্তান সীমান্তে সংঘর্ষ ঘটেছে।"
    },
    {
      "id": "history_treaties_summits_2026",
      "subject": "History & Political Science",
      "period": "2026",
      "tags": [
        "history",
        "eu india fta",
        "nato ankara",
        "brics 2026",
        "sco tianjin",
        "paris agreement",
        "us supreme court",
        "ieepa",
        "চুক্তি ২০২৬",
        "ইতিহাস",
        "ব্রিকস",
        "ন্যাটো"
      ],
      "fact_en": "Landmark Global Treaties, Summits & Legal Milestones in 2026: (1) EU–India Free Trade Agreement (FTA) negotiations concluded on January 27, 2026, alongside the India–UK trade deal entering force. (2) The United States' withdrawal from the Paris Climate Agreement took effect on January 27, 2026. (3) On February 20, 2026, the US Supreme Court ruled 6–3 that IEEPA does not authorize sweeping presidential tariffs. (4) NATO held its July 2026 summit in Ankara, advancing a 5%-of-GDP defence spending target by 2035. (5) India chaired BRICS in 2026, while the SCO met in Tianjin with Kyrgyzstan assuming the rotating chair.",
      "fact_bn": "২০২৬ সালের ঐতিহাসিক চুক্তি ও শীর্ষ সম্মেলন: (১) ২৭ জানুয়ারি ২০২৬ ইউরোপীয় ইউনিয়ন ও ভারতের মধ্যে মুক্ত বাণিজ্য চুক্তির (EU–India FTA) আলোচনা সম্পন্ন হয় এবং ভারত–যুক্তরাজ্য বাণিজ্য চুক্তি কার্যকর হয়। (২) ২৭ জানুয়ারি ২০২৬ প্যারিস জলবায়ু চুক্তি থেকে আমেরিকার প্রত্যাহার কার্যকর হয়। (৩) ২০ ফেব্রুয়ারি ২০২৬ মার্কিন সুপ্রিম কোর্ট ৬–৩ রায়ে জানায় IEEPA আইনে একতরফা শুল্ক আরোপ করা যায় না। (৪) ২০২৬ সালে ভারত BRICS-এর সভাপতিত্ব করে এবং তুরস্কের আঙ্কারায় NATO শীর্ষ সম্মেলন অনুষ্ঠিত হয়।"
    },
    {
      "id": "history_centenaries_2026",
      "subject": "History & Bengali",
      "period": "2026",
      "tags": [
        "history",
        "centenary 2026",
        "1926",
        "bhupen hazarika",
        "100 years",
        "ইতিহাস",
        "শতবর্ষ ২০২৬",
        "ভূপেন হাজারিকা"
      ],
      "fact_en": "Notable Historical Centenaries Observed in 2026 (1926–2026): 2026 marked the birth centenary (100 years) of legendary Assamese-Bengali singer, composer, poet, and Bharat Ratna recipient Dr. Bhupen Hazarika (born September 8, 1926), as well as the birth centenary of Queen Elizabeth II (born April 21, 1926) and the centenary of John Logie Baird's first public demonstration of television (January 1926).",
      "fact_bn": "২০২৬ সালে পালিত উল্লেখযোগ্য ঐতিহাসিক শতবর্ষ (১৯২৬–২০২৬): ২০২৬ সালে ভারতরত্ন ড. ভূপেন হাজারিকার জন্মশতবর্ষ (জন্ম ৮ সেপ্টেম্বর ১৯২৬), রানি দ্বিতীয় এলিজাবেথের জন্মশতবর্ষ (জন্ম ২১ এপ্রিল ১৯২৬) এবং জন লগি বেয়ার্ডের টেলিভিশন আবিষ্কারের জনসমক্ষে প্রদর্শনের শতবর্ষ (জানুয়ারি ১৯২৬) পালিত হয়েছে।"
    },
    {
      "id": "zoology_tiger_census_tardigrade_2026",
      "subject": "Zoology & Environment",
      "period": "2026",
      "tags": [
        "zoology",
        "tiger census 2026",
        "m-stripes",
        "edna",
        "tardigrade",
        "denisovan",
        "wholistic",
        "প্রাণিবিদ্যা",
        "বাঘ গণনা ২০২৬"
      ],
      "fact_en": "Zoology & Wildlife Milestones (2026): (1) All-India Tiger Estimation 2026: Conducted across India's tiger reserves using enhanced M-STrIPES GPS patrol apps, AI stripe-pattern recognition, thermal drones, and non-invasive environmental DNA (eDNA) & scat analysis, projecting wild tiger numbers above 4,000 (up from 3,682 in 2022). (2) Tardigrade Survival Mechanism (2026): Biologists discovered that tardigrades survive extreme dehydration (anhydrobiosis) by placing most cellular ribosomes into a dense, translation-inert hibernating state. (3) Ancient Human Evolution (2026): Three Denisovan bone fossils (167,000–134,000 years old) were confirmed via palaeoproteomics in Bianfu Cave, China.",
      "fact_bn": "প্রাণিবিদ্যা ও বন্যপ্রাণী আপডেট (২০২৬): (১) সর্বভারতীয় বাঘ গণনা ২০২৬: M-STrIPES অ্যাপ, AI ডোরাকাটা শনাক্তকরণ, থার্মাল ড্রোন ও eDNA প্রযুক্তির মাধ্যমে ভারতের বাঘের সংখ্যা ৪,০০০ ছাড়ানোর পূর্বাভাস মিলেছে। (২) টার্ডিগ্রেড গবেষণা (২০২৬): চরম জলশূন্যতায় টার্ডিগ্রেড কোষের রাইবোজোমগুলোকে সুপ্ত অবস্থায় রেখে বেঁচে থাকার কৌশল আবিষ্কৃত হয়েছে। (৩) চীনের বিয়ানফু গুহায় ১.৬৭ লক্ষ বছরের পুরোনো ডেনিসোভান মানবের জীবাশ্ম আবিষ্কৃত হয়েছে।"
    },
    {
      "id": "botany_biotech_qt45_2026",
      "subject": "Botany & Biotechnology",
      "period": "2026",
      "tags": [
        "botany",
        "biotechnology",
        "qt45",
        "rna",
        "ribozyme",
        "biohybrid robot",
        "plant genetics",
        "উদ্ভিদবিদ্যা",
        "জৈবপ্রযুক্তি"
      ],
      "fact_en": "Botany, Molecular Biology & Biotechnology Breakthroughs (2026): (1) Self-Replicating RNA Ribozyme QT45: Scientists engineered a 45-nucleotide RNA polymerase ribozyme named QT45 capable of copying its complementary strand with 94.1% fidelity, offering major experimental support for the RNA World origin-of-life hypothesis. (2) Biohybrid Robots: University of Tokyo researchers grew functional living muscle actuators generating 55.1 mN force (15.6x stronger contraction). (3) India expanded mangrove afforestation under MISHTI across ~10,000 coastal hectares.",
      "fact_bn": "উদ্ভিদবিদ্যা ও জৈবপ্রযুক্তি সাফল্য (২০২৬): (১) বিজ্ঞানীরা QT45 নামক ৪৫-নিউক্লিওটাইডের স্ব-প্রজননক্ষম RNA রাইবোজাইম তৈরি করেছেন যা ৯৪.১% নির্ভুলতায় প্রতিলিপি তৈরি করতে পারে (RNA World তত্ত্বের গুরুত্বপূর্ণ প্রমাণ)। (২) টোকিও বিশ্ববিদ্যালয়ের গবেষকরা জীবন্ত পেশীকলা চালিত বায়োহাইব্রিড রোবট তৈরি করেছেন। (৩) ভারতে MISHTI প্রকল্পের আওতায় প্রায় ১০,০০০ হেক্টর উপকূলীয় ম্যানগ্রোভ বনাঞ্চল পুনরুদ্ধার করা হয়েছে।"
    },
    {
      "id": "isro_space_missions_2026",
      "subject": "Science & Space GK",
      "period": "2026",
      "tags": [
        "isro",
        "gaganyaan",
        "iadt 02",
        "nisar",
        "aditya l1",
        "velc",
        "euclid",
        "quasar",
        "attosecond",
        "ইসরো",
        "গগনযান",
        "নিসার",
        "আদিত্য এল১"
      ],
      "fact_en": "ISRO & Global Space Milestones in 2026: (1) Gaganyaan Human Spaceflight: ISRO successfully completed the Second Integrated Air Drop Test (IADT-02) on April 10, 2026 (5.7-tonne crew module with 10 parachutes), the Integrated Main Parachute Air Drop Test on July 7, 2026, and Crew Module–Service Module Separation Tests on October 16, 2026. (2) NISAR Satellite: The NASA-ISRO synthetic aperture radar satellite completed 1 year in orbit in August 2026, with ISRO releasing S-band SAR scientific data on July 24, 2026. (3) Aditya-L1: On November 3, 2026, the VELC payload revealed asymmetric expansion of solar Coronal Mass Ejections (CMEs). (4) Deep Space & Physics: ESA's Euclid telescope discovered 31 distant quasars (redshift up to 7.77), and physicists achieved 170-attosecond hard X-ray pulse measurements.",
      "fact_bn": "ইসরো ও মহাকাশ বিজ্ঞান সাফল্য (২০২৬): (১) গগনযান মিশন: ইসরো ১০ এপ্রিল ২০২৬ দ্বিতীয় ইন্টিগ্রেটেড এয়ার ড্রপ টেস্ট (IADT-02), ৭ জুলাই মেইন প্যারাশুট এয়ার ড্রপ টেস্ট এবং ১৬ অক্টোবর ২০২৬ ক্রু-মডিউল সেপারেশন টেস্ট সফলভাবে সম্পন্ন করেছে। (২) NASA-ISRO যৌথ উপগ্রহ NISAR কক্ষপথে ১ বছর পূর্ণ করেছে ও S-ব্যান্ড SAR ডেটা প্রকাশ করেছে। (৩) আদিত্য-L1 মহাকাশযানের VELC যন্ত্র সূর্যের করোনাল মাস ইজেকশনের (CME) অসম প্রসারণ আবিষ্কার করেছে।"
    },
    {
      "id": "nobel_prizes_2026_all",
      "subject": "General Knowledge & Science",
      "period": "2026",
      "tags": [
        "nobel prize 2026",
        "physics",
        "chemistry",
        "medicine",
        "literature",
        "peace",
        "economics",
        "francis halzen",
        "anne carson",
        "navi pillay",
        "karl deisseroth",
        "নোবেল পুরস্কার ২০২৬"
      ],
      "fact_en": "2026 Nobel Prize Winners (All 6 Categories): (1) Physics: Francis Halzen (for pioneering the IceCube Neutrino Observatory and detecting high-energy astrophysical neutrinos). (2) Chemistry: Henri B. Kagan and Kenso Soai (for non-linear effects and autocatalysis in asymmetric organic synthesis). (3) Physiology or Medicine: Karl Deisseroth, Peter Hegemann, and Georg Nagel (for discovering light-gated microbial ion channels and developing optogenetics). (4) Literature: Anne Carson (Canadian poet, essayist, and classicist). (5) Peace (Oslo): Navanethem 'Navi' Pillay (South African jurist and former UN High Commissioner for Human Rights). (6) Economic Sciences: Robert E. Hall and Michael Woodford (for microeconomic foundations of macroeconomic stabilization).",
      "fact_bn": "নোবেল পুরস্কার ২০২৬ (৬টি বিভাগ): (১) পদার্থবিদ্যা: ফ্রান্সিস হ্যালজেন (IceCube নিউট্রিনো অবজারভেটরি); (২) রসায়ন: হেনরি বি. কাগান ও কেনসো সোয়াই (অপ্রতিসম জৈব সংশ্লেষণ); (৩) চিকিৎসাবিজ্ঞান: কার্ল ডেইসেরথ, পিটার হেগেম্যান ও জর্জ নাগেল (অপটোজেনেটিক্স); (৪) সাহিত্য: অ্যান কারসন (কানাডা); (৫) শান্তি: নাভি পিল্লাই (দক্ষিণ আফ্রিকা); এবং (৬) অর্থনীতি: রবার্ট ই. হল ও মাইকেল উডফোর্ড।"
    },
    {
      "id": "padma_awards_2026_complete",
      "subject": "General Knowledge & West Bengal GK",
      "period": "2026",
      "tags": [
        "padma awards 2026",
        "padma vibhushan",
        "padma bhushan",
        "padma shri",
        "dharmendra",
        "rohit sharma",
        "harmanpreet kaur",
        "kumar bose",
        "west bengal padma",
        "পদ্ম পুরস্কার ২০২৬",
        "পদ্মবিভূষণ",
        "পদ্মভূষণ",
        "পদ্মশ্রী"
      ],
      "fact_en": "Padma Awards 2026 (Total 131 Awards — 5 Padma Vibhushan, 13 Padma Bhushan, 113 Padma Shri): Padma Vibhushan (5): Dharmendra Singh Deol (Posthumous, Art), Justice K. T. Thomas (Public Affairs), N. Rajam (Art), P. Narayanan (Literature & Education), V. S. Achuthanandhan (Posthumous, Public Affairs). Padma Bhushan (13): Alka Yagnik, Bhagat Singh Koshyari, K. R. Palaniswamy, Mammootty, Dr. Nori Dattatreyudu, Piyush Pandey (Posthumous), S. K. M. Maeilanandhan, Shatavadhani R. Ganesh, Shibu Soren (Posthumous), Uday Kotak, V. K. Malhotra (Posthumous), Vellappally Natesan, Vijay Amritraj. West Bengal Padma Shri 2026 Recipients (6): Asok Kumar Haldar, Gambir Singh Yonzone, Hari Madhab Mukhopadhyay (Posthumous), Jyotish Debnath, Kumar Bose, Mahendra Nath Roy. Sports Padma Shri 2026: Rohit Sharma, Harmanpreet Kaur Bhullar, Savita Punia, Praveen Kumar.",
      "fact_bn": "পদ্ম পুরস্কার ২০২৬ (মোট ১৩১ জন — ৫ পদ্মবিভূষণ, ১৩ পদ্মভূষণ, ১১৩ পদ্মশ্রী): পদ্মবিভূষণ পেয়েছেন ধর্মেন্দ্র (মরণোত্তর), বিচারপতি কে. টি. থমাস, এন. রাজম, পি. নারায়ণন এবং ভি. এস. অচ্যুতানন্দন (মরণোত্তর)। পশ্চিমবঙ্গ থেকে ২০২৬ সালে পদ্মশ্রী পেয়েছেন ৬ জন: অশোক কুমার হালদার, গম্ভীর সিং ইয়োনজোন, হরিমাধব মুখোপাধ্যায় (মরণোত্তর), জ্যোতিষ দেবনাথ, কুমার বোস এবং মহেন্দ্র নাথ রায়। ক্রীড়ায় পদ্মশ্রী পেয়েছেন রোহিত শর্মা, হরমনপ্রীত কৌর, সবিতা পুনিয়া ও প্রবীণ কুমার।"
    },
    {
      "id": "literary_awards_2026",
      "subject": "English, Bengali & Literature",
      "period": "2026",
      "tags": [
        "jnanpith award",
        "r vairamuthu",
        "international booker prize 2026",
        "taiwan travelogue",
        "yang shuang-zi",
        "lin king",
        "booker prize",
        "জ্ঞানপীঠ পুরস্কার",
        "বুকার পুরস্কার ২০২৬",
        "সাহিত্য"
      ],
      "fact_en": "Major Literary Awards in 2026 (English, Indian & World Literature): (1) 60th Jnanpith Award (announced March 14, 2026): Conferred on eminent Tamil poet, lyricist, and novelist R. Vairamuthu (third Tamil writer to receive the honour after Akilan and Jayakanthan). (2) International Booker Prize 2026 (announced May 19, 2026): Won by 'Taiwan Travelogue', written by Yang Shuang-zi and translated from Mandarin Chinese by Lin King—the first Mandarin Chinese book to win the prize.",
      "fact_bn": "সাহিত্য পুরস্কার ২০২৬: (১) ৬০তম জ্ঞানপীঠ পুরস্কার (ঘোষিত ১৪ মার্চ ২০২৬): তামিল কবি ও গীতিকার আর. বৈরামুথু (R. Vairamuthu)-কে প্রদান করা হয়েছে। (২) ইন্টারন্যাশনাল বুকার প্রাইজ ২০২৬ (ঘোষিত ১৯ মে ২০২৬): ইয়াং শুয়াং-জি (Yang Shuang-zi) রচিত এবং লিন কিং অনূদিত 'Taiwan Travelogue' জিতেছে—যা ম্যান্ডারিন চাইনিজ ভাষায় লেখা প্রথম বিজয়ী বই।"
    },
    {
      "id": "education_journalism_human_rights_2026",
      "subject": "Education, Sociology & Journalism",
      "period": "2026",
      "tags": [
        "education 2026",
        "university townships",
        "avgc labs",
        "human rights day 2026",
        "making humanity together",
        "journalism",
        "press club of india",
        "nep 2020",
        "শিক্ষা ২০২৬",
        "মানবাধিকার দিবস"
      ],
      "fact_en": "Education, Journalism & Social Milestones (2026): (1) Education Policy 2026-27: Union Budget 2026-27 approved 5 University Townships near major industrial corridors, AVGC (Animation, Visual Effects, Gaming & Comics) Creator Labs in 15,000 secondary schools and 500 colleges, and expanded NEP 2020 multidisciplinary research grants. (2) Journalism & Media: Sangeeta Barooah Pisharoty became the first woman President of the Press Club of India, and Prasoon Joshi took charge as Chairman of Prasar Bharati. (3) Human Rights Day 2026 (December 10, 2026): Observed globally with the theme 'Making Humanity Together'.",
      "fact_bn": "শিক্ষা, সাংবাদিকতা ও সমাজতত্ত্ব আপডেট (২০২৬): (১) শিক্ষা ২০২৬-২৭: কেন্দ্রীয় বাজেটে ৫টি ইউনিভার্সিটি টাউনশিপ এবং ১৫,০০০ স্কুল ও ৫০০ কলেজে AVGC ক্রিয়েটর ল্যাব স্থাপনের ঘোষণা করা হয়েছে। (২) সাংবাদিকতা: সঙ্গীতা বড়ুয়া পিশারোটি প্রেস ক্লাব অফ ইন্ডিয়ার প্রথম মহিলা সভাপতি নির্বাচিত হয়েছেন এবং প্রসূন যোশী প্রসার ভারতীর চেয়ারম্যান হয়েছেন। (৩) বিশ্ব মানবাধিকার দিবস ২০২৬ (১০ ডিসেম্বর)-এর থিম ছিল 'Making Humanity Together'।"
    },
    {
      "id": "sports_t20_wc_asian_cwg_2026",
      "subject": "Physical Education & Sports GK",
      "period": "2026",
      "tags": [
        "t20 world cup 2026",
        "sanju samson",
        "jasprit bumrah",
        "asian games 2026",
        "nagoya",
        "commonwealth games 2026",
        "glasgow",
        "neeraj chopra",
        "pv sindhu",
        "টি২০ বিশ্বকাপ ২০২৬",
        "এশিয়ান গেমস ২০২৬",
        "কমনওয়েলথ গেমস ২০২৬",
        "ক্রীড়া"
      ],
      "fact_en": "Major Sports Achievements of India in 2026: (1) ICC Men's T20 World Cup 2026 (Co-hosted by India & Sri Lanka): India defeated New Zealand by 96 runs in the final at Narendra Modi Stadium, Ahmedabad (India 255/5; NZ 159) to become the first nation to win 3 Men's T20 World Cups (2007, 2024, 2026), retain the title, and win at home. Player of the Tournament: Sanju Samson (321 runs; 89 off 46 in final). Final Player of the Match: Jasprit Bumrah (4/15). (2) 20th Asian Games 2026 (Aichi-Nagoya, Japan, Sept 19–Oct 4, 2026): India finished 4th with 85 medals (21 Gold, 27 Silver, 37 Bronze); Indian Women's Hockey won gold after 44 years (beat China 1-0), Men's Hockey retained gold, and Cricket & Kabaddi teams won double gold. (3) 2026 Commonwealth Games (Glasgow, Scotland, July 23–Aug 2, 2026): India finished 4th with 39 medals (13 Gold, 17 Silver, 9 Bronze); Indian boxers won 10 medals (7 Gold) and Neeraj Chopra won javelin silver. (4) PV Sindhu was elected Chair of BWF Athletes' Commission (2026–2029).",
      "fact_bn": "২০২৬ সালে ক্রীড়াক্ষেত্রে ভারতের সাফল্য: (১) আইসিসি পুরুষ টি-২০ বিশ্বকাপ ২০২৬: আহমেদাবাদে ফাইনালে নিউজিল্যান্ডকে ৯৬ রানে হারিয়ে ভারত প্রথম দল হিসেবে ৩ বার টি-২০ বিশ্বকাপ জিতেছে (২০০৭, ২০২৪, ২০২৬)। টুর্নামেন্ট সেরা সঞ্জু স্যামসন (৩২১ রান) এবং ফাইনালের সেরা জসপ্রীত বুমরাহ (৪/১৫)। (২) ২০তম এশিয়ান গেমস ২০২৬ (নাগোয়া, জাপান): ভারত ২১টি সোনা, ২৭টি রুপো ও ৩৭টি ব্রোঞ্জসহ মোট ৮৫টি পদক জিতে ৪র্থ স্থানে শেষ করে; ভারতীয় মহিলা হকি দল ৪৪ বছর পর সোনা জেতে। (৩) কমনওয়েলথ গেমস ২০২৬ (গ্লাসগো): ভারত ১৩টি সোনা সহ মোট ৩৯টি পদক জিতে ৪র্থ হয়।"
    },
    {
      "id": "food_nutrition_health_2026",
      "subject": "Food & Nutrition",
      "period": "2026",
      "tags": [
        "food and nutrition",
        "nutrition 2026",
        "poshan",
        "millets",
        "fortified rice",
        "food security",
        "পুষ্টি",
        "খাদ্য ও পুষ্টি ২০২৬"
      ],
      "fact_en": "Food, Nutrition & Public Health Highlights (2026): Under India's strengthened Poshan 2.0 and PM POSHAN initiatives in 2026-27, fortified rice distribution, Shree Anna (millet) integration in mid-day meals, and maternal-child micronutrient supplementation (iron, folic acid, vitamin A, zinc) were expanded nationwide to combat anaemia and stunting.",
      "fact_bn": "খাদ্য, পুষ্টি ও জনস্বাস্থ্য আপডেট (২০২৬): ২০২৬-২৭ অর্থবর্ষে ভারতের পোষণ ২.০ ও পিএম পোষণ প্রকল্পের অধীনে রক্তাল্পতা ও অপুষ্টি দূর করতে ফর্টিফায়েড চাল, মিলেট (শ্রী অন্ন) এবং মা ও শিশুদের জন্য আয়রন, ফলিক অ্যাসিড ও ভিটামিন-এ সাপ্লিমেন্টেশন কর্মসূচি আরও বিস্তৃত করা হয়েছে।"
    },
    {
      "id": "upcoming_events_late2026_2027",
      "subject": "Upcoming Events & Current Affairs 2027",
      "period": "Upcoming 2026-2027",
      "tags": [
        "upcoming",
        "future",
        "2027",
        "census 2027",
        "gaganyaan 2027",
        "world cup 2027",
        "cricket 2027",
        "good governance day",
        "ভবিষ্যৎ",
        "আগামী",
        "২০২৭",
        "জনগণনা ২০২৭",
        "গগনযান ২০২৭",
        "বিশ্বকাপ ২০২৭"
      ],
      "fact_en": "Major Upcoming Scheduled Events (Late 2026 & 2027): (1) December 25, 2026: Good Governance Day in India (birth anniversary of former PM Atal Bihari Vajpayee). (2) January–February 2027 Home Cricket Season: India hosts Zimbabwe (starting Jan 3, 2027 at Eden Gardens, Kolkata; Jan 6 Hyderabad; Jan 9 Mumbai) followed by Australia (Jan 21 – Feb 27, 2027). (3) India's 2027 Digital Census (জনগণনা ২০২৭): India's next decennial population census—the country's first fully digital census with AI population analytics and self-enumeration—is scheduled to roll out in 2027. (4) ISRO Gaganyaan Crewed Spaceflight Target (2027): Following successful 2026 drop and separation tests, ISRO's uncrewed Vyommitra flight and India's maiden human spaceflight mission are targeted for 2027. (5) ICC Men's ODI Cricket World Cup 2027 (Oct–Nov 2027): To be co-hosted by South Africa, Zimbabwe, and Namibia (India opens vs Australia on Oct 7, 2027 in Cape Town and plays Pakistan on Oct 10 in Johannesburg).",
      "fact_bn": "আগামী ও ভবিষ্যতের নির্ধারিত ঘটনাবলি (শেষ ২০২৬ ও ২০২৭): (১) ২৫ ডিসেম্বর ২০২৬: প্রাক্তন প্রধানমন্ত্রী অটল বিহারী বাজপেয়ীর জন্মবার্ষিকীতে সুশাসন দিবস (Good Governance Day)। (২) জানুয়ারি–ফেব্রুয়ারি ২০২৭ ক্রিকেট সিরিজ: ৩ জানুয়ারি ২০২৭ কলকাতার ইডেন গার্ডেন্সে ভারত বনাম জিম্বাবুয়ে ম্যাচ দিয়ে নতুন বছরের ঘরোয়া সিরিজ শুরু এবং এরপর ভারত–অস্ট্রেলিয়া সিরিজ। (৩) ভারতের ২০২৭ ডিজিটাল জনগণনা (Census 2027): ভারতের প্রথম সম্পূর্ণ ডিজিটাল আদমশুমারি ২০২৭ সালে অনুষ্ঠিত হওয়ার কথা। (৪) ইসরো গগনযান মহাকাশ অভিযান (২০২৭): ২০২৬-এর সফল পরীক্ষার পর ২০২৭ সালে ব্যোমমিত্র রোবট মিশন ও ভারতের প্রথম মানব মহাকাশ অভিযানের লক্ষ্যমাত্রা রয়েছে। (৫) আইসিসি পুরুষ ওয়ানডে বিশ্বকাপ ২০২৭ (অক্টোবর–নভেম্বর ২০২৭): দক্ষিণ আফ্রিকা, জিম্বাবুয়ে ও নামিবিয়ায় অনুষ্ঠিত হবে (৭ অক্টোবর ২০২৭ কেপটাউনে ভারতের প্রথম ম্যাচ অস্ট্রেলিয়ার বিরুদ্ধে)।"
    },
    {
      "id": "bongoquiz_platform_core_2026",
      "subject": "BongoQuiz-Gk Platform",
      "period": "2026",
      "tags": [
        "bongoquiz",
        "nep 2020",
        "15 subjects",
        "semester",
        "bengali translate",
        "quiz",
        "বঙ্গকুইজ",
        "সিলেবাস"
      ],
      "fact_en": "BongoQuiz-Gk covers 15 NEP 2020 undergraduate subjects (Bengali, English, Sanskrit, History, Geography, Political Science, Philosophy, Sociology, Education, Journalism & Mass Communication, Botany, Zoology, Physical Education, Food & Nutrition, and General / All India & WB GK) across Semesters 1–8 (Major, Minor, MDC) with Easy/Medium/Hard difficulty levels and 1-click Bengali translation.",
      "fact_bn": "BongoQuiz-Gk প্ল্যাটফর্মে NEP 2020 সিলেবাসের ১৫টি স্নাতক বিষয় (বাংলা, ইংরেজি, সংস্কৃত, ইতিহাস, ভূগোল, রাষ্ট্রবিজ্ঞান, দর্শন, সমাজতত্ত্ব, এডুকেশন, জার্নালিজম, উদ্ভিদবিদ্যা, প্রাণিবিদ্যা, শারীরশিক্ষা, ফুড অ্যান্ড নিউট্রিশন এবং জেনারেল/WB ও ইন্ডিয়া GK)-এর সেমিস্টার ১ থেকে ৮ পর্যন্ত MCQ প্র্যাকটিস ও এক-ক্লিকে বাংলা অনুবাদের সুবিধা রয়েছে।"
    }
  ]
};
  window.BQ_KNOWLEDGE_2026 = EMBEDDED_KB;

  // Also try loading external gk-2026-knowledge.json if hosted in root so future edits auto-merge
  try {
    fetch("./gk-2026-knowledge.json", { cache: "no-store" })
      .then((r) => (r && r.ok ? r.json() : null))
      .then((ext) => {
        if (ext && Array.isArray(ext.entries) && ext.entries.length) {
          const map = new Map();
          EMBEDDED_KB.entries.forEach((e) => map.set(e.id, e));
          ext.entries.forEach((e) => { if (e && e.id) map.set(e.id, e); });
          EMBEDDED_KB.entries = Array.from(map.values());
          EMBEDDED_KB.totalEntries = EMBEDDED_KB.entries.length;
        }
      })
      .catch(() => {});
  } catch (e) {}

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[?!.,;:'"()\[\]{}।|\/\\-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function retrieveBestFacts(query, maxItems) {
    const limit = maxItems || 6;
    const rawQ = normalizeText(query);
    if (!rawQ) return [];

    const tokens = rawQ.split(" ").filter((w) => w.length >= 2);
    const isBroad2026 = /2026|২০২৬|2027|২০২৭|current affairs|latest|recent|upcoming|future|সাম্প্রতিক|নতুন|ভবিষ্যৎ|আগামী/.test(rawQ);

    const scored = EMBEDDED_KB.entries.map((entry) => {
      let score = 0;
      const hay = normalizeText(
        (entry.subject || "") + " " +
        (entry.period || "") + " " +
        (entry.tags || []).join(" ") + " " +
        (entry.fact_en || "") + " " +
        (entry.fact_bn || "")
      );

      for (const tag of (entry.tags || [])) {
        const nTag = normalizeText(tag);
        if (nTag && rawQ.includes(nTag)) score += 10;
      }
      for (const tok of tokens) {
        if (tok === "2026" || tok === "২০২৬" || tok === "2027" || tok === "২০২৭") continue;
        if (hay.includes(tok)) score += 2.5;
      }
      if (score === 0 && isBroad2026) {
        score = 1;
      }
      return { entry, score };
    }).filter((x) => x.score > 0);

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((s) => s.entry);
  }

  window.getBQ2026Context = function (query) {
    const matches = retrieveBestFacts(query, 6);
    if (!matches.length) return "";
    return matches
      .map((m, idx) => `${idx + 1}. [${m.subject} | ${m.period}] ${m.fact_en} || বাংলা: ${m.fact_bn}`)
      .join("\n");
  };

  // Direct local search helper if user asks about 2026/2027 and backend doesn't know
  window.searchBQ2026LocalAnswer = function (query) {
    const matches = retrieveBestFacts(query, 4);
    if (!matches.length) return "";
    const isBn = /[\u0980-\u09FF]/.test(String(query || ""));
    return matches
      .map((m, i) => `${i + 1}. ${isBn ? m.fact_bn : m.fact_en}`)
      .join("\n\n");
  };

  function injectContextIntoPayload(bodyObj) {
    if (!bodyObj || typeof bodyObj !== "object") return false;

    // Extract user query from all common AI payload formats (Backend API, Gemini REST, OpenAI/Groq/OpenRouter)
    let userQuery = "";
    if (typeof bodyObj.question === "string") userQuery = bodyObj.question;
    else if (typeof bodyObj.prompt === "string") userQuery = bodyObj.prompt;
    else if (typeof bodyObj.message === "string") userQuery = bodyObj.message;
    else if (typeof bodyObj.query === "string") userQuery = bodyObj.query;
    else if (typeof bodyObj.text === "string") userQuery = bodyObj.text;
    else if (typeof bodyObj.input === "string") userQuery = bodyObj.input;
    else if (Array.isArray(bodyObj.messages) && bodyObj.messages.length) {
      const lastU = [...bodyObj.messages].reverse().find((m) => m && m.role === "user");
      if (lastU) {
        if (typeof lastU.content === "string") userQuery = lastU.content;
        else if (Array.isArray(lastU.content)) {
          userQuery = lastU.content.map((p) => (p && p.text) || "").join(" ");
        }
      }
    } else if (Array.isArray(bodyObj.contents) && bodyObj.contents.length) {
      // Google Gemini generateContent REST format
      const lastC = [...bodyObj.contents].reverse().find((c) => c && (!c.role || c.role === "user"));
      if (lastC && Array.isArray(lastC.parts)) {
        userQuery = lastC.parts.map((p) => (p && p.text) || "").join(" ");
      }
    }

    const ctx = window.getBQ2026Context(userQuery);
    if (!ctx) return false;

    const note =
      "\n\n[VERIFIED BONGOQUIZ-GK 2026 & UPCOMING 2027 KNOWLEDGE BASE — Answer accurately using these verified facts in the user's language]:\n" +
      ctx;

    let mutated = false;
    if (typeof bodyObj.context === "string") { bodyObj.context += note; mutated = true; }
    if (typeof bodyObj.systemPrompt === "string") { bodyObj.systemPrompt += note; mutated = true; }
    if (typeof bodyObj.system_prompt === "string") { bodyObj.system_prompt += note; mutated = true; }
    if (typeof bodyObj.system === "string") { bodyObj.system += note; mutated = true; }
    if (typeof bodyObj.instructions === "string") { bodyObj.instructions += note; mutated = true; }

    if (typeof bodyObj.question === "string") { bodyObj.question += note; mutated = true; }
    if (typeof bodyObj.prompt === "string") { bodyObj.prompt += note; mutated = true; }
    if (typeof bodyObj.message === "string") { bodyObj.message += note; mutated = true; }
    if (typeof bodyObj.query === "string") { bodyObj.query += note; mutated = true; }
    if (typeof bodyObj.text === "string") { bodyObj.text += note; mutated = true; }
    if (typeof bodyObj.input === "string") { bodyObj.input += note; mutated = true; }

    if (Array.isArray(bodyObj.messages) && bodyObj.messages.length) {
      bodyObj.messages = [
        { role: "system", content: note.trim() },
        ...bodyObj.messages
      ];
      mutated = true;
    }

    if (Array.isArray(bodyObj.contents) && bodyObj.contents.length) {
      if (bodyObj.systemInstruction && Array.isArray(bodyObj.systemInstruction.parts)) {
        bodyObj.systemInstruction.parts.push({ text: note });
      } else {
        const lastIdx = bodyObj.contents.length - 1;
        if (bodyObj.contents[lastIdx] && Array.isArray(bodyObj.contents[lastIdx].parts)) {
          bodyObj.contents[lastIdx].parts.push({ text: note });
        }
      }
      mutated = true;
    }

    return mutated;
  }

  function isAiRequestUrl(url) {
    const u = String(url || "").toLowerCase();
    if (!u) return false;
    if (u.includes("/api/admin-auth") || u.includes("/api/teacher-auth") || u.includes("/api/admin-config") || u.includes("/api/translate") || u.includes("firebase") || u.includes("clarity.ms")) {
      return false;
    }
    return (
      u.includes("/api/ask") ||
      u.includes("generativelanguage.googleapis.com") ||
      u.includes("api.groq.com") ||
      u.includes("openrouter.ai") ||
      u.includes("api.openai.com") ||
      u.includes("api.anthropic.com") ||
      u.includes("api.mistral.ai") ||
      u.includes("together.xyz")
    );
  }

  // 1. Intercept window.fetch (covers /api/* AND direct Gemini/Groq/OpenRouter/OpenAI endpoints)
  const origFetch = window.fetch;
  if (typeof origFetch === "function" && !window.__bq2026UniversalFetch) {
    window.__bq2026UniversalFetch = true;
    window.fetch = async function (input, init) {
      try {
        const url = typeof input === "string" ? input : (input && input.url ? input.url : "");
        const method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
        if (isAiRequestUrl(url) && method === "POST" && init && typeof init.body === "string") {
          const parsed = JSON.parse(init.body);
          if (injectContextIntoPayload(parsed)) {
            const nextInit = Object.assign({}, init, { body: JSON.stringify(parsed) });
            return origFetch.call(this, input, nextInit);
          }
        }
      } catch (e) {}
      return origFetch.apply(this, arguments);
    };
  }

  // 2. Intercept XMLHttpRequest as well (in case AI widget uses XHR)
  const OrigXHR = window.XMLHttpRequest;
  if (OrigXHR && !window.__bq2026UniversalXHR) {
    window.__bq2026UniversalXHR = true;
    const origOpen = OrigXHR.prototype.open;
    const origSend = OrigXHR.prototype.send;
    OrigXHR.prototype.open = function (method, url) {
      this.__bqMethod = String(method || "GET").toUpperCase();
      this.__bqUrl = String(url || "");
      return origOpen.apply(this, arguments);
    };
    OrigXHR.prototype.send = function (body) {
      try {
        if (isAiRequestUrl(this.__bqUrl) && this.__bqMethod === "POST" && typeof body === "string") {
          const parsed = JSON.parse(body);
          if (injectContextIntoPayload(parsed)) {
            return origSend.call(this, JSON.stringify(parsed));
          }
        }
      } catch (e) {}
      return origSend.apply(this, arguments);
    };
  }
})();

/* ==================== V97: ORIGINAL DESIGN PRESERVED + DESKTOP HAMBURGER (☰) MENU + SMOOTH SCROLL ==================== */
(function () {
  const path = (window.location.pathname || "").toLowerCase();
  if (path.includes("admin.html")) return;

  function injectV97Styles() {
    if (document.getElementById("bqV97CleanDesktopStyle")) return;
    const st = document.createElement("style");
    st.id = "bqV97CleanDesktopStyle";
    st.textContent = `
      /* 1. Smooth 1-Finger Scrolling Everywhere (Never lock scroll in Landscape or Desktop Mode) */
      html:not([style*="overflow: hidden"]) {
        height: auto !important;
        min-height: 100% !important;
        overflow-x: clip !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch !important;
      }
      body:not([style*="overflow: hidden"]) {
        height: auto !important;
        max-height: none !important;
        overflow-x: clip !important;
        overflow-y: visible !important;
        touch-action: pan-y pinch-zoom !important;
      }

      /* 2. Desktop & Laptop Enhancements (NEVER touch header.hero .container or reorder elements!) */
      @media (min-width: 820px) {
        /* A. Keep Hamburger (☰) Menu Button ALWAYS visible on Desktop Navbar (just like Mobile) */
        .navbar .nav-container {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          position: relative !important;
          width: 100% !important;
          max-width: 1320px !important;
          margin: 0 auto !important;
          box-sizing: border-box !important;
        }

        .navbar .logo {
          flex-shrink: 0 !important;
          white-space: nowrap !important;
        }

        .navbar #bqNavThemeBtn {
          margin-left: auto !important;
          margin-right: 10px !important;
          flex-shrink: 0 !important;
        }

        .navbar #menuToggle,
        .navbar .menu-toggle,
        .navbar #hamburgerBtn,
        .navbar .hamburger,
        .navbar .nav-toggle,
        .navbar #navToggle,
        .navbar button[aria-label*="Menu"],
        .navbar button[aria-label*="menu"] {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          visibility: visible !important;
          opacity: 1 !important;
          position: relative !important;
          flex-shrink: 0 !important;
          cursor: pointer !important;
        }

        /* Keep desktop .nav-links tucked inside the ☰ menu dropdown instead of cluttering the top bar */
        .navbar .nav-links {
          display: none !important;
        }

        .navbar .nav-links.open,
        .navbar .nav-links.active,
        .navbar .nav-links.show {
          display: flex !important;
          flex-direction: column !important;
          align-items: stretch !important;
          position: absolute !important;
          top: calc(100% + 8px) !important;
          right: 16px !important;
          left: auto !important;
          width: 248px !important;
          max-width: calc(100vw - 32px) !important;
          height: auto !important;
          max-height: 78vh !important;
          overflow-y: auto !important;
          padding: 10px !important;
          margin: 0 !important;
          gap: 4px !important;
          list-style: none !important;
          border-radius: 16px !important;
          background: var(--surface, #FFFFFF) !important;
          border: 1px solid var(--border, #E2E8F0) !important;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.18) !important;
          z-index: 9999 !important;
          opacity: 1 !important;
          visibility: visible !important;
          transform: none !important;
          pointer-events: auto !important;
          box-sizing: border-box !important;
        }

        html[data-theme="dark"] .navbar .nav-links.open,
        html[data-theme="dark"] .navbar .nav-links.active,
        html[data-theme="dark"] .navbar .nav-links.show {
          background: #121215 !important;
          border-color: #27272A !important;
          box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55) !important;
        }

        .navbar .nav-links.open li,
        .navbar .nav-links.active li,
        .navbar .nav-links.show li {
          width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        .navbar .nav-links.open a,
        .navbar .nav-links.active a,
        .navbar .nav-links.show a {
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
          width: 100% !important;
          padding: 10px 12px !important;
          border-radius: 10px !important;
          font-size: 0.9rem !important;
          white-space: nowrap !important;
          box-sizing: border-box !important;
        }

        /* B. Front Page (index.html) & Login Page (login.html) — Preserve 100% Original Design, Just Comfortable Desktop Width & Zero Bottom Cutoff */
        body.welcome-body,
        body.login-body,
        body.auth-body {
          min-height: 100vh !important;
          height: auto !important;
          max-height: none !important;
          padding: 28px 32px !important;
          box-sizing: border-box !important;
        }

        .welcome-wrapper,
        .login-wrapper,
        .auth-wrapper {
          width: 100% !important;
          max-width: 820px !important;
          margin: 0 auto !important;
          height: auto !important;
          max-height: none !important;
          overflow: visible !important;
        }

        .welcome-card,
        .welcome-card.clean-welcome,
        .login-card,
        .auth-card {
          width: 100% !important;
          max-width: 820px !important;
          margin: 0 auto !important;
          height: auto !important;
          max-height: none !important;
          overflow: visible !important;
          box-sizing: border-box !important;
        }

        /* C. Gentle Full-Screen Width for Main, Quiz, Topic & Teacher Pages (WITHOUT altering display/flex/grid!) */
        main,
        .teacher-main,
        .quiz-container,
        .quiz-wrapper {
          max-width: 1280px !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
      }
    `;
    (document.head || document.documentElement).appendChild(st);
  }

  function setupDesktopHamburgerOutsideClose() {
    document.addEventListener("click", (e) => {
      if (window.innerWidth < 820) return;
      const navLinks = document.querySelector(".navbar .nav-links");
      if (!navLinks) return;
      const isOpen = navLinks.classList.contains("open") || navLinks.classList.contains("active") || navLinks.classList.contains("show");
      if (!isOpen) return;
      const nav = document.querySelector(".navbar");
      if (nav && nav.contains(e.target)) return;
      navLinks.classList.remove("open", "active", "show");
    });
  }

  injectV97Styles();
  document.addEventListener("DOMContentLoaded", () => {
    injectV97Styles();
    setupDesktopHamburgerOutsideClose();
  });
})();


/* ==================== V99: SECURITY SHIELD (BRUTE-FORCE LOCKOUT, API RATE LIMIT, XSS SANITIZER & TABNABBING GUARD) ==================== */
(function () {
  const path = (window.location.pathname || "").toLowerCase();
  if (path.includes("admin.html")) return;

  const isTeacherPage = path.includes("teacher.html");
  const LOCK_KEY = "bq_teacher_lock_v1";
  const MAX_TEACHER_FAILS = 5;
  const LOCK_DURATION_MS = 10 * 60 * 1000; // 10 minutes
  const LOGS_ALERT_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/activity_logs/security_alerts.json";

  // 1. Safe Input Sanitizer (Preserves Bengali/English text; strips HTML tags, <script>, javascript: URIs & event handlers)
  function sanitizeUserText(val, maxLen) {
    if (typeof val !== "string") return val;
    let s = val
      .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, "")
      .replace(/<\/?[a-z][^>]*>/gi, "")
      .replace(/javascript\s*:/gi, "")
      .replace(/data\s*:\s*text\/html/gi, "")
      .replace(/\bon[a-z]+\s*=/gi, "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .trim();
    const lim = maxLen || 600;
    if (s.length > lim) s = s.slice(0, lim);
    return s;
  }

  function deepSanitizePayload(obj, depth) {
    const d = depth || 0;
    if (d > 5 || obj === null || obj === undefined) return obj;
    if (typeof obj === "string") return sanitizeUserText(obj, 600);
    if (Array.isArray(obj)) return obj.slice(0, 50).map((item) => deepSanitizePayload(item, d + 1));
    if (typeof obj === "object") {
      const out = {};
      for (const [k, v] of Object.entries(obj)) {
        if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
        const maxFieldLen = (k === "text" || k === "bannerText" || k === "maintenanceMsg" || k === "reason") ? 500 : 200;
        out[k] = typeof v === "string" ? sanitizeUserText(v, maxFieldLen) : deepSanitizePayload(v, d + 1);
      }
      return out;
    }
    return obj;
  }

  // Expose helper globally without overriding anything
  window.bqSanitizeText = sanitizeUserText;

  // 2. Non-intrusive Rate-Limit Toast
  function showSecurityToast(msg) {
    try {
      let t = document.getElementById("bqSecRateToast");
      if (!t) {
        t = document.createElement("div");
        t.id = "bqSecRateToast";
        t.style.cssText = [
          "position:fixed", "bottom:20px", "left:50%", "transform:translateX(-50%)",
          "z-index:999998", "max-width:92vw", "padding:10px 16px", "border-radius:12px",
          "background:#18181B", "color:#FEF08A", "border:1px solid #F59E0B",
          "font-size:0.82rem", "font-weight:600", "text-align:center",
          "box-shadow:0 12px 30px rgba(0,0,0,0.45)",
          "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
        ].join(";");
        document.body.appendChild(t);
      }
      t.textContent = msg;
      t.style.display = "block";
      clearTimeout(t.__hideTimer);
      t.__hideTimer = setTimeout(() => { t.style.display = "none"; }, 3600);
    } catch (e) {}
  }

  // 3. Teacher Portal Brute-Force Lockout (Persistent across tab reloads via localStorage)
  function getTeacherLockState() {
    try {
      const raw = localStorage.getItem(LOCK_KEY);
      if (!raw) return { fails: 0, lockedUntil: 0 };
      const parsed = JSON.parse(raw);
      return {
        fails: Number(parsed.fails) || 0,
        lockedUntil: Number(parsed.lockedUntil) || 0
      };
    } catch (e) {
      return { fails: 0, lockedUntil: 0 };
    }
  }

  function saveTeacherLockState(st) {
    try { localStorage.setItem(LOCK_KEY, JSON.stringify(st)); } catch (e) {}
  }

  function isVisibleEl(el) {
    if (!el || el.offsetParent === null) return false;
    try {
      const cs = window.getComputedStyle(el);
      return cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity || "1") > 0;
    } catch (e) { return true; }
  }

  function findTeacherLoginFormAndPass() {
    if (!isTeacherPage) return null;
    const forms = document.querySelectorAll("form");
    for (const form of forms) {
      const inputs = form.querySelectorAll("input");
      for (const inp of inputs) {
        const t = (inp.type || "").toLowerCase();
        const meta = ((inp.id || "") + " " + (inp.name || "") + " " + (inp.placeholder || "")).toLowerCase();
        if (t === "password" || /passcode|password/.test(meta)) {
          return { form, passInput: inp };
        }
      }
    }
    return null;
  }

  function setupTeacherBruteForceLockout() {
    if (!isTeacherPage) return;
    let lockTick = null;

    function renderLockUI() {
      const found = findTeacherLoginFormAndPass();
      if (!found) return;
      const { form, passInput } = found;
      const submitBtn = form.querySelector("button[type='submit'], button");
      let banner = document.getElementById("bqTeacherLockBanner");
      const st = getTeacherLockState();
      const rem = st.lockedUntil - Date.now();

      if (rem > 0) {
        if (!banner) {
          banner = document.createElement("p");
          banner.id = "bqTeacherLockBanner";
          banner.style.cssText = "margin:10px 0 0;padding:8px 12px;border-radius:10px;background:rgba(239,68,68,0.12);border:1px solid #EF4444;color:#EF4444;font-size:0.8rem;font-weight:600;text-align:center;";
          form.appendChild(banner);
        }
        const mins = Math.floor(rem / 60000);
        const secs = Math.floor((rem % 60000) / 1000);
        banner.textContent = `Too many failed attempts. Locked for ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.`;
        banner.style.display = "block";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.style.opacity = "0.55";
        }
        if (!lockTick) {
          lockTick = setInterval(renderLockUI, 1000);
        }
      } else {
        if (st.lockedUntil > 0) {
          saveTeacherLockState({ fails: 0, lockedUntil: 0 });
        }
        if (banner) banner.style.display = "none";
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = "";
        }
        if (lockTick) {
          clearInterval(lockTick);
          lockTick = null;
        }
      }
    }

    document.addEventListener("submit", (e) => {
      const found = findTeacherLoginFormAndPass();
      if (!found || e.target !== found.form) return;

      const st = getTeacherLockState();
      if (st.lockedUntil > Date.now()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        renderLockUI();
        return;
      }

      const passInput = found.passInput;
      const textInput = found.form.querySelector("input[type='text']");
      const triedName = sanitizeUserText(textInput && textInput !== passInput ? textInput.value : "Unnamed", 80) || "Unnamed";

      setTimeout(() => {
        if (isVisibleEl(passInput)) {
          const cur = getTeacherLockState();
          const nextFails = cur.fails + 1;
          if (nextFails >= MAX_TEACHER_FAILS) {
            const until = Date.now() + LOCK_DURATION_MS;
            saveTeacherLockState({ fails: nextFails, lockedUntil: until });
            renderLockUI();
            if (navigator.onLine) {
              fetch(LOGS_ALERT_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  portal: "Teacher Portal",
                  triedName,
                  attemptCount: nextFails,
                  status: "Locked for 10 min (5+ Failed Attempts)",
                  time: Date.now()
                })
              }).catch(() => {});
            }
          } else {
            saveTeacherLockState({ fails: nextFails, lockedUntil: 0 });
          }
        } else {
          // Login succeeded -> reset lockout counter
          saveTeacherLockState({ fails: 0, lockedUntil: 0 });
          renderLockUI();
        }
      }, 1250);
    }, true);

    renderLockUI();
  }

  // 4. API Rate Limiting & Outgoing Payload Sanitization (Zero interference with V92 AI Knowledge Injection!)
  const rateBuckets = {
    ai: { stamps: [], limit: 12, windowMs: 60000, minGapMs: 1400, lastTs: 0 },
    translate: { stamps: [], limit: 25, windowMs: 60000, minGapMs: 300, lastTs: 0 },
    log: { stamps: [], limit: 30, windowMs: 60000, minGapMs: 150, lastTs: 0 }
  };

  function checkRateBucket(name) {
    const b = rateBuckets[name];
    if (!b) return { ok: true };
    const now = Date.now();
    b.stamps = b.stamps.filter((t) => now - t < b.windowMs);
    if (b.lastTs && now - b.lastTs < b.minGapMs) {
      return { ok: false, reason: "Please wait a second before trying again." };
    }
    if (b.stamps.length >= b.limit) {
      return { ok: false, reason: "Rate limit reached. Please wait a minute and try again." };
    }
    b.stamps.push(now);
    b.lastTs = now;
    return { ok: true };
  }

  const prevFetch = window.fetch;
  if (typeof prevFetch === "function" && !window.__bqV99SecFetchWrapped) {
    window.__bqV99SecFetchWrapped = true;
    window.fetch = async function (input, init) {
      try {
        const url = typeof input === "string" ? input : (input && input.url ? input.url : "");
        const u = String(url || "").toLowerCase();
        const method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();

        // A. Rate-limit Translate API
        if (method === "POST" && u.includes("/api/translate")) {
          const chk = checkRateBucket("translate");
          if (!chk.ok) {
            showSecurityToast(chk.reason);
            return new Response(JSON.stringify({ error: chk.reason }), {
              status: 429,
              headers: { "Content-Type": "application/json" }
            });
          }
        }

        // A2. Passively capture signed Teacher session token on /api/teacher-auth login (for RBAC notice publishing)
        if (method === "POST" && u.includes("/api/teacher-auth")) {
          const authRes = await prevFetch.apply(this, arguments);
          try {
            if (authRes && authRes.ok) {
              const cloned = authRes.clone();
              cloned.json().then((d) => {
                if (d && d.ok && d.token) {
                  try { sessionStorage.setItem("bq_teacher_token_v1", d.token); } catch (e) {}
                }
              }).catch(() => {});
            }
          } catch (e) {}
          return authRes;
        }

        // B. Rate-limit AI Assistant API calls (strictly /api/ask and external LLM endpoints)
        const isAiCall =
          method === "POST" &&
          !u.includes("/api/admin-auth") &&
          !u.includes("/api/teacher-auth") &&
          !u.includes("/api/admin-config") &&
          !u.includes("/api/translate") &&
          (u.includes("/api/ask") ||
            u.includes("generativelanguage.googleapis.com") ||
            u.includes("api.groq.com") ||
            u.includes("openrouter.ai") ||
            u.includes("api.openai.com"));

        if (isAiCall) {
          const chk = checkRateBucket("ai");
          if (!chk.ok) {
            showSecurityToast(chk.reason);
            return new Response(JSON.stringify({ error: chk.reason, answer: chk.reason, reply: chk.reason }), {
              status: 429,
              headers: { "Content-Type": "application/json" }
            });
          }
        }

        // C. Sanitize outgoing Firebase activity_logs & Teacher notice writes against XSS/bloated payloads
        if ((method === "POST" || method === "PUT") && u.includes("firebasedatabase.app") && init && typeof init.body === "string") {
          if (u.includes("/activity_logs/")) {
            const chk = checkRateBucket("log");
            if (!chk.ok) {
              return new Response(JSON.stringify({ ok: false, rateLimited: true }), {
                status: 429,
                headers: { "Content-Type": "application/json" }
              });
            }
            const cleaned = deepSanitizePayload(JSON.parse(init.body));
            const nextInit = Object.assign({}, init, { body: JSON.stringify(cleaned) });
            return prevFetch.call(this, input, nextInit);
          }
        }
      } catch (e) {}
      return prevFetch.apply(this, arguments);
    };
  }

  // 5. Security Hygiene: Referrer Policy, External Link Tabnabbing Guard & Unauthorized Iframe Guard
  function applyBrowserSecurityHygiene() {
    try {
      if (document.head && !document.querySelector('meta[name="referrer"]')) {
        const m = document.createElement("meta");
        m.name = "referrer";
        m.content = "strict-origin-when-cross-origin";
        document.head.appendChild(m);
      }

      // Protect all external target="_blank" links from reverse tabnabbing
      document.querySelectorAll('a[target="_blank"]').forEach((a) => {
        const rel = (a.getAttribute("rel") || "").toLowerCase();
        const parts = new Set(rel.split(/\s+/).filter(Boolean));
        parts.add("noopener");
        parts.add("noreferrer");
        a.setAttribute("rel", Array.from(parts).join(" "));
      });

      // Prevent unauthorized third-party clickjacking iframes (never affects normal browser or Android WebView/APK)
      if (window.top && window.top !== window.self) {
        let sameOriginFrame = false;
        try {
          sameOriginFrame = window.top.location.origin === window.location.origin;
        } catch (e) {
          sameOriginFrame = false;
        }
        if (!sameOriginFrame) {
          try { window.top.location = window.self.location.href; } catch (e) {}
        }
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      applyBrowserSecurityHygiene();
      setupTeacherBruteForceLockout();
    });
  } else {
    applyBrowserSecurityHygiene();
    setupTeacherBruteForceLockout();
  }
})();
/* ==================== LIVE ONLINE PRESENCE ==================== */
(function () {
  const path = (window.location.pathname || "").toLowerCase();
  if (path.includes("admin.html")) return;

  const LIVE_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/bq_live.json";
  let hbTimer = null, lastSent = 0;

  function getDevId() {
    try {
      let id = localStorage.getItem("bq_device_id_v1");
      if (!id) {
        id = "DEV-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Date.now().toString(36).slice(-4).toUpperCase();
        localStorage.setItem("bq_device_id_v1", id);
      }
      return id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60);
    } catch (e) {
      return "DEV_GUEST_" + Math.random().toString(36).slice(2, 8).toUpperCase();
    }
  }

  function getUserInfo() {
    let tName = "";
    try { tName = sessionStorage.getItem("bq_teacher_name") || localStorage.getItem("bq_teacher_name_v1") || ""; } catch (e) {}
    if ((path.includes("teacher.html") || tName) && tName.trim().length >= 2) {
      return { role: "teacher", name: tName.trim().slice(0, 45), department: "Faculty" };
    }
    for (const k of ["bq_student_profile", "bq_user", "bongoquiz_user", "studentProfile", "bq_profile"]) {
      try {
        const obj = JSON.parse(localStorage.getItem(k) || "null");
        const nm = obj && (obj.name || obj.studentName);
        if (nm && String(nm).trim().length >= 2) {
          return { role: "student", name: String(nm).trim().slice(0, 45), department: String(obj.department || obj.dept || "General").trim().slice(0, 45) };
        }
      } catch (e) {}
    }
    try {
      const last = localStorage.getItem("bq_last_student_name_v1") || "";
      if (last.trim().length >= 2) return { role: "student", name: last.trim().slice(0, 45), department: "General" };
    } catch (e) {}
    return { role: "visitor", name: "Guest Visitor", department: "" };
  }

  function pingOnline(force) {
    if (!navigator.onLine || (document.visibilityState === "hidden" && !force)) return;
    const now = Date.now();
    if (!force && now - lastSent < 8000) return;
    lastSent = now;
    const devId = getDevId(), info = getUserInfo();
    fetch(LIVE_URL, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [devId]: { deviceId: devId, role: info.role, name: info.name, department: info.department, online: true, lastSeen: now } })
    }).catch(() => {});
  }

  function pingOffline() {
    const devId = getDevId();
    fetch(LIVE_URL, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ [devId]: { deviceId: devId, online: false, lastSeen: 0 } })
    }).catch(() => {});
  }

  function init() {
    pingOnline(true);
    if (hbTimer) clearInterval(hbTimer);
    hbTimer = setInterval(() => pingOnline(false), 25000);
    document.addEventListener("visibilitychange", () => (document.visibilityState === "visible" ? pingOnline(true) : pingOffline()));
    window.addEventListener("pagehide", pingOffline);
    window.addEventListener("beforeunload", pingOffline);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
/* ==================== ZOOM HORIZONTAL PAN FIX ==================== */
(function () {
  function enableZoomPanXY() {
    if (document.getElementById("bqZoomPanXYFix")) return;
    const st = document.createElement("style");
    st.id = "bqZoomPanXYFix";
    st.textContent = `
      html body:not([style*="overflow: hidden"]) {
        touch-action: pan-x pan-y pinch-zoom !important;
      }
    `;
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enableZoomPanXY);
  else enableZoomPanXY();
})();
