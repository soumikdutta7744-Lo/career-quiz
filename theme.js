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
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
    applyTheme(next);
  }

  function ensureNavbarThemeToggle() {
    if (window.location.pathname.toLowerCase().includes("admin.html")) return;
    // Check if a visible theme toggle already exists outside the collapsed mobile nav-links
    const existing = document.querySelector("#themeToggleBtn, [data-theme-toggle]");
    const insideCollapsedMenu = existing && existing.closest(".nav-links");
    if (existing && !insideCollapsedMenu) return;
    if (document.getElementById("bqNavThemeBtn")) return;

    const navContainer = document.querySelector(".nav-container, .navbar .container, header .container");
    if (!navContainer) return;

    const btn = document.createElement("button");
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
      "box-shadow:0 1px 4px rgba(0,0,0,0.06)"
    ].join(";");
    btn.addEventListener("click", cycleTheme);

    const menuBtn = navContainer.querySelector(".menu-toggle, #menuToggle, .hamburger, button[aria-label*='Menu'], button[aria-label*='menu']");
    if (menuBtn && menuBtn.parentNode === navContainer) {
      navContainer.insertBefore(btn, menuBtn);
    } else {
      navContainer.appendChild(btn);
    }
    applyTheme(getSavedMode());
  }

  // Per-Login 1-Time Hero Badge/Intro Animation (Keeps 3-card stat carousel running!)
  function applyPerLoginHeroAnimationRule() {
    const KEY = "bq_hero_intro_played_v1";
    try {
      if (sessionStorage.getItem(KEY) === "1") {
        const st = document.createElement("style");
        st.id = "bqHeroOnceStyle";
        st.textContent = [
          ".hero-badge, .hero-badge *, .hero h1, .hero-title, .hero-sub, .hero-actions {",
          "  animation: none !important;",
          "  transition: none !important;",
          "}"
        ].join("\n");
        document.head.appendChild(st);
      } else {
        setTimeout(() => {
          try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
        }, 2200);
      }
    } catch (e) {}
  }

  applyTheme(getSavedMode());
  applyPerLoginHeroAnimationRule();

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", () => {
      if (getSavedMode() === "auto") applyTheme("auto");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureNavbarThemeToggle();
    applyTheme(getSavedMode());
    document.querySelectorAll("#themeToggleBtn, [data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", cycleTheme);
    });
  });
})();

/* ==================== V61: FLOATING NOTICE BUBBLE, NOTICE BOARD, REAL-TIME SYNC & TOPIC IMAGE HEALER ==================== */
(function () {
  const isAdminPage = window.location.pathname.toLowerCase().includes("admin.html");
  const CONFIG_URL = "https://bongoquiz-gk-default-rtdb.asia-southeast1.firebasedatabase.app/site_config.json";
  const BYPASS_KEY = "bq_admin_bypass_v1";
  const DISMISSED_NOTICE_KEY = "bq_dismissed_notice_v1";
  let lastConfig = null;
  let lastConfigStr = "";
  let sseSource = null;
  let autoMinTimer = null;

  function isAdminBypassActive() {
    try { return localStorage.getItem(BYPASS_KEY) === "1"; } catch (e) { return false; }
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

  // ---------- 1. OFFLINE TOP BAR ----------
  function setOfflineBanner(isOffline) {
    let bar = document.getElementById("bqOfflineBanner");
    if (!isOffline) {
      if (bar) bar.remove();
      document.body.style.paddingTop = "";
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "bqOfflineBanner";
      bar.style.cssText = [
        "position:fixed", "top:0", "left:0", "right:0", "width:100%", "z-index:99990",
        "box-sizing:border-box", "background:#78350F", "color:#FEF3C7",
        "border-bottom:2px solid #D97706", "padding:7px 14px", "text-align:center",
        "font-size:0.78rem", "font-weight:700",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
      ].join(";");
      bar.textContent = "Offline Mode: শুধু Solo প্র্যাকটিস কুইজ চালু আছে (Translate, AI, 1v1 Battle ও Exam-এর জন্য ইন্টারনেট অন করুন)";
      document.body.appendChild(bar);
    }
    document.body.style.paddingTop = bar.offsetHeight + "px";
  }

  // ---------- 2. CENTER POP-UP NOTICE -> AUTO-MINIMIZE TO DRAGGABLE SIDE BUBBLE ----------
  function removeNoticeUI() {
    if (autoMinTimer) { clearTimeout(autoMinTimer); autoMinTimer = null; }
    ["bqNoticePopup", "bqNoticeBubble", "bqBubbleDismissZone"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  function showNoticePopup(text, noticeId, autoMinimize) {
    const existing = document.getElementById("bqNoticePopup");
    if (existing) existing.remove();
    const bubble = document.getElementById("bqNoticeBubble");
    if (bubble) bubble.style.display = "none";

    const overlay = document.createElement("div");
    overlay.id = "bqNoticePopup";
    overlay.style.cssText = [
      "position:fixed", "inset:0", "z-index:99995",
      "background:rgba(9,9,11,0.58)", "backdrop-filter:blur(3px)",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:20px", "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");

    overlay.innerHTML = `
      <div style="max-width:380px;width:100%;background:#111827;color:#F8FAFC;border:1px solid #1F2937;border-top:4px solid #10B981;border-radius:16px;padding:22px 20px;box-shadow:0 20px 45px rgba(0,0,0,0.45);text-align:center;">
        <div style="display:inline-flex;align-items:center;gap:6px;background:#064E3B;color:#A7F3D0;padding:4px 11px;border-radius:999px;font-size:0.74rem;font-weight:700;margin-bottom:12px;">
          📢 Notice Announcement
        </div>
        <p style="font-size:0.96rem;line-height:1.58;color:#F1F5F9;margin-bottom:18px;word-break:break-word;">${escHtml(text)}</p>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button type="button" id="bqNoticeMinBtn" style="flex:1;padding:9px 14px;border-radius:10px;border:none;background:#10B981;color:#052E16;font-weight:700;font-size:0.85rem;cursor:pointer;">OK (Minimize)</button>
          <button type="button" id="bqNoticeAllBtn" style="padding:9px 14px;border-radius:10px;border:1px solid #374151;background:#1F2937;color:#E2E8F0;font-weight:600;font-size:0.85rem;cursor:pointer;">Notice Board</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const minimizeNow = () => {
      if (autoMinTimer) { clearTimeout(autoMinTimer); autoMinTimer = null; }
      overlay.remove();
      showFloatingBubble(text, noticeId);
    };

    document.getElementById("bqNoticeMinBtn").addEventListener("click", minimizeNow);
    document.getElementById("bqNoticeAllBtn").addEventListener("click", () => {
      minimizeNow();
      openNoticeBoardModal();
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) minimizeNow();
    });

    if (autoMinimize) {
      if (autoMinTimer) clearTimeout(autoMinTimer);
      autoMinTimer = setTimeout(minimizeNow, 4500);
    }
  }

  function showFloatingBubble(text, noticeId) {
    let bubble = document.getElementById("bqNoticeBubble");
    if (bubble) {
      bubble.style.display = "flex";
      return;
    }

    // Bottom X Dismiss Zone (shown only while dragging)
    let dismissZone = document.getElementById("bqBubbleDismissZone");
    if (!dismissZone) {
      dismissZone = document.createElement("div");
      dismissZone.id = "bqBubbleDismissZone";
      dismissZone.style.cssText = [
        "position:fixed", "bottom:26px", "left:50%", "transform:translateX(-50%) scale(0.8)",
        "width:56px", "height:56px", "border-radius:50%",
        "background:rgba(24,24,27,0.92)", "color:#FAFAFA",
        "border:2px solid #EF4444", "z-index:99993",
        "display:flex", "align-items:center", "justify-content:center",
        "font-size:1.35rem", "font-weight:800", "opacity:0", "pointer-events:none",
        "transition:opacity 0.18s ease, transform 0.18s ease, background 0.18s ease",
        "box-shadow:0 8px 24px rgba(0,0,0,0.4)"
      ].join(";");
      dismissZone.textContent = "✕";
      document.body.appendChild(dismissZone);
    }

    bubble = document.createElement("div");
    bubble.id = "bqNoticeBubble";
    bubble.title = "Tap to read notice • Drag to bottom ✕ to close";
    bubble.style.cssText = [
      "position:fixed", "left:14px", "top:42%", "z-index:99994",
      "width:50px", "height:50px", "border-radius:50%",
      "background:#0F5132", "color:#ECFDF5", "border:2px solid #10B981",
      "display:flex", "align-items:center", "justify-content:center",
      "cursor:grab", "user-select:none", "touch-action:none",
      "box-shadow:0 6px 18px rgba(0,0,0,0.32)"
    ].join(";");
    bubble.innerHTML = `
      <span style="font-size:1.25rem;line-height:1;">📢</span>
      <span style="position:absolute;top:-2px;right:-2px;width:13px;height:13px;border-radius:50%;background:#EF4444;border:2px solid #FFFFFF;"></span>
    `;
    document.body.appendChild(bubble);

    let dragging = false;
    let moved = false;
    let startX = 0, startY = 0, origX = 0, origY = 0;

    function getPoint(e) {
      return e.touches ? e.touches[0] : e;
    }

    function isOverDismissZone(cx, cy) {
      const r = dismissZone.getBoundingClientRect();
      const dx = cx - (r.left + r.width / 2);
      const dy = cy - (r.top + r.height / 2);
      return Math.hypot(dx, dy) < 58;
    }

    function onStart(e) {
      const pt = getPoint(e);
      dragging = true;
      moved = false;
      startX = pt.clientX;
      startY = pt.clientY;
      const rect = bubble.getBoundingClientRect();
      origX = rect.left;
      origY = rect.top;
      bubble.style.transition = "none";
      bubble.style.cursor = "grabbing";
    }

    function onMove(e) {
      if (!dragging) return;
      const pt = getPoint(e);
      const dx = pt.clientX - startX;
      const dy = pt.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        dismissZone.style.opacity = "1";
        dismissZone.style.transform = "translateX(-50%) scale(1)";
      }
      if (!moved) return;
      if (e.cancelable) e.preventDefault();
      const nx = Math.max(6, Math.min(window.innerWidth - 56, origX + dx));
      const ny = Math.max(6, Math.min(window.innerHeight - 56, origY + dy));
      bubble.style.left = nx + "px";
      bubble.style.top = ny + "px";

      if (isOverDismissZone(nx + 25, ny + 25)) {
        dismissZone.style.background = "#DC2626";
        dismissZone.style.transform = "translateX(-50%) scale(1.18)";
      } else {
        dismissZone.style.background = "rgba(24,24,27,0.92)";
        dismissZone.style.transform = "translateX(-50%) scale(1)";
      }
    }

    function onEnd() {
      if (!dragging) return;
      dragging = false;
      bubble.style.cursor = "grab";
      dismissZone.style.opacity = "0";
      dismissZone.style.transform = "translateX(-50%) scale(0.8)";
      dismissZone.style.background = "rgba(24,24,27,0.92)";

      if (!moved) {
        showNoticePopup(text, noticeId, false);
        return;
      }

      const rect = bubble.getBoundingClientRect();
      if (isOverDismissZone(rect.left + 25, rect.top + 25)) {
        try { sessionStorage.setItem(DISMISSED_NOTICE_KEY, noticeId); } catch (e) {}
        removeNoticeUI();
        return;
      }

      // Snap neatly to left or right edge
      bubble.style.transition = "left 0.2s ease";
      const snapLeft = (rect.left + 25) < (window.innerWidth / 2) ? 12 : (window.innerWidth - 62);
      bubble.style.left = snapLeft + "px";
    }

    bubble.addEventListener("mousedown", onStart);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
    bubble.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
  }

  function handleNoticeDisplay(cfg) {
    if (!cfg || !cfg.bannerOn || !cfg.bannerText) {
      removeNoticeUI();
      return;
    }
    const noticeId = String(cfg.updatedAt || cfg.bannerText);
    try {
      if (sessionStorage.getItem(DISMISSED_NOTICE_KEY) === noticeId) {
        removeNoticeUI();
        return;
      }
    } catch (e) {}

    const seenKey = "bq_notice_popped_" + noticeId;
    let alreadyPopped = false;
    try { alreadyPopped = sessionStorage.getItem(seenKey) === "1"; } catch (e) {}

    if (!alreadyPopped) {
      try { sessionStorage.setItem(seenKey, "1"); } catch (e) {}
      showNoticePopup(cfg.bannerText, noticeId, true);
    } else {
      showFloatingBubble(cfg.bannerText, noticeId);
    }
  }

  // ---------- 3. NOTICE BOARD INSIDE ☰ THREE-BAR MENU ----------
  function openNoticeBoardModal() {
    const old = document.getElementById("bqNoticeBoardModal");
    if (old) old.remove();

    const cfg = lastConfig || {};
    let list = Array.isArray(cfg.notices) ? [...cfg.notices] : [];
    if (!list.length && cfg.bannerText) {
      list.push({ id: "latest", text: cfg.bannerText, createdAt: cfg.updatedAt || Date.now() });
    }

    const modal = document.createElement("div");
    modal.id = "bqNoticeBoardModal";
    modal.style.cssText = [
      "position:fixed", "inset:0", "z-index:99997",
      "background:rgba(9,9,11,0.62)", "backdrop-filter:blur(3px)",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:18px", "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"
    ].join(";");

    const itemsHtml = list.length
      ? list.map((n, idx) => `
          <div style="padding:12px 14px;border-radius:12px;background:#18181B;border:1px solid #27272A;margin-bottom:10px;text-align:left;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
              <span style="font-size:0.72rem;font-weight:700;color:#10B981;">${idx === 0 ? "LATEST NOTICE" : "NOTICE"}</span>
              <span style="font-size:0.72rem;color:#94A3B8;">${escHtml(formatTime(n.createdAt))}</span>
            </div>
            <p style="font-size:0.88rem;line-height:1.5;color:#F1F5F9;margin:0;word-break:break-word;">${escHtml(n.text)}</p>
          </div>
        `).join("")
      : `<p style="color:#94A3B8;font-size:0.9rem;padding:20px 0;">No notices published yet.</p>`;

    modal.innerHTML = `
      <div style="max-width:440px;width:100%;max-height:80vh;display:flex;flex-direction:column;background:#111827;color:#F8FAFC;border:1px solid #1F2937;border-radius:16px;padding:18px;box-shadow:0 20px 45px rgba(0,0,0,0.45);">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid #1F2937;">
          <strong style="font-size:1.02rem;">📢 Notice Board</strong>
          <button type="button" id="bqCloseNoticeBoard" style="background:#1F2937;color:#F8FAFC;border:1px solid #374151;border-radius:8px;padding:4px 10px;font-weight:700;cursor:pointer;">✕</button>
        </div>
        <div style="overflow-y:auto;padding-right:2px;">${itemsHtml}</div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById("bqCloseNoticeBoard").addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
  }

  function injectNoticeBoardIntoMenu() {
    const navLinks = document.querySelector(".nav-links");
    if (!navLinks || document.getElementById("bqMenuNoticeBoardLi")) return;
    const li = document.createElement("li");
    li.id = "bqMenuNoticeBoardLi";
    li.innerHTML = `<a href="#notice-board" id="bqMenuNoticeBoardLink">📢 Notice Board</a>`;
    navLinks.appendChild(li);
    document.getElementById("bqMenuNoticeBoardLink").addEventListener("click", (e) => {
      e.preventDefault();
      navLinks.classList.remove("open");
      openNoticeBoardModal();
    });
  }

  // ---------- 4. CLEAN SLATE + AMBER MAINTENANCE OVERLAY ----------
  function showMaintenanceScreen(msg) {
    let ov = document.getElementById("bqMaintenanceOverlay");
    const safeMsg = escHtml(msg || "BongoQuiz-Gk is currently being upgraded. Please check back in a few minutes.");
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

    handleNoticeDisplay(cfg);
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
    if (sseSource) { try { sseSource.close(); } catch (e) {} sseSource = null; }
    try {
      sseSource = new EventSource(CONFIG_URL);
      sseSource.addEventListener("put", (ev) => {
        try {
          const payload = JSON.parse(ev.data);
          if (payload && payload.path === "/" && payload.data) renderConfig(payload.data);
          else fetchConfigNow();
        } catch (e) {}
      });
      sseSource.addEventListener("patch", () => fetchConfigNow());
    } catch (e) {}
  }

  // ---------- 5. TOPIC IMAGE AUTO-HEALER (100% OFFLINE SVG ARTWORK) ----------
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
      if (img.complete && img.naturalWidth === 0) healImage(img);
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

    injectNoticeBoardIntoMenu();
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
