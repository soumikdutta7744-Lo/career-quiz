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
    if (meta) meta.setAttribute("content", actual === "dark" ? "#0B1120" : "#2563EB");
    updateButtonLabel(mode);
  }

  function updateButtonLabel(mode) {
    const btn = document.getElementById("bqThemeToggle");
    if (!btn) return;
    if (mode === "auto") btn.innerHTML = "🌓 Auto";
    else if (mode === "light") btn.innerHTML = "☀️ Light";
    else btn.innerHTML = "🌙 Dark";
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

  // Inject floating compact toggle button on DOMContentLoaded
  function mountToggle() {
    if (document.getElementById("bqThemeToggle")) return;
    const btn = document.createElement("button");
    btn.id = "bqThemeToggle";
    btn.type = "button";
    btn.className = "theme-toggle-btn";
    btn.title = "Switch Theme: Auto / Light / Dark";
    btn.setAttribute("aria-label", "Switch Theme Mode");
    btn.addEventListener("click", function () {
      const cur = getSavedMode();
      const next = cur === "auto" ? "light" : (cur === "light" ? "dark" : "auto");
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);
    });
    document.body.appendChild(btn);
    updateButtonLabel(getSavedMode());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountToggle);
  } else {
    mountToggle();
  }
})();
