// Shared Theme (Dark / Light mode) & Modal Notification Module
(function () {
  const THEME_KEY = "theme";

  const SUN_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </svg>
  `;

  const MOON_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
    </svg>
  `;

  const MODAL_ICONS = {
    success: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    `,
    error: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="m15 9-6 6"></path>
        <path d="m9 9 6 6"></path>
      </svg>
    `,
    warning: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
        <path d="M12 9v4"></path>
        <path d="M12 17h.01"></path>
      </svg>
    `,
    info: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 16v-4"></path>
        <path d="M12 8h.01"></path>
      </svg>
    `,
  };

  const DEFAULT_TITLES = {
    success: "Muvaffaqiyatli",
    error: "Xatolik",
    warning: "Diqqat",
    info: "Xabarnoma",
  };

  function getSavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return "light";
  }

  function applyTheme(theme, animate) {
    if (animate) {
      document.documentElement.classList.add("theme-transition");
      setTimeout(() => {
        document.documentElement.classList.remove("theme-transition");
      }, 320);
    }
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    updateToggleButton(theme);
  }

  function updateToggleButton(theme) {
    const btn = document.querySelector(".theme-toggle-btn");
    if (!btn) return;
    const isDark = theme === "dark";
    btn.setAttribute("aria-label", isDark ? "Light rejimga o'tish" : "Dark rejimga o'tish");
    btn.innerHTML = `
      <span class="theme-icon">${isDark ? SUN_ICON : MOON_ICON}</span>
      <span class="theme-label">${isDark ? "Light" : "Dark"}</span>
    `;
  }

  function mountThemeToggle() {
    if (document.querySelector(".theme-toggle-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle-btn";

    const header = document.querySelector(".header");
    const signBtn = header ? header.querySelector(".sign") : null;

    if (header && signBtn) {
      btn.classList.add("in-header");
      header.insertBefore(btn, signBtn);
    } else if (header) {
      btn.classList.add("in-header");
      header.appendChild(btn);
    } else {
      btn.classList.add("floating");
      document.body.appendChild(btn);
    }

    updateToggleButton(getSavedTheme());

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // Apply theme immediately to avoid flash
  applyTheme(getSavedTheme(), false);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountThemeToggle);
  } else {
    mountThemeToggle();
  }

  // Modal notification replacement for alert()
  window.showModal = function showModal(message, options = {}) {
    const existing = document.querySelector(".app-modal-backdrop");
    if (existing) existing.remove();

    const type = MODAL_ICONS[options.type] ? options.type : "info";
    const title = options.title || DEFAULT_TITLES[type];
    const buttonText = options.buttonText || "Tushunarli";
    const onClose = typeof options.onClose === "function" ? options.onClose : null;

    const backdrop = document.createElement("div");
    backdrop.className = "app-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    backdrop.innerHTML = `
      <div class="app-modal app-modal--${type}">
        <button type="button" class="app-modal-close" aria-label="Yopish">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        </button>
        <div class="app-modal-icon">${MODAL_ICONS[type]}</div>
        <h2 class="app-modal-title">${title}</h2>
        <p class="app-modal-message">${message}</p>
        <button type="button" class="app-modal-btn">${buttonText}</button>
      </div>
    `;

    document.body.appendChild(backdrop);

    let closed = false;
    function closeModal() {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", handleKeyDown);
      backdrop.classList.remove("is-open");
      setTimeout(() => {
        backdrop.remove();
        if (onClose) onClose();
      }, 180);
    }

    function handleKeyDown(e) {
      if (e.key === "Escape" || e.key === "Enter") {
        closeModal();
      }
    }

    const okBtn = backdrop.querySelector(".app-modal-btn");
    const closeBtn = backdrop.querySelector(".app-modal-close");

    okBtn.addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", handleKeyDown);

    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      okBtn.focus();
    });

    return { close: closeModal };
  };
})();
